import type { Topic } from "../../schema";

export const backgroundRadiation: Topic = {
  id: "background-radiation",
  title: "Detecting radiation and background radiation",
  summary: "A radiation counter clicks even when there's no radioactive source in the room. What background radiation is, where it comes from, count rates, and (Extended) corrected count rates.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A student switches on a radiation detector in an empty classroom, with every radioactive source locked away. It still clicks about 20 times a minute."],
      question: {
        kind: "mcq",
        id: "background-radiation.clicks",
        question: "Where is this radiation coming from?",
        options: [
          { text: "Natural and man-made sources all around us: background radiation", correct: true, feedback: "Yes. It's always there." },
          { text: "The detector is broken", feedback: "Every detector picks up background radiation." },
          { text: "The lights in the room", feedback: "Lamps don't give out ionising radiation." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Background radiation",
      statement: "The ionising radiation that is always present around us, from natural and man-made sources.",
    },
    {
      type: "chat",
      messages: [
        "Sources that make a significant contribution to background radiation:\n- **radon gas** in the air (seeping out of the ground)\n- **rocks and buildings** (e.g. granite)\n- **food and drink** (which contain small amounts of radioactive isotopes)\n- **cosmic rays** from space.\nSmaller man-made sources include medical X-rays and nuclear industry.",
      ],
    },
    {
      type: "chat",
      messages: [
        "Ionising nuclear radiation is measured with a **detector** (such as a Geiger–Müller tube) connected to a **counter** (or ratemeter). The **count rate** is the number of counts in a given time, in **counts/s** or **counts/minute**.",
        "Because emission is random, the count rate jumps about. Count for a longer time (or repeat and average) to get a reliable value.",
      ],
    },
    {
      type: "name-it",
      intro: "**Extended:** every reading includes background radiation.",
      term: "Corrected count rate",
      statement: "Extended: corrected count rate = measured count rate − background count rate. Measure the background with no source present, then subtract it from every reading.",
    },
    {
      type: "worked",
      problem: "**Extended:** with no source present a counter records 120 counts in 5.0 minutes. With a source it records 560 counts per minute. What is the corrected count rate?",
      steps: ["Background count rate = 120 ÷ 5.0 = 24 counts/minute.", "Corrected count rate = 560 − 24."],
      answer: "536 counts/minute",
    },
    {
      type: "trap",
      messages: ["**Extended:** a student measures a source's count rate as 90 counts/minute and the background as 30 counts/minute, then reports the source's count rate as 120 counts/minute."],
      question: {
        kind: "mcq",
        id: "background-radiation.add",
        question: "What should the corrected count rate be?",
        options: [
          { text: "60 counts/minute", correct: true, feedback: "Yes. Subtract the background: 90 − 30." },
          { text: "120 counts/minute", feedback: "That's the trap: the 90 already includes the background." },
          { text: "90 counts/minute", feedback: "That includes the background." },
          { text: "3 counts/minute", feedback: "Subtract, don't divide." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "background-radiation.teach",
      prompt: "Teach it: explain what background radiation is, name four sources of it, and say how it is measured.",
      modelAnswer:
        "Background radiation is the ionising radiation that is always around us. Its main sources are radon gas in the air, rocks and buildings, food and drink, and cosmic rays from space. It is measured with a detector such as a Geiger–Müller tube connected to a counter, with no radioactive source nearby, giving a count rate in counts per second or counts per minute.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "background-radiation.exam-source",
          question: "Which is a source of background radiation?",
          options: [
            { text: "Radon gas", correct: true, feedback: "Yes." },
            { text: "Mobile phone signals", feedback: "These are radio waves/microwaves, not ionising radiation." },
            { text: "Visible light", feedback: "Not ionising." },
            { text: "Sound", feedback: "Not radiation at all." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "background-radiation.exam-rate",
          question: "A counter records 900 counts in 3.0 minutes. Calculate the count rate in counts/minute. [1]",
          modelAnswer: "900 ÷ 3.0 = 300 counts/minute.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Background radiation", meaning: "Ionising radiation always present around us from natural and man-made sources." },
        { term: "Count rate", meaning: "The number of counts recorded per second or per minute." },
      ],
      points: [
        "Sources: radon gas, rocks and buildings, food and drink, cosmic rays.",
        "Detector (e.g. Geiger–Müller tube) + counter; count rate in counts/s or counts/minute.",
        "Extended: corrected count rate = measured − background.",
      ],
      mistakes: ["Subtract the background; never add it."],
      examTips: ["Convert background counts into the same time unit before subtracting."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "background-radiation.p-bg-def",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is background radiation?",
      "options": [
        {
          "text": "Radiation from a source in the laboratory only",
          "feedback": "It's there even with no lab source."
        },
        {
          "text": "Light from the Sun",
          "feedback": "It's ionising radiation from many sources."
        },
        {
          "text": "Radiation that is harmless",
          "feedback": "It is low-level but still ionising."
        },
        {
          "text": "Ionising radiation that is always present around us",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "background-radiation.p-radon",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which gas makes a large contribution to background radiation?",
      "options": [
        {
          "text": "Radon",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Nitrogen",
          "feedback": "Not radioactive."
        },
        {
          "text": "Carbon dioxide",
          "feedback": "Not significantly radioactive."
        },
        {
          "text": "Oxygen",
          "feedback": "Oxygen isn't radioactive."
        }
      ]
    },
    {
      "id": "background-radiation.p-cosmic",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Where do cosmic rays come from?",
      "options": [
        {
          "text": "Food",
          "feedback": "Food is a separate source."
        },
        {
          "text": "Mobile phones",
          "feedback": "Those give out microwaves, not ionising radiation."
        },
        {
          "text": "Rocks",
          "feedback": "Rocks are a separate source."
        },
        {
          "text": "Space",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "background-radiation.p-detector",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which instrument measures ionising radiation?",
      "options": [
        {
          "text": "A thermometer",
          "feedback": "That measures temperature."
        },
        {
          "text": "A voltmeter",
          "feedback": "That measures p.d."
        },
        {
          "text": "A Geiger–Müller tube connected to a counter",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A light meter",
          "feedback": "That measures light."
        }
      ]
    },
    {
      "id": "background-radiation.p-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a unit of count rate?",
      "options": [
        {
          "text": "metres",
          "feedback": "That's length."
        },
        {
          "text": "kelvin",
          "feedback": "That's temperature."
        },
        {
          "text": "joules",
          "feedback": "That's energy."
        },
        {
          "text": "counts/minute",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "background-radiation.p-def-bg",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by background radiation.",
      "modelAnswer": "The (ionising) radiation that is always present around us, from natural and man-made sources.",
      "form": "definition"
    },
    {
      "id": "background-radiation.p-short-sources",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Name two natural sources of background radiation.",
      "modelAnswer": "Radon gas in the air.\nRocks and buildings (or food and drink, cosmic rays).",
      "form": "short"
    },
    {
      "id": "background-radiation.p-calc-rate",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "A counter records 1500 counts in 5 minutes. Calculate the count rate in counts/minute.",
      "modelAnswer": "1500 ÷ 5 = 300 counts/minute.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Count rate",
            "value": 300.0,
            "unit": "counts/minute"
          }
        ]
      }
    },
    {
      "id": "background-radiation.p-desc-bg",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe four sources that contribute significantly to background radiation.",
      "modelAnswer": "Radon gas in the air.\nRocks and buildings; food and drink.\nCosmic rays from space.",
      "form": "descriptive"
    },
    {
      "id": "background-radiation.p-x-rate",
      "kind": "numeric",
      "marks": 2,
      "level": "easy",
      "question": "A Geiger counter records 270 counts in 3.0 minutes. Calculate the count rate.",
      "answer": 90,
      "tolerance": 0.5,
      "explanation": "270 ÷ 3.0 = 90 counts/minute.",
      "form": "practical",
      "unit": "counts/minute",
      "units": [
        "counts/min",
        "count/min",
        "/min",
        "cpm",
        "counts per minute"
      ]
    },
    {
      "id": "background-radiation.p-x-repeat",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why should a count be taken over a long time (or repeated) when measuring background radiation?",
      "options": [
        {
          "text": "To use up the radiation",
          "feedback": "It's about averaging random counts."
        },
        {
          "text": "Decay is random, so a longer count gives a more reliable average count rate",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Background increases with time",
          "feedback": "It's roughly constant."
        },
        {
          "text": "The detector warms up",
          "feedback": "It's because decay is random."
        }
      ],
      "form": "practical"
    },
    {
      "id": "background-radiation.p-st-bg",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A student measures background radiation in a laboratory with no sources present.",
      "parts": [
        {
          "kind": "written",
          "id": "background-radiation.p-st-bg-1",
          "question": "The counter records 150 counts in 5 minutes. Calculate the background count rate.",
          "modelAnswer": "150 ÷ 5 = 30 counts/minute.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Background count rate",
                "value": 30.0,
                "unit": "counts/minute"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "background-radiation.p-st-bg-2",
          "question": "Name two sources of this background radiation.",
          "modelAnswer": "Radon gas.\nCosmic rays (or rocks and buildings, food and drink).",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "background-radiation.p-st-bg-3",
          "question": "Why does the count rate vary from one minute to the next?",
          "options": [
            {
              "text": "The detector is broken",
              "feedback": "It's because decay is random."
            },
            {
              "text": "The background is switched on and off",
              "feedback": "Decay is random."
            },
            {
              "text": "Radioactive decay is random",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "The room temperature changes",
              "feedback": "Temperature doesn't affect decay."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "background-radiation.p-corrected",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** a source gives 230 counts/minute; the background is 30 counts/minute. What is the corrected count rate?",
      "options": [
        {
          "text": "7.7 counts/minute",
          "feedback": "Subtract, don't divide."
        },
        {
          "text": "230 counts/minute",
          "feedback": "That includes the background."
        },
        {
          "text": "200 counts/minute",
          "correct": true,
          "feedback": "Yes. 230 − 30."
        },
        {
          "text": "260 counts/minute",
          "feedback": "Subtract the background."
        }
      ],
      "extended": true
    },
    {
      "id": "background-radiation.p-food",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why does food contribute to background radiation?",
      "options": [
        {
          "text": "It contains vitamins",
          "feedback": "It contains radioactive isotopes."
        },
        {
          "text": "Food reflects cosmic rays",
          "feedback": "It contains radioactive isotopes."
        },
        {
          "text": "It contains small amounts of radioactive isotopes",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It is cooked using microwaves",
          "feedback": "That's not ionising radiation."
        }
      ]
    },
    {
      "id": "background-radiation.p-def-corrected",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** state what is meant by the corrected count rate.",
      "modelAnswer": "The measured count rate minus the background count rate.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "background-radiation.p-calc-corrected",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a counter records 1800 counts in 3.0 minutes from a source. The background count rate is 25 counts/minute. Calculate the corrected count rate.",
      "modelAnswer": "Measured count rate = 1800 ÷ 3.0 = 600 counts/minute.\nCorrected = 600 − 25 = 575 counts/minute.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Corrected count rate",
            "value": 575.0,
            "unit": "counts/minute"
          }
        ],
        "method": [
          {
            "text": "Measured count rate = 1800 ÷ 3.0 = 600 counts/minute",
            "sub": "1800/3",
            "value": 600.0
          }
        ]
      }
    },
    {
      "id": "background-radiation.p-x-corrected",
      "kind": "numeric",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a source gives a measured count rate of 412 counts/minute. The background is 28 counts/minute. Calculate the corrected count rate.",
      "answer": 384,
      "tolerance": 0.5,
      "explanation": "412 − 28 = 384 counts/minute.",
      "form": "practical",
      "unit": "counts/minute",
      "units": [
        "counts/min",
        "count/min",
        "/min",
        "cpm",
        "counts per minute"
      ],
      "extended": true
    },
    {
      "id": "background-radiation.p-x-bg-first",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why should background radiation be measured before an experiment to find a half-life?",
      "options": [
        {
          "text": "It doesn't matter",
          "feedback": "It must be subtracted."
        },
        {
          "text": "So the source has time to decay",
          "feedback": "It's for correcting the readings."
        },
        {
          "text": "So it can be subtracted from each reading",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "So the detector warms up",
          "feedback": "It's for correcting the readings."
        }
      ],
      "extended": true,
      "form": "practical"
    },
    {
      "id": "background-radiation.p-bg-hl",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a source's measured count rate falls from 520 to 145 counts/minute in 20 minutes. Background is 20 counts/minute. What is the half-life?",
      "options": [
        {
          "text": "10 minutes",
          "correct": true,
          "feedback": "Yes. Corrected: 500 → 125 is 2 half-lives in 20 minutes."
        },
        {
          "text": "5 minutes",
          "feedback": "500 → 125 is two halvings."
        },
        {
          "text": "About 11 minutes",
          "feedback": "Subtract the background first."
        },
        {
          "text": "20 minutes",
          "feedback": "That's two half-lives."
        }
      ],
      "extended": true
    },
    {
      "id": "background-radiation.p-bg-level",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a graph of measured count rate against time levels off at 30 counts/minute rather than reaching zero. Why?",
      "options": [
        {
          "text": "The source has stopped decaying",
          "feedback": "It keeps decaying."
        },
        {
          "text": "The background count rate is 30 counts/minute",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The detector has a minimum reading of 30",
          "feedback": "That's background radiation."
        },
        {
          "text": "The half-life has changed",
          "feedback": "It doesn't change."
        }
      ],
      "extended": true
    },
    {
      "id": "background-radiation.p-variation",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Background radiation is higher in some places, such as areas with granite rocks or at high altitude. Why?",
      "options": [
        {
          "text": "There are more mobile phones",
          "feedback": "Not ionising."
        },
        {
          "text": "It's warmer there",
          "feedback": "Temperature doesn't matter."
        },
        {
          "text": "The air is thinner, so radon is stronger",
          "feedback": "Altitude increases cosmic rays."
        },
        {
          "text": "Granite contains radioactive elements and gives off radon; at altitude there are more cosmic rays",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "background-radiation.p-def-count",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State what is meant by count rate.",
      "modelAnswer": "The number of counts (decays detected) per unit time, e.g. per second or per minute.",
      "form": "definition"
    },
    {
      "id": "background-radiation.p-short-correct",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** explain why a half-life worked out from count rates that include background will be too long.",
      "modelAnswer": "The background adds a constant amount to every reading.\nSo the readings don't halve as quickly (the curve levels off at background), making the time to halve seem longer.",
      "form": "short",
      "extended": true
    },
    {
      "id": "background-radiation.p-calc-bg-total",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** a counter records 4800 counts in 10 minutes near a source, and 240 counts in 8.0 minutes with no source. Calculate the corrected count rate.",
      "modelAnswer": "Measured = 4800 ÷ 10 = 480 counts/minute.\nBackground = 240 ÷ 8.0 = 30 counts/minute.\nCorrected = 480 − 30 = 450 counts/minute.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Corrected count rate",
            "value": 450.0,
            "unit": "counts/minute"
          }
        ],
        "method": [
          {
            "text": "Measured = 4800 ÷ 10 = 480 counts/minute",
            "sub": "4800/10",
            "value": 480.0
          },
          {
            "text": "Background = 240 ÷ 8.0 = 30 counts/minute",
            "sub": "240/8",
            "value": 30.0
          }
        ]
      }
    },
    {
      "id": "background-radiation.p-x-distance",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In a half-life experiment, why must the source stay at the same distance from the detector throughout?",
      "options": [
        {
          "text": "To keep the detector warm",
          "feedback": "It's a control variable."
        },
        {
          "text": "Changing the distance would change the count rate for reasons other than decay",
          "correct": true,
          "feedback": "Yes. It is a control variable."
        },
        {
          "text": "So the source decays at a steady rate",
          "feedback": "Decay doesn't depend on distance."
        },
        {
          "text": "To keep the background constant",
          "feedback": "Background doesn't depend on the source position."
        }
      ],
      "form": "practical"
    },
    {
      "id": "background-radiation.p-x-long",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Counts in 1 minute from the same source are 214, 189, 231, 205. What is the best way to report the count rate?",
      "options": [
        {
          "text": "The mean, about 210 counts/minute, because decay is random",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The highest, 231",
          "feedback": "Use the mean."
        },
        {
          "text": "The first reading, 214",
          "feedback": "Use all the readings."
        },
        {
          "text": "The lowest, 189",
          "feedback": "Use the mean."
        }
      ],
      "form": "practical"
    },
  ],
  // practice-bank:end
};
