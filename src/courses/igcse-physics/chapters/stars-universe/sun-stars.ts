import type { Topic } from "../../schema";

export const sunStars: Topic = {
  id: "sun-stars",
  title: "The Sun, stars and galaxies",
  summary: "The nearest star after the Sun is so far away that its light takes over four years to reach us. The Sun as a star, galaxies and the Milky Way, and the light-year.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Light from the Sun takes about 8 minutes to reach us. Light from Proxima Centauri, the next nearest star, takes about 4.2 years."],
      question: {
        kind: "mcq",
        id: "sun-stars.proxima",
        question: "What does this tell you about the other stars in our galaxy?",
        options: [
          { text: "They are very much further away from the Earth than the Sun is", correct: true, feedback: "Yes. So astronomers measure distances in light-years." },
          { text: "They are smaller than the Sun", feedback: "It tells you about distance, not size." },
          { text: "Their light travels more slowly", feedback: "All light travels at the same speed in space." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The **Sun** is a **star of medium size**, made mostly of **hydrogen and helium**. It radiates most of its energy in the **infrared**, **visible light** and **ultraviolet** regions of the electromagnetic spectrum.",
        "**Extended:** stars are powered by **nuclear reactions** that release energy. In **stable** stars, these are the **fusion of hydrogen into helium**.",
      ],
    },
    {
      type: "chat",
      messages: [
        "A **galaxy** is made up of **many billions of stars**. The Sun is one star in the galaxy called the **Milky Way**. The other stars in the Milky Way are **much further away** from the Earth than the Sun is.",
        "Astronomical distances are measured in **light-years**. **One light-year** is the distance travelled by light in (the vacuum of) space in **one year**. It is a distance, not a time.",
        "**Extended:** 1 light-year = **9.5 × 10¹⁵ m**.",
      ],
    },
    {
      type: "worked",
      problem: "**Extended:** show that one light-year is about 9.5 × 10¹⁵ m. (Speed of light = 3.0 × 10⁸ m/s)",
      steps: ["One year = 365 × 24 × 3600 = 3.15 × 10⁷ s.", "distance = speed × time = 3.0 × 10⁸ × 3.15 × 10⁷."],
      answer: "9.5 × 10¹⁵ m",
    },
    {
      type: "trap",
      messages: ["A student says: \"a light-year is how long light takes to reach us from a star\"."],
      question: {
        kind: "mcq",
        id: "sun-stars.lightyear",
        question: "What is a light-year?",
        options: [
          { text: "A distance: how far light travels in space in one year", correct: true, feedback: "Yes." },
          { text: "A time of one year", feedback: "That's the trap: it's a distance." },
          { text: "The speed of light", feedback: "It's a distance." },
          { text: "The brightness of a star", feedback: "It's a distance." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "sun-stars.teach",
      prompt: "Teach it: describe the Sun as a star, and explain what a light-year is and why astronomers use it.",
      modelAnswer:
        "The Sun is a medium-sized star made mostly of hydrogen and helium. It gives out most of its energy as infrared, visible light and ultraviolet. Extended: its energy comes from nuclear fusion of hydrogen into helium. A light-year is the distance light travels in space in one year (about 9.5 × 10¹⁵ m). Astronomers use it because distances to stars and galaxies are so huge that metres would give enormous numbers.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "sun-stars.exam-made",
          question: "What is the Sun mostly made of?",
          options: [
            { text: "Hydrogen and helium", correct: true, feedback: "Yes." },
            { text: "Oxygen and nitrogen", feedback: "That's the Earth's air." },
            { text: "Iron and nickel", feedback: "That's the Earth's core." },
            { text: "Carbon and oxygen", feedback: "Mostly hydrogen and helium." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "sun-stars.exam-energy",
          question: "**Extended:** state the process that releases energy in a stable star such as the Sun. [1]",
          modelAnswer: "Nuclear fusion of hydrogen (nuclei) into helium.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Galaxy", meaning: "A collection of many billions of stars." },
        { term: "Light-year", meaning: "The distance travelled by light in space in one year (Extended: 9.5 × 10¹⁵ m)." },
      ],
      points: [
        "Sun: medium-sized star, mostly hydrogen and helium; radiates mainly infrared, visible and ultraviolet.",
        "The Sun is in the Milky Way galaxy; other stars are much further away than the Sun.",
        "Extended: stable stars fuse hydrogen into helium.",
      ],
      mistakes: ["A light-year is a distance, not a time."],
      examTips: ["Remember 9.5 × 10¹⁵ m for one light-year (Extended)."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "sun-stars.p-sun-size",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What kind of star is the Sun?",
      "options": [
        {
          "text": "A medium-sized star",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A red giant",
          "feedback": "Not yet."
        },
        {
          "text": "A white dwarf",
          "feedback": "It's a stable star now."
        },
        {
          "text": "The largest star",
          "feedback": "It's medium-sized."
        }
      ]
    },
    {
      "id": "sun-stars.p-made-of",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The Sun is mostly made of…",
      "options": [
        {
          "text": "carbon and silicon",
          "feedback": "Mostly hydrogen and helium."
        },
        {
          "text": "iron and nickel",
          "feedback": "No."
        },
        {
          "text": "oxygen and nitrogen",
          "feedback": "No."
        },
        {
          "text": "hydrogen and helium",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "sun-stars.p-radiates",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In which regions of the EM spectrum does the Sun radiate most of its energy?",
      "options": [
        {
          "text": "Radio and microwave",
          "feedback": "Mostly IR, visible and UV."
        },
        {
          "text": "X-rays and gamma",
          "feedback": "Mostly IR, visible and UV."
        },
        {
          "text": "Infrared, visible and ultraviolet",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Visible only",
          "feedback": "Also infrared and ultraviolet."
        }
      ]
    },
    {
      "id": "sun-stars.p-galaxy",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a galaxy?",
      "options": [
        {
          "text": "A collection of many billions of stars",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A single large star",
          "feedback": "It contains billions."
        },
        {
          "text": "A cloud of dust only",
          "feedback": "It's billions of stars."
        },
        {
          "text": "A planet and its moons",
          "feedback": "That's a planetary system."
        }
      ]
    },
    {
      "id": "sun-stars.p-milky",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which galaxy is the Sun in?",
      "options": [
        {
          "text": "Andromeda",
          "feedback": "That's another galaxy."
        },
        {
          "text": "The Solar galaxy",
          "feedback": "It's the Milky Way."
        },
        {
          "text": "It isn't in a galaxy",
          "feedback": "It's in the Milky Way."
        },
        {
          "text": "The Milky Way",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "sun-stars.p-ly",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a light-year?",
      "options": [
        {
          "text": "The speed of light",
          "feedback": "It's a distance."
        },
        {
          "text": "The age of a star",
          "feedback": "It's a distance."
        },
        {
          "text": "The distance light travels in space in one year",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A unit of time",
          "feedback": "It's a distance."
        }
      ]
    },
    {
      "id": "sun-stars.p-far",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How do the distances to other stars in the Milky Way compare with the distance to the Sun?",
      "options": [
        {
          "text": "They are much further away",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Exactly 1 light-year",
          "feedback": "Most are many light-years away."
        },
        {
          "text": "About the same",
          "feedback": "Much further."
        },
        {
          "text": "Closer",
          "feedback": "The Sun is the nearest star."
        }
      ]
    },
    {
      "id": "sun-stars.p-def-ly",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what is meant by a light-year.",
      "modelAnswer": "The distance travelled by light in space (a vacuum) in one year.",
      "form": "definition"
    },
    {
      "id": "sun-stars.p-def-galaxy",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State what a galaxy is.",
      "modelAnswer": "A collection of many billions of stars.",
      "form": "definition"
    },
    {
      "id": "sun-stars.p-short-sun",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe the Sun as a star.",
      "modelAnswer": "A medium-sized star, made mostly of hydrogen and helium.\nIt radiates most of its energy as infrared, visible light and ultraviolet.",
      "form": "short"
    },
    {
      "id": "sun-stars.p-calc-light-years",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "A star is 8.6 light-years away. State how long its light takes to reach us.",
      "modelAnswer": "8.6 years.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Time",
            "value": 8.6,
            "unit": "years"
          }
        ]
      }
    },
    {
      "id": "sun-stars.p-calc-ly-m",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "**Extended:** a star is 4.0 light-years away. Calculate its distance in metres. (1 light-year = 9.5 × 10¹⁵ m)",
      "modelAnswer": "Distance = 4.0 × 9.5 × 10¹⁵.\n= 3.8 × 10¹⁶ m.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Distance",
            "value": 3.8e+16,
            "unit": "m"
          }
        ],
        "method": [
          {
            "text": "Multiplies 4.0 by 9.5 × 10¹⁵",
            "sub": "4*9.5e15"
          }
        ]
      }
    },
    {
      "id": "sun-stars.p-desc-galaxy",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the position of the Sun in the Universe.",
      "modelAnswer": "The Sun is one of many billions of stars in a galaxy called the Milky Way.\nThe other stars in the Milky Way are much further away than the Sun.\nThe Milky Way is one of many billions of galaxies in the Universe.",
      "form": "descriptive"
    },
    {
      "id": "sun-stars.p-st-sun",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "The Sun is our nearest star.",
      "parts": [
        {
          "kind": "written",
          "id": "sun-stars.p-st-sun-1",
          "question": "State two substances that make up most of the Sun.",
          "modelAnswer": "Hydrogen.\nHelium.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "sun-stars.p-st-sun-2",
          "question": "Name the galaxy the Sun belongs to.",
          "modelAnswer": "The Milky Way.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "sun-stars.p-st-sun-3",
          "question": "In which regions of the spectrum does the Sun radiate most of its energy?",
          "options": [
            {
              "text": "Radio waves only",
              "feedback": "Mostly IR, visible and UV."
            },
            {
              "text": "Gamma rays only",
              "feedback": "Mostly IR, visible and UV."
            },
            {
              "text": "Sound",
              "feedback": "Sound isn't EM radiation."
            },
            {
              "text": "Infrared, visible and ultraviolet",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "sun-stars.p-st-ly",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Astronomers use the light-year to measure distances to stars.",
      "parts": [
        {
          "kind": "written",
          "id": "sun-stars.p-st-ly-1",
          "question": "State what is meant by a light-year.",
          "modelAnswer": "The distance light travels in space in one year.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "sun-stars.p-st-ly-2",
          "question": "Explain why astronomers use light-years rather than metres.",
          "modelAnswer": "Distances to stars are so large that numbers in metres are enormous and awkward.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "sun-stars.p-st-ly-3",
          "question": "**Extended:** state the value of one light-year in metres.",
          "modelAnswer": "9.5 × 10¹⁵ m.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "sun-stars.p-fusion",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what process releases energy in a stable star?",
      "options": [
        {
          "text": "Nuclear fusion of hydrogen into helium",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Burning of hydrogen in oxygen",
          "feedback": "It's nuclear fusion."
        },
        {
          "text": "Radioactive decay of helium",
          "feedback": "It's fusion."
        },
        {
          "text": "Nuclear fission of uranium",
          "feedback": "Stars use fusion."
        }
      ],
      "extended": true
    },
    {
      "id": "sun-stars.p-ly-value",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what is one light-year in metres?",
      "options": [
        {
          "text": "1.5 × 10¹¹ m",
          "feedback": "That's the Earth–Sun distance."
        },
        {
          "text": "3.0 × 10⁸ m",
          "feedback": "That's the distance light travels in one second."
        },
        {
          "text": "9.5 × 10¹⁵ m",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "3.2 × 10⁷ m",
          "feedback": "That's the number of seconds in a year."
        }
      ],
      "extended": true
    },
    {
      "id": "sun-stars.p-ly-time",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A galaxy is 2.5 million light-years away. What does this tell you about the light we see from it?",
      "options": [
        {
          "text": "It left the galaxy 2.5 million years ago",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It will arrive in 2.5 million years",
          "feedback": "It has already arrived."
        },
        {
          "text": "It travels at 2.5 million m/s",
          "feedback": "It travels at the speed of light."
        },
        {
          "text": "It left 2.5 million seconds ago",
          "feedback": "Light-years link to years."
        }
      ]
    },
    {
      "id": "sun-stars.p-short-energy",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** explain where the Sun's energy comes from.",
      "modelAnswer": "Nuclear fusion reactions in its core.\nHydrogen nuclei fuse to form helium, releasing energy.",
      "form": "short",
      "extended": true
    },
    {
      "id": "sun-stars.p-calc-ly",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** show that one light-year is about 9.5 × 10¹⁵ m. (Speed of light = 3.0 × 10⁸ m/s)",
      "modelAnswer": "One year = 365 × 24 × 3600 = 3.15 × 10⁷ s.\nDistance = speed × time = 3.0 × 10⁸ × 3.15 × 10⁷.\n= 9.5 × 10¹⁵ m.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "One light-year",
            "value": 9460800000000000.0,
            "unit": "m"
          }
        ],
        "method": [
          {
            "text": "One year = 365 × 24 × 3600 = 3.15 × 10⁷ s",
            "value": 31536000.0
          },
          {
            "text": "Uses distance = speed × time",
            "eq": "speed",
            "sub": [
              "3e8*3.15e7",
              "3e8*31536000"
            ]
          }
        ]
      }
    },
    {
      "id": "sun-stars.p-st-distance",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "**Extended:** Sirius is 8.6 light-years from the Earth. (1 light-year = 9.5 × 10¹⁵ m)",
      "parts": [
        {
          "kind": "written",
          "id": "sun-stars.p-st-distance-1",
          "question": "State how long light takes to reach us from Sirius.",
          "modelAnswer": "8.6 years.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "sun-stars.p-st-distance-2",
          "question": "Calculate the distance to Sirius in metres.",
          "modelAnswer": "8.6 × 9.5 × 10¹⁵.\n= 8.2 × 10¹⁶ m.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Distance",
                "value": 8.17e+16,
                "unit": "m"
              }
            ],
            "method": [
              {
                "text": "Multiplies 8.6 by 9.5 × 10¹⁵",
                "sub": "8.6*9.5e15"
              }
            ]
          }
        },
        {
          "kind": "mcq",
          "id": "sun-stars.p-st-distance-3",
          "question": "Which statement about Sirius is correct?",
          "options": [
            {
              "text": "It is much further away than the Sun",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It is in another galaxy",
              "feedback": "It's in the Milky Way."
            },
            {
              "text": "It is closer than the Sun",
              "feedback": "The Sun is the nearest star."
            },
            {
              "text": "It is a planet",
              "feedback": "It's a star."
            }
          ]
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "sun-stars.p-milky-ly",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Light takes about 100 000 years to cross the Milky Way. What does this tell you?",
      "options": [
        {
          "text": "Light is slow in galaxies",
          "feedback": "It travels at its normal speed."
        },
        {
          "text": "The Milky Way is 100 000 years old",
          "feedback": "It's a distance."
        },
        {
          "text": "The Milky Way is about 100 000 light-years across",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The Milky Way is 100 000 km wide",
          "feedback": "Light-years."
        }
      ]
    },
    {
      "id": "sun-stars.p-old-light",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "When you look at a star 500 light-years away, what do you see?",
      "options": [
        {
          "text": "The star as it is now",
          "feedback": "The light took 500 years to arrive."
        },
        {
          "text": "Nothing",
          "feedback": "You see old light."
        },
        {
          "text": "The star as it will be in 500 years",
          "feedback": "It's the past."
        },
        {
          "text": "The star as it was 500 years ago",
          "correct": true,
          "feedback": "Yes. The light left it 500 years ago."
        }
      ]
    },
    {
      "id": "sun-stars.p-uv-ir",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why do space telescopes study the Sun in infrared and ultraviolet as well as visible light?",
      "options": [
        {
          "text": "The Sun gives out only IR and UV",
          "feedback": "It gives out visible too."
        },
        {
          "text": "IR and UV travel faster",
          "feedback": "All EM waves travel at the same speed."
        },
        {
          "text": "Visible light from the Sun doesn't reach space",
          "feedback": "It does."
        },
        {
          "text": "The Sun radiates a lot of its energy in these regions, and UV is largely absorbed by the atmosphere",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "sun-stars.p-def-mw",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State the approximate diameter of the Milky Way.",
      "modelAnswer": "About 100 000 light-years.",
      "form": "definition"
    },
    {
      "id": "sun-stars.p-short-old",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why looking at very distant galaxies lets astronomers see the Universe as it was long ago.",
      "modelAnswer": "Light takes a very long time to travel such huge distances (millions or billions of years).\nSo the light we see now left the galaxies long ago, showing them as they were then.",
      "form": "short"
    },
    {
      "id": "sun-stars.p-calc-mw-m",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** the Milky Way is about 100 000 light-years across. Calculate its diameter in metres. (1 light-year = 9.5 × 10¹⁵ m)",
      "modelAnswer": "Diameter = 100 000 × 9.5 × 10¹⁵.\n= 9.5 × 10²⁰ m.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Diameter",
            "value": 9.5e+20,
            "unit": "m"
          }
        ],
        "method": [
          {
            "text": "Multiplies 100 000 by 9.5 × 10¹⁵",
            "sub": [
              "100000*9.5e15",
              "1e5*9.5e15"
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
