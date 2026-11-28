import type { Topic } from "../../schema";

export const renewableResources: Topic = {
  id: "renewable-resources",
  title: "Renewables: water, wind and the Sun",
  summary: "Waves, tides, dams, wind and sunlight power cities without fuel. Almost all of them trace back to the Sun.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Wind turbines, hydroelectric dams and solar cells don't burn anything."],
      question: {
        kind: "mcq",
        id: "renewable-resources.wind",
        question: "Where does the energy in the wind originally come from?",
        options: [
          { text: "The Sun", correct: true, feedback: "Yes. The Sun heats the Earth's surface unevenly; warm air rises and cooler air moves in: that's wind." },
          { text: "The Earth's rotation alone", feedback: "Rotation steers winds, but the energy that drives them comes from the Sun heating the air unevenly." },
          { text: "The Moon", feedback: "The Moon drives the tides, not the wind." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Wind**: moving air turns the blades of a wind turbine, which drives a generator directly (no boiler). Renewable and free once built, but unreliable (no wind, no power), and turbines take up space and some find them noisy or unsightly.",
        "**Hydroelectric**: water stored behind a dam (gravitational potential store) flows down through turbines that drive generators. Reliable and quick to switch on, but a dam floods valleys, destroying habitats and sometimes homes.",
        "**Tides**: a barrage across an estuary traps water at high tide and lets it flow out through turbines. Predictable, but only in a few suitable places, and it affects wildlife on the mudflats.",
        "**Waves**: floating devices move up and down with the waves, driving generators. Renewable but small-scale and unreliable, and devices can be damaged by storms.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "renewable-resources.solar",
        question: "Solar **cells** (photovoltaic panels) and solar **panels** (water-heating panels) both sit on roofs. What's the difference?",
        options: [
          { text: "Cells turn light into electricity; panels use infrared to heat water", correct: true, feedback: "Yes. Solar cells generate electrical power from light; solar panels absorb infrared radiation to heat water." },
          { text: "They're the same thing", feedback: "The syllabus separates them: solar cells make electricity, solar panels heat water." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Solar energy",
      statement:
        "Solar cells use light from the Sun to generate electrical power. Solar panels use infrared (and other electromagnetic) radiation from the Sun to heat water. The Sun is also the source of wind energy.",
    },
    {
      type: "chat",
      messages: [
        "**Extended:** radiation from the Sun is the main source of energy for **all** our energy resources **except** geothermal, nuclear and tidal. Fossil fuels and biofuels store energy that plants captured from sunlight; wind and waves come from the Sun heating the atmosphere; rain that fills dams is lifted by the Sun's heating.",
        "Tides come from the Moon's (and Sun's) gravity, geothermal from the Earth's hot interior, and nuclear from atoms formed long ago.",
        "**Extended:** the Sun releases its energy by **nuclear fusion**: hydrogen nuclei join to form helium. Scientists are researching ways to use fusion to generate electricity on a large scale, but it isn't yet practical.",
      ],
    },
    {
      type: "trap",
      question: {
        kind: "mcq",
        id: "renewable-resources.not-sun",
        question: "Which of these does NOT get its energy from the Sun? Choose one.",
        options: [
          { text: "Tidal power", correct: true, feedback: "Yes. Tides are caused mainly by the Moon's gravitational pull." },
          { text: "Coal", feedback: "Coal formed from ancient plants, which grew using sunlight." },
          { text: "Hydroelectric power", feedback: "The Sun evaporates water that later falls as rain and fills the reservoir." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A remote island has strong winds most days, a large tidal range and lots of sunshine. Suggest a mix of renewables and explain why one source alone isn't enough.",
      steps: [
        "Wind turbines for most days, because winds are strong, but they produce nothing on calm days.",
        "Solar cells for daytime electricity, though output falls at night and on cloudy days.",
        "A tidal barrage gives predictable power twice a day; mixing sources, plus storage, covers the gaps each one leaves.",
      ],
      answer: "A mix of wind, solar and tidal, because each is unreliable or variable on its own; together (with storage) they give a steadier supply.",
    },
    {
      type: "explain-it",
      id: "renewable-resources.teach",
      prompt: "Teach it: explain how a hydroelectric dam generates electricity, with its energy transfers, and give one advantage and one disadvantage.",
      modelAnswer:
        "Water is stored at a height behind a dam, so it has energy in its gravitational potential store. When released, it flows down through pipes and its gravitational potential energy is transferred to kinetic energy. The moving water turns turbines, which turn generators to produce electricity. Advantage: it is renewable, releases no carbon dioxide while operating, and is reliable and quick to start. Disadvantage: building the dam floods a large area, destroying habitats and possibly homes.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "renewable-resources.exam-unreliable",
          question: "Which energy resource is the least reliable for generating electricity?",
          options: [
            { text: "Wind", correct: true, feedback: "Yes. On a calm day, wind turbines produce nothing." },
            { text: "Geothermal", feedback: "Hot rocks are available all the time." },
            { text: "Nuclear", feedback: "Nuclear stations run continuously." },
            { text: "Hydroelectric", feedback: "Stored water can be released whenever power is needed." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "renewable-resources.exam-sun",
          question:
            "Extended. State three energy resources for which radiation from the Sun is NOT the main source of energy. [1]",
          modelAnswer: "Geothermal, nuclear and tidal.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "renewable-resources.exam-tidal",
          question: "Describe how electricity is generated from the tides, and state one disadvantage. [3]",
          modelAnswer:
            "A barrage (dam) is built across an estuary; water is trapped behind it at high tide.\nAs the tide falls, the trapped water flows out through turbines, which turn generators to produce electricity.\nDisadvantage: few suitable sites, and the barrage changes the estuary, harming wildlife habitats (or blocks shipping).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Solar cell", meaning: "A device that uses light from the Sun to generate electrical power." },
        { term: "Solar panel", meaning: "A device that absorbs infrared radiation from the Sun to heat water." },
        { term: "Nuclear fusion (Extended)", meaning: "Light nuclei joining to form a heavier nucleus, releasing energy; it powers the Sun." },
      ],
      points: [
        "Wind and waves: renewable, unreliable, small to medium scale.",
        "Hydroelectric: reliable, quick to start; floods land.",
        "Tidal: predictable; few sites; affects estuaries.",
        "Solar: renewable, no fuel; no power at night; large areas needed for big outputs.",
        "Extended: the Sun is the main source for all resources except geothermal, nuclear and tidal; research continues into fusion power stations.",
      ],
      mistakes: [
        "Don't mix up solar cells (electricity) and solar panels (hot water).",
        "Don't say wind turbines use a boiler: the wind turns the turbine directly.",
      ],
      examTips: [
        "Advantages/disadvantages: be specific (\"no output on calm days\" beats \"not reliable\").",
        "Describe transfers: GPE of water → KE of water → turbine → generator.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "renewable-resources.p-renewable",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these energy resources is renewable?",
      "options": [
        {
          "text": "Natural gas",
          "feedback": "A fossil fuel: non-renewable."
        },
        {
          "text": "Wind",
          "correct": true,
          "feedback": "Yes. The wind is continually replaced by the Sun's heating of the air."
        },
        {
          "text": "Coal",
          "feedback": "A fossil fuel: non-renewable."
        },
        {
          "text": "Uranium",
          "feedback": "Nuclear fuel will run out: non-renewable."
        }
      ]
    },
    {
      "id": "renewable-resources.p-short-solar",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State two advantages of using solar cells on the roof of a house to generate electricity.",
      "modelAnswer": "Solar energy is renewable, so it will not run out.\nNo fuel is burned, so no carbon dioxide or other pollution is produced while generating.",
      "form": "short"
    },
    {
      "id": "renewable-resources.p-desc-hydro",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how a hydroelectric power station generates electricity.",
      "modelAnswer": "Water is stored behind a dam high up, so it has energy in its gravitational potential store.\nThe water flows down through pipes, gaining kinetic energy, and turns turbines.\nThe turbines turn generators, which produce electricity.",
      "form": "descriptive"
    },
    {
      "id": "renewable-resources.p-st-wind",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "A farmer is considering building a wind turbine on a hill to supply electricity for the farm.",
      "parts": [
        {
          "kind": "written",
          "id": "renewable-resources.p-st-wind-1",
          "question": "State the energy transfer in a wind turbine.",
          "modelAnswer": "Kinetic energy of the moving air is transferred to the turbine and then by the generator to electrical energy.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "renewable-resources.p-st-wind-2",
          "question": "Give two advantages of using a wind turbine.",
          "modelAnswer": "Wind is a renewable resource, so it will not run out.\nNo fuel is needed and no carbon dioxide is produced while generating.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "renewable-resources.p-st-wind-3",
          "question": "Give two disadvantages of using a wind turbine.",
          "modelAnswer": "It is unreliable: it produces no electricity on calm days.\nTurbines can be noisy, and some people find them spoil the view.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "renewable-resources.p-not-sun",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "For which energy resource is radiation from the Sun NOT the main source of energy?",
      "options": [
        {
          "text": "Geothermal",
          "correct": true,
          "feedback": "Yes. Geothermal energy comes from the hot interior of the Earth."
        },
        {
          "text": "Biofuel",
          "feedback": "Plants grow using sunlight."
        },
        {
          "text": "Wind",
          "feedback": "Wind is caused by the Sun heating the atmosphere unevenly."
        },
        {
          "text": "Hydroelectric",
          "feedback": "The Sun evaporates water that falls as rain into reservoirs."
        }
      ],
      "extended": true
    },
    {
      "id": "renewable-resources.p-short-solar-vary",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "The electrical power from solar cells on a roof changes during the day and is zero at night. Explain why.",
      "modelAnswer": "Solar cells generate electricity from light, so their output depends on how much sunlight falls on them.\nThe light is strongest around midday, weaker in the morning, evening or on cloudy days, and absent at night.",
      "form": "short"
    },
    {
      "id": "renewable-resources.p-desc-wind",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Explain how a wind turbine generates electricity, and why wind alone cannot supply all of a country's electricity.",
      "modelAnswer": "The wind (moving air) turns the blades of the turbine, transferring kinetic energy from the air.\nThe turning blades drive a generator, which produces electricity.\nThe wind does not blow all the time or at a steady speed, so the supply is unreliable.\nEach turbine produces a small output, so very many are needed, and another source (or storage) is needed when the wind drops.",
      "form": "descriptive"
    },
    {
      "id": "renewable-resources.p-st-solar-home",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "A family fits solar cells with a maximum power output of 3.0 kW on their roof.",
      "parts": [
        {
          "kind": "written",
          "id": "renewable-resources.p-st-solar-home-1",
          "question": "Calculate the energy the solar cells generate in 5.0 hours at maximum output.",
          "modelAnswer": "ΔE = Pt = 3000 × (5.0 × 3600).\nSo the solar cells generate 5.4 × 10⁷ J (54 MJ).",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Energy generated",
                "value": 54000000.0,
                "unit": "J"
              }
            ],
            "method": [
              {
                "text": "Uses E = Pt with the time in seconds (18 000 s) and power in watts",
                "eq": "power",
                "sub": "3000*18000",
                "value": 18000.0
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "renewable-resources.p-st-solar-home-2",
          "question": "Explain why the solar cells do not produce this much energy every day.",
          "modelAnswer": "The output depends on the brightness of the sunlight.\nOn cloudy days, in winter, and in the morning and evening the light is weaker, so the power is less than maximum.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "renewable-resources.p-st-solar-home-3",
          "question": "The family also fits a solar panel. State what a solar panel does, and how it differs from a solar cell.",
          "modelAnswer": "A solar panel absorbs infrared radiation from the Sun to heat water.\nA solar cell uses light to generate electricity instead.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "renewable-resources.p-short-sun-source",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why the Sun is the main source of energy for fossil fuels and wind power, but not for tidal, geothermal or nuclear power.",
      "modelAnswer": "Fossil fuels formed from plants (and animals that ate them) that grew using energy from sunlight, and wind is caused by the Sun heating the atmosphere unevenly.\nTides are caused mainly by the Moon's gravity, and geothermal energy comes from the hot interior of the Earth.\nNuclear energy is stored in the nuclei of atoms such as uranium, which formed long before the Sun lit them.",
      "form": "short",
      "extended": true
    },
    {
      "id": "renewable-resources.p-desc-island",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A small island has strong winds, steady sunshine, large waves and a volcano. Its electricity comes from a diesel generator. Evaluate replacing the diesel with renewable resources.",
      "modelAnswer": "Diesel is a fossil fuel: it is non-renewable, must be shipped in, and burning it releases carbon dioxide.\nWind turbines and solar cells use free, renewable resources, but each is unreliable on its own (calm days, nights, clouds).\nWave power is available but is small-scale and devices can be damaged by storms.\nGeothermal power from the volcano would be reliable and renewable, available at any time, if hot rocks can be reached.\nA mix (geothermal for steady supply, plus wind and solar, with some storage or backup) would be the best replacement for the diesel generator.",
      "form": "descriptive"
    },
    {
      "id": "renewable-resources.p-prac-solar-plan",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "Plan an investigation into how the distance between a lamp and a solar cell affects the power output of the cell.",
      "modelAnswer": "The independent variable is the distance from the lamp to the solar cell, and the dependent variable is the power output (current × voltage across a fixed resistor).\nKeep the same lamp, the same angle of the cell, the same solar cell and the same resistor, in a darkened room.\nMeasure the distance with a metre rule and record the current and voltage at each distance.\nRepeat at least five distances, take repeat readings, and plot power against distance.",
      "form": "practical"
    },
    {
      "id": "renewable-resources.p-m-panel",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does a solar panel on a roof do?",
      "options": [
        {
          "text": "It stores electrical energy",
          "feedback": "That's a battery."
        },
        {
          "text": "It generates electricity from light",
          "feedback": "That's a solar cell."
        },
        {
          "text": "It cools the house",
          "feedback": "It heats water."
        },
        {
          "text": "It heats water using infrared radiation from the Sun",
          "correct": true,
          "feedback": "Yes. Solar cells make electricity; solar panels heat water."
        }
      ]
    },
    {
      "id": "renewable-resources.p-m-unreliable",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which energy resource is the least reliable for generating electricity at any time?",
      "options": [
        {
          "text": "Coal",
          "feedback": "Coal stations run whenever needed."
        },
        {
          "text": "Wind",
          "correct": true,
          "feedback": "Yes. Calm days give no output."
        },
        {
          "text": "Nuclear",
          "feedback": "Nuclear stations run continuously."
        },
        {
          "text": "Geothermal",
          "feedback": "Hot rocks are always hot."
        }
      ]
    },
    {
      "id": "renewable-resources.p-m-tidal",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is the main source of the energy in tidal power?",
      "options": [
        {
          "text": "The Earth's hot interior",
          "feedback": "That's geothermal."
        },
        {
          "text": "Wind blowing over the sea",
          "feedback": "That makes waves, not tides."
        },
        {
          "text": "Radiation from the Sun heating the sea",
          "feedback": "Tides come from gravity, not heating."
        },
        {
          "text": "The gravitational pull of the Moon (and Sun) on the oceans",
          "correct": true,
          "feedback": "Yes. It's not mainly sunlight."
        }
      ],
      "extended": true
    },
    {
      "id": "renewable-resources.p-m-hydro",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In which store is the energy of water held behind a hydroelectric dam?",
      "options": [
        {
          "text": "Chemical",
          "feedback": "No chemical change is involved."
        },
        {
          "text": "Gravitational potential",
          "correct": true,
          "feedback": "Yes. The water is high up."
        },
        {
          "text": "Elastic",
          "feedback": "Nothing is stretched."
        },
        {
          "text": "Kinetic",
          "feedback": "Still water behind the dam isn't moving."
        }
      ]
    },
    {
      "id": "renewable-resources.p-m-fusion",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which statement about nuclear fusion is correct?",
      "options": [
        {
          "text": "It already supplies most of the world's electricity",
          "feedback": "It isn't yet in commercial use."
        },
        {
          "text": "It is how today's nuclear power stations work",
          "feedback": "They use fission."
        },
        {
          "text": "It produces energy by burning hydrogen in oxygen",
          "feedback": "Fusion joins nuclei; it isn't burning."
        },
        {
          "text": "It releases the Sun's energy, and research aims to use it in power stations",
          "correct": true,
          "feedback": "Yes. It isn't yet practical on a large scale."
        }
      ],
      "extended": true
    },
    {
      "id": "renewable-resources.p-m-predictable",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which renewable resource gives a predictable output, known years in advance?",
      "options": [
        {
          "text": "Tidal power",
          "correct": true,
          "feedback": "Yes. Tides follow the Moon's cycle."
        },
        {
          "text": "Solar power",
          "feedback": "Cloud cover is unpredictable."
        },
        {
          "text": "Wave power",
          "feedback": "Waves depend on the weather."
        },
        {
          "text": "Wind power",
          "feedback": "Wind varies unpredictably."
        }
      ]
    },
  ],
  // practice-bank:end
};
