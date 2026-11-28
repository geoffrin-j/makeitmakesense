import type { Topic } from "../../schema";
import { ar } from "../shared";

export const convectionRadiation: Topic = {
  id: "convection-radiation",
  title: "Convection and radiation",
  summary: "Sea breezes, red-hot iron and the Sun's warmth across empty space. Two more ways heat travels.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["The Sun warms the Earth across 150 million km of nearly empty space."],
      question: {
        kind: "mcq",
        id: "convection-radiation.sun",
        question: "How does its heat get here?",
        options: [
          {
            text: "As electromagnetic radiation, which needs no medium",
            correct: true,
            feedback: "Yes. Conduction and convection need matter. Radiation travels through a vacuum at the speed of light.",
          },
          { text: "By convection currents in space", feedback: "Convection needs a fluid to move. Space is almost empty." },
          { text: "By conduction through the thin gas of space", feedback: "Far too little matter to conduct anything. Radiation needs no medium at all." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Convection** is heat carried by the fluid itself moving. Heated from below, fluid expands, becomes less dense and rises, while cooler fluid sinks to take its place.",
        "By day, land heats faster than the sea; warm air over land rises and cooler sea air flows in: a **sea breeze**. At night the cycle reverses: a land breeze. Pumps can force convection too, as the heart does with blood.",
      ],
    },
    {
      type: "trap",
      messages: ["You want to heat a room quickly with a small electric heater, or cool it with an AC unit."],
      question: {
        kind: "mcq",
        id: "convection-radiation.placement",
        question: "Where is each best placed?",
        options: [
          {
            text: "Heater near the floor, AC near the ceiling",
            correct: true,
            feedback: "Yes. Warm air rises from the heater and cool air sinks from the AC, so convection mixes the whole room.",
          },
          { text: "Heater near the ceiling, AC near the floor", feedback: "Warm air near the ceiling would just stay there. Let convection do the work: heat from below, cool from above." },
          { text: "It doesn't matter", feedback: "It does: convection depends on warm air rising and cool air sinking." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Stefan–Boltzmann law and Wien's law",
      statement:
        "Every body radiates. Power radiated: $H = e\\sigma A T^4$, with emissivity $e$ (1 for a perfect blackbody) and $\\sigma = 5.67 \\times 10^{-8}$ W m⁻² K⁻⁴. The wavelength of peak emission falls as temperature rises (**Wien's displacement law**).",
      formula: "H = e\\sigma A T^4, \\qquad \\lambda_m T = 2.9 \\times 10^{-3}\\ \\text{m K}",
    },
    {
      type: "predict",
      messages: ["A heated iron rod glows dull red. You heat it further until it's white hot."],
      question: {
        kind: "mcq",
        id: "convection-radiation.white-hot",
        question: "Why does its colour change?",
        options: [
          { text: "Hotter bodies peak at shorter wavelengths", correct: true, feedback: "Yes. $\\lambda_m T$ is constant, so as $T$ rises the peak shifts from infrared through red towards yellow and white." },
          { text: "The iron is burning", feedback: "It's the temperature. Wien's law moves the peak wavelength." },
          { text: "It's reflecting more light from the flame", feedback: "It glows on its own. Hotter means a shorter peak wavelength." },
        ],
      },
    },
    {
      type: "predict",
      messages: ["A blackbody's absolute temperature is doubled."],
      question: {
        kind: "mcq",
        id: "convection-radiation.t4",
        question: "How much more power does it radiate?",
        options: [
          { text: "16 times", correct: true, feedback: "Yes. $H \\propto T^4$: $2^4 = 16$." },
          { text: "Twice", feedback: "Radiated power goes as the fourth power of $T$." },
          { text: "4 times", feedback: "Fourth power, not square." },
        ],
      },
      after: ["Black surfaces absorb and emit best, which is why cooking pots are blackened underneath, and why we wear white in summer. A thermos flask uses silvered walls (to reflect radiation) with a vacuum between them (to stop conduction and convection)."],
    },
    {
      type: "worked",
      problem: "Sunlight is brightest at a wavelength of about 500 nm. Estimate the temperature of the Sun's surface.",
      steps: [
        "Wien's law: $\\lambda_m T = 2.9 \\times 10^{-3}$ m K.",
        "$T = \\frac{2.9 \\times 10^{-3}}{500 \\times 10^{-9}}$.",
        "$T \\approx 5800$ K.",
      ],
      answer: "About 5800 K.",
    },
    {
      type: "explain-it",
      id: "convection-radiation.explain-sea-breeze",
      prompt: "Explain how a sea breeze forms during the day.",
      modelAnswer:
        "During the day, land heats up faster than the sea because water has a higher specific heat capacity and mixes its heat through a large volume. Air over the land is warmed, expands, becomes less dense and rises. Cooler, denser air from over the sea flows in to replace it at ground level, giving a breeze from the sea. Higher up, air moves back towards the sea and sinks, completing a convection cycle.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "convection-radiation.exam-wien",
          question: "State Wien's displacement law.",
          modelAnswer: "The wavelength of maximum emission of a blackbody is inversely proportional to its absolute temperature: $\\lambda_m T$ = constant ($2.9 \\times 10^{-3}$ m K).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "convection-radiation.exam-ar-vacuum",
          question:
            "**Assertion (A):** Convection cannot take place in a vacuum.\n**Reason (R):** Convection involves bulk movement of the medium itself.",
          options: ar(0, [
            "Correct. No matter, nothing to move, so no convection.",
            "R is exactly why vacuum stops convection, so it does explain A.",
            "R is true: convection is heat carried by moving fluid.",
            "A is true: that's why a thermos has a vacuum.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "convection-radiation.exam-star",
          question: "The radiation from a star peaks at a wavelength of 290 nm. Estimate its surface temperature. Why might the Sun, which peaks near 480 nm, look more yellow than this star?",
          modelAnswer:
            "$T = 2.9 \\times 10^{-3}/(290 \\times 10^{-9})$ $= 1.0 \\times 10^4$ K.\nThe Sun's peak is at a longer wavelength, so it is cooler (about 6000 K) and its light is weighted more towards yellow; the star peaks in the ultraviolet and looks bluish-white.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "convection-radiation.exam-ratio",
          question: "Two identical black spheres are at 27 °C and 327 °C. What is the ratio of power radiated by the hotter one to the cooler one?",
          options: [
            { text: "16", correct: true, feedback: "Yes. 300 K and 600 K: $(600/300)^4 = 16$." },
            { text: "About 12", feedback: "Use kelvin: 300 K and 600 K, then the fourth power." },
            { text: "2", feedback: "$H \\propto T^4$." },
            { text: "About 1.5 × 10⁴", feedback: "That uses Celsius: $(327/27)^4$. Convert to kelvin first." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Convection", meaning: "Heat carried by the bulk motion of a fluid." },
        { term: "Radiation", meaning: "Heat transfer by electromagnetic waves; needs no medium." },
      ],
      formulas: [
        { tex: "H = e\\sigma AT^4", note: "Stefan–Boltzmann; $\\sigma = 5.67 \\times 10^{-8}$ W m⁻² K⁻⁴.", units: "W" },
        { tex: "\\lambda_m T = 2.9 \\times 10^{-3}\\ \\text{m K}", note: "Wien's displacement law.", units: "m K" },
        { tex: "H_{net} = e\\sigma A(T^4 - T_s^4)", note: "Net loss to surroundings.", units: "W" },
      ],
      points: [
        "Sea breeze by day, land breeze by night.",
        "Black surfaces absorb and emit best.",
        "Hotter body: shorter peak wavelength (red → white hot).",
        "Thermos: vacuum stops conduction and convection; silvering stops radiation.",
      ],
      mistakes: [
        "Don't use °C in $T^4$.",
        "Don't say radiation needs a medium.",
        "Don't think convection can happen in solids.",
      ],
      examTips: [
        "Use kelvin in $T^4$.",
        "Wien for star temperatures from peak wavelength.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "convection-radiation.p-flask",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The walls of a thermos flask are silvered to",
      "options": [
        {
          "text": "reduce conduction",
          "feedback": "The vacuum does that."
        },
        {
          "text": "make it look attractive",
          "feedback": "The silvering cuts radiation."
        },
        {
          "text": "reduce convection",
          "feedback": "The vacuum and stopper do that."
        },
        {
          "text": "reduce heat transfer by radiation",
          "correct": true,
          "feedback": "Shiny surfaces are poor emitters and good reflectors."
        }
      ]
    },
    {
      "id": "convection-radiation.p-three-modes",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Name the three modes of heat transfer. Define each, with an example.",
      "modelAnswer": "Conduction is heat transfer through a material from hotter to colder parts without any bulk movement of the material, e.g. a metal spoon in hot tea getting hot.\nConvection is heat transfer by the actual movement of a fluid, as warm fluid rises and cool fluid sinks, e.g. sea breezes or boiling water.\nRadiation is heat transfer by electromagnetic waves, which needs no medium, e.g. heat from the Sun reaching the Earth."
    },
    {
      "id": "convection-radiation.p-ar-vacuum",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Heat from the Sun reaches the Earth through empty space.\n**Reason (R):** The surface of the Sun is at about 6000 K.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. Heat crosses empty space because radiation needs no medium."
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
  ],
  // practice-bank:end
};
