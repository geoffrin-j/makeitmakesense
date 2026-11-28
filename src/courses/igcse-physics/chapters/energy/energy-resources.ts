import type { Topic } from "../../schema";

export const energyResources: Topic = {
  id: "energy-resources",
  title: "Power stations: fossil, bio, nuclear and geothermal",
  summary: "Coal, gas, wood pellets, uranium and hot rocks all do the same job in a power station: boil water to spin a turbine.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A coal power station, a nuclear power station and a geothermal plant look very different from outside."],
      question: {
        kind: "mcq",
        id: "energy-resources.common",
        question: "What do all three have in common inside?",
        options: [
          { text: "They heat water into steam, which spins a turbine that turns a generator", correct: true, feedback: "Yes. Only the heat source differs: burning coal, nuclear fission, or hot rocks underground." },
          { text: "They all burn fuel", feedback: "Nuclear and geothermal plants don't burn anything. They still heat water to make steam." },
          { text: "They all use sunlight", feedback: "None of these uses sunlight directly. They heat water to drive a turbine." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Most power stations follow one chain. A **boiler** uses a heat source to turn water into high-pressure steam. The steam pushes the blades of a **turbine**, making it spin. The turbine turns a **generator**, which produces electricity.",
        "As energy transfers: chemical (or nuclear) store → internal (thermal) store of steam → kinetic store of turbine → electrical current out.",
      ],
    },
    {
      type: "name-it",
      term: "Boiler → turbine → generator",
      statement:
        "Fossil fuels, biofuels, nuclear fuel and geothermal energy are all used to heat water in a boiler (or heat exchanger). The steam drives a turbine, and the turbine turns a generator.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "energy-resources.order",
        question: "In a power station, which device turns the movement of the turbine into electricity?",
        options: [
          { text: "The generator", correct: true, feedback: "Yes. Boiler makes steam, steam spins the turbine, the turbine turns the generator." },
          { text: "The boiler", feedback: "The boiler heats water to make steam." },
          { text: "The cooling tower", feedback: "Cooling towers get rid of waste heat; the generator produces the electricity." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Fossil fuels** (coal, oil, natural gas): chemical energy released by burning. Reliable and available on demand, but **non-renewable** (they took millions of years to form), and burning them releases carbon dioxide (climate change) and other pollutants.",
        "**Biofuels** (wood, biogas, ethanol from crops): also burned, but **renewable**, because new plants can be grown. Plants absorb CO₂ as they grow, but large crop areas use land needed for food.",
        "**Nuclear fuel** (uranium): nuclear fission releases huge energy from a small mass. No CO₂ while running and very reliable, but non-renewable, with radioactive waste that stays dangerous for thousands of years and a small risk of serious accidents. Stations are expensive to build and decommission.",
        "**Geothermal**: water pumped down to hot rocks deep underground returns as steam. Renewable and reliable, but only practical in volcanic areas such as Iceland, Kenya or New Zealand.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "energy-resources.choose",
        question: "A country wants a large, reliable electricity supply with low carbon dioxide emissions, and has no volcanoes. Which of these resources best fits?",
        options: [
          { text: "Nuclear", correct: true, feedback: "Yes. Large scale, reliable, and no CO₂ while running. The trade-off is radioactive waste and high cost." },
          { text: "Coal", feedback: "Large and reliable, but it releases the most CO₂ per unit of energy." },
          { text: "Geothermal", feedback: "Low-carbon and reliable, but it needs hot rocks near the surface, usually volcanic areas." },
        ],
      },
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "energy-resources.biofuel",
        question: "Someone says biofuels give out no carbon dioxide. Is that right?",
        options: [
          { text: "No: burning them releases CO₂, but growing new plants absorbs CO₂", correct: true, feedback: "Yes. They are renewable and can be close to carbon-neutral, but burning still releases CO₂, and farming and transport add more." },
          { text: "Yes: plants don't contain carbon", feedback: "Plants are made largely of carbon compounds. Burning them releases CO₂." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Compare a gas-fired power station with a nuclear one in terms of renewability, reliability, scale and environmental impact.",
      steps: [
        "Renewability: both non-renewable (natural gas and uranium will run out).",
        "Reliability and scale: both large-scale and reliable; gas can be started quickly to meet sudden demand.",
        "Environment: gas releases CO₂ (climate change); nuclear releases no CO₂ while running but produces long-lived radioactive waste.",
      ],
      answer: "Similar on scale and reliability; gas is quick to respond but adds CO₂; nuclear avoids CO₂ but leaves radioactive waste.",
    },
    {
      type: "explain-it",
      id: "energy-resources.teach",
      prompt: "Teach it: explain how a fossil-fuel power station generates electricity, and give one advantage and two disadvantages of using fossil fuels.",
      modelAnswer:
        "The fuel (coal, oil or gas) is burned in a boiler, transferring energy from its chemical store to heat water into high-pressure steam. The steam turns a turbine, and the turbine turns a generator, which produces electricity. Advantage: fossil fuels are reliable and can provide large amounts of power whenever needed. Disadvantages: they are non-renewable and will run out, and burning them releases carbon dioxide (contributing to climate change) and other pollutants such as sulfur dioxide.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "energy-resources.exam-renewable",
          question: "Which energy resource is renewable?",
          options: [
            { text: "Biofuel", correct: true, feedback: "Yes. New crops or trees can be grown to replace what is burned." },
            { text: "Coal", feedback: "Fossil fuels take millions of years to form: non-renewable." },
            { text: "Natural gas", feedback: "A fossil fuel: non-renewable." },
            { text: "Uranium", feedback: "Nuclear fuel is mined and will run out: non-renewable." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "energy-resources.exam-geothermal",
          question: "Describe how electricity is generated using geothermal energy. [3]",
          modelAnswer:
            "Cold water is pumped down a borehole to hot rocks deep underground.\nThe hot rocks heat the water, which returns to the surface as steam (or hot water used to make steam).\nThe steam turns a turbine, which turns a generator to produce electricity.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "energy-resources.exam-nuclear",
          question: "State two advantages and two disadvantages of generating electricity from nuclear fuel. [4]",
          modelAnswer:
            "Advantage: no carbon dioxide is released while generating, so it doesn't add to climate change.\nAdvantage: it is reliable and produces a large amount of power from a small mass of fuel.\nDisadvantage: it produces radioactive waste that remains dangerous for a very long time.\nDisadvantage: it is non-renewable, and stations are expensive to build and decommission (with a small risk of serious accidents).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Renewable resource", meaning: "An energy resource that is replaced (by nature or by growing) as fast as it is used, so it will not run out." },
        { term: "Non-renewable resource", meaning: "An energy resource that cannot be replaced once used, so it will run out (e.g. fossil fuels, uranium)." },
      ],
      points: [
        "Power station chain: heat source → boiler (steam) → turbine → generator.",
        "Fossil fuels: reliable, large scale; non-renewable; CO₂ and pollution.",
        "Biofuels: renewable; still release CO₂ when burned; need land.",
        "Nuclear: no CO₂ while running, reliable; non-renewable; radioactive waste; costly.",
        "Geothermal: renewable, reliable; only in suitable (volcanic) areas.",
      ],
      mistakes: [
        "Don't say nuclear stations burn uranium: they use fission.",
        "Don't say the generator makes steam: the boiler does; the generator makes electricity.",
      ],
      examTips: [
        "Compare resources under the syllabus headings: renewability, availability, reliability, scale, environmental impact.",
        "Mention boiler, turbine and generator by name when describing a power station.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "energy-resources.p-desc-coal",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how a coal-fired power station generates electricity, naming the main parts.",
      "modelAnswer": "Coal is burned in a boiler, and the energy released heats water to make high-pressure steam.\nThe steam turns a turbine.\nThe turbine turns a generator, which produces electricity.",
      "form": "descriptive"
    },
    {
      "id": "energy-resources.p-def-renewable",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain the difference between a renewable and a non-renewable energy resource, with one example of each.",
      "modelAnswer": "A renewable resource is replaced naturally as fast as it is used, so it will not run out, for example solar or wind energy.\nA non-renewable resource cannot be replaced once used, so it will run out, for example coal or natural gas.",
      "form": "definition"
    },
    {
      "id": "energy-resources.p-short-geothermal",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why geothermal power stations are common in Iceland but not in most countries.",
      "modelAnswer": "Geothermal power needs very hot rocks fairly close to the surface.\nIceland is volcanic, so hot rocks are easy to reach, while in most countries they are too deep to reach cheaply.",
      "form": "short"
    },
    {
      "id": "energy-resources.p-desc-compare",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Compare generating electricity from fossil fuels and from nuclear fuel, in terms of renewability, reliability and environmental impact.",
      "modelAnswer": "Both fossil fuels and nuclear fuel are non-renewable: they will eventually run out.\nBoth are reliable and can generate large amounts of electricity whenever it is needed.\nBurning fossil fuels releases carbon dioxide, which contributes to climate change, and other polluting gases.\nNuclear power releases no carbon dioxide while operating, but produces radioactive waste that stays dangerous for a very long time.",
      "form": "descriptive"
    },
    {
      "id": "energy-resources.p-m-gas",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which energy resource is non-renewable?",
      "options": [
        {
          "text": "Natural gas",
          "correct": true,
          "feedback": "Yes. It's a fossil fuel and will run out."
        },
        {
          "text": "Solar",
          "feedback": "Sunlight is renewable."
        },
        {
          "text": "Wind",
          "feedback": "Wind is renewable."
        },
        {
          "text": "Tidal",
          "feedback": "Tides are renewable."
        }
      ]
    },
    {
      "id": "energy-resources.p-m-chain",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In what order does a fossil-fuel power station use these parts?",
      "options": [
        {
          "text": "Turbine → boiler → generator",
          "feedback": "The boiler comes first."
        },
        {
          "text": "Boiler → generator → turbine",
          "feedback": "The turbine turns the generator."
        },
        {
          "text": "Generator → turbine → boiler",
          "feedback": "That's reversed."
        },
        {
          "text": "Boiler → turbine → generator",
          "correct": true,
          "feedback": "Yes. Steam from the boiler turns the turbine, which turns the generator."
        }
      ]
    },
    {
      "id": "energy-resources.p-m-nuclear",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is an advantage of nuclear power stations?",
      "options": [
        {
          "text": "They produce no waste",
          "feedback": "They produce long-lived radioactive waste."
        },
        {
          "text": "They release no carbon dioxide while generating",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Their fuel is renewable",
          "feedback": "Uranium will run out."
        },
        {
          "text": "They are cheap to build and decommission",
          "feedback": "They are very expensive."
        }
      ]
    },
    {
      "id": "energy-resources.p-m-geo",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Where does geothermal energy come from?",
      "options": [
        {
          "text": "The hot rocks of the Earth's interior",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Sunlight heating the ground",
          "feedback": "That warms only the surface."
        },
        {
          "text": "The Moon's gravity",
          "feedback": "That causes tides."
        },
        {
          "text": "Burning underground coal",
          "feedback": "Nothing is burned."
        }
      ]
    },
    {
      "id": "energy-resources.p-m-pair",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which resource is non-renewable but releases no carbon dioxide while generating electricity?",
      "options": [
        {
          "text": "Biofuel",
          "feedback": "Biofuel is renewable and releases CO₂ when burned."
        },
        {
          "text": "Wind",
          "feedback": "Wind is renewable."
        },
        {
          "text": "Nuclear fuel",
          "correct": true,
          "feedback": "Yes. Uranium runs out, but fission emits no CO₂."
        },
        {
          "text": "Coal",
          "feedback": "Coal releases a lot of CO₂."
        }
      ]
    },
    {
      "id": "energy-resources.p-m-sun-source",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "For which resource is the Sun the original source of the energy?",
      "options": [
        {
          "text": "Tidal",
          "feedback": "That comes mainly from the Moon's gravity."
        },
        {
          "text": "Coal",
          "correct": true,
          "feedback": "Yes. Coal formed from plants that grew using sunlight."
        },
        {
          "text": "Geothermal",
          "feedback": "That comes from the Earth's interior."
        },
        {
          "text": "Nuclear",
          "feedback": "That's energy stored in atomic nuclei."
        }
      ],
      "extended": true
    },
  ],
  // practice-bank:end
};
