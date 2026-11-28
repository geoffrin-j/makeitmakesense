import type { Topic } from "../../schema";

export const starLifeCycle: Topic = {
  id: "star-life-cycle",
  title: "The life cycle of a star",
  summary: "Extended: the iron in your blood and the calcium in your bones were made inside stars that exploded long ago. How stars form, live and die, and how the outcome depends on their mass.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["**Extended:** elements heavier than hydrogen and helium, such as the carbon, oxygen and iron in your body, weren't made in the Big Bang."],
      question: {
        kind: "mcq",
        id: "star-life-cycle.elements",
        question: "Where were the heavier elements made?",
        options: [
          { text: "Inside stars, and in the supernova explosions of massive stars", correct: true, feedback: "Yes. We are made of star material." },
          { text: "In the Earth's core", feedback: "They were made in stars before the Earth formed." },
          { text: "By chemical reactions on Earth", feedback: "Chemical reactions can't make new elements." },
        ],
      },
    },
    {
      type: "visual",
      visual: "star-life",
      caption: "Extended: step through the life of a Sun-like star, then a much more massive one.",
    },
    {
      type: "chat",
      messages: [
        "**Extended: birth.** A star forms from an **interstellar cloud of gas and dust** containing **hydrogen** (a nebula). Gravity pulls the cloud together. A **protostar** is the collapsing cloud, which gets **hotter** as it is pulled in by its own **gravitational attraction**.",
        "When the centre is hot enough, hydrogen fusion begins. The protostar becomes a **stable star** when the **inward force of gravitational attraction** is **balanced** by an **outward force due to the high temperature** in the centre. Our Sun is in this stable stage, which lasts billions of years.",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Extended: running out of fuel.** All stars eventually run out of hydrogen in their centre. When most of it has been converted to helium:\n- **most stars** (like the Sun) expand to form **red giants**\n- **more massive stars** expand to form **red supergiants**.",
        "**Extended: death.**\n- A **red giant** (from a less massive star) throws off its outer layers as a **planetary nebula**, leaving a **white dwarf** at its centre.\n- A **red supergiant** explodes as a **supernova**, forming a **nebula containing hydrogen and new heavier elements**, and leaving behind a **neutron star** or a **black hole** at its centre.\n- The nebula from a supernova may form **new stars with orbiting planets**: the cycle starts again.",
      ],
    },
    {
      type: "trap",
      messages: ["**Extended:** a student says the Sun will one day explode as a supernova and become a black hole."],
      question: {
        kind: "mcq",
        id: "star-life-cycle.sun",
        question: "What will actually happen to the Sun?",
        options: [
          { text: "It will become a red giant, then a planetary nebula with a white dwarf", correct: true, feedback: "Yes. Only much more massive stars become supernovae." },
          { text: "It will become a supernova", feedback: "The Sun isn't massive enough." },
          { text: "It will become a neutron star", feedback: "That's from a supernova." },
          { text: "It will shine for ever", feedback: "It will run out of hydrogen in its core." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "star-life-cycle.teach",
      prompt: "Teach it (Extended): describe the life cycle of a star much more massive than the Sun, from its formation to its end.",
      modelAnswer:
        "It forms from an interstellar cloud of gas and dust containing hydrogen. Gravity makes the cloud collapse and heat up, forming a protostar. When fusion starts, it becomes a stable star, with the inward pull of gravity balanced by the outward force due to the high temperature at its centre. When most of the hydrogen in its core has been turned into helium, it expands into a red supergiant. This explodes as a supernova, forming a nebula containing hydrogen and new heavier elements, and leaving a neutron star or a black hole at the centre. The nebula may later form new stars and planets.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "star-life-cycle.exam-balance",
          question: "**Extended:** what keeps a stable star from collapsing?",
          options: [
            { text: "An outward force due to the high temperature in its centre balances gravity", correct: true, feedback: "Yes." },
            { text: "Its magnetic field", feedback: "It's the balance of gravity and the outward force from the high temperature." },
            { text: "Nothing: stable stars are always shrinking", feedback: "The forces are balanced." },
            { text: "The gravity of other stars", feedback: "It's its own internal balance." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "star-life-cycle.exam-protostar",
          question: "**Extended:** describe what is meant by a protostar. [2]",
          modelAnswer: "An interstellar cloud (of gas and dust) collapsing\nand increasing in temperature because of its internal gravitational attraction.",
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Extended: nebula (gas and dust with hydrogen) → protostar (collapsing, heating) → stable star (gravity balanced by outward force from high temperature).",
        "Extended: hydrogen in the core runs out → red giant (most stars) or red supergiant (more massive stars).",
        "Extended: red giant → planetary nebula + white dwarf. Red supergiant → supernova → nebula (hydrogen + heavier elements) + neutron star or black hole.",
        "Extended: supernova nebulae may form new stars with planets.",
      ],
      mistakes: ["Only very massive stars become supernovae.", "A planetary nebula has nothing to do with planets."],
      examTips: ["Use the exact stage names in order; the mass decides the path after the stable stage."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "star-life-cycle.p-nebula",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** what does a star form from?",
      "options": [
        {
          "text": "A planet",
          "feedback": "Stars form from clouds."
        },
        {
          "text": "A black hole",
          "feedback": "From a cloud of gas and dust."
        },
        {
          "text": "A comet",
          "feedback": "From a cloud of gas and dust."
        },
        {
          "text": "An interstellar cloud of gas and dust containing hydrogen",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "star-life-cycle.p-red-giant",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** what does a Sun-like star become when most of the hydrogen in its centre has been used up?",
      "options": [
        {
          "text": "A black hole",
          "feedback": "That's from a massive star."
        },
        {
          "text": "A red giant",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A protostar",
          "feedback": "That's earlier."
        },
        {
          "text": "A neutron star",
          "feedback": "That's from a supernova."
        }
      ],
      "extended": true
    },
    {
      "id": "star-life-cycle.p-short-stable",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "**Extended:** state why a stable star doesn't collapse.",
      "modelAnswer": "The inward force of gravity is balanced\nby an outward force due to the high temperature in its centre.",
      "form": "short",
      "extended": true
    },
    {
      "id": "star-life-cycle.p-desc-low",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "**Extended:** describe what happens to a star like the Sun after it has used up most of the hydrogen in its centre.",
      "modelAnswer": "It expands to become a red giant.\nIts outer layers drift away to form a planetary nebula.\nA white dwarf is left at the centre.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "star-life-cycle.p-d-low-a",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Extended:** the diagram shows the life cycle of a Sun-like star. What is stage A?",
      "options": [
        {
          "text": "Protostar",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Black hole",
          "feedback": "That's for massive stars."
        },
        {
          "text": "White dwarf",
          "feedback": "That's at the end."
        },
        {
          "text": "Supernova",
          "feedback": "That's for massive stars."
        }
      ],
      "figure": {
        "alt": "The life cycle of a Sun-like star in five boxes: nebula, then box A, then stable star, then red giant, then box B.",
        "panels": [
          {
            "type": "scene",
            "w": 300,
            "h": 80,
            "items": [
              {
                "box": "process",
                "at": [
                  34.0,
                  40
                ],
                "w": 42.0,
                "h": 40,
                "text": "nebula"
              },
              {
                "line": [
                  55.0,
                  40,
                  69.0,
                  40
                ],
                "arrow": true
              },
              {
                "box": "process",
                "at": [
                  90.0,
                  40
                ],
                "w": 42.0,
                "h": 40,
                "text": "A"
              },
              {
                "line": [
                  111.0,
                  40,
                  125.0,
                  40
                ],
                "arrow": true
              },
              {
                "box": "process",
                "at": [
                  146.0,
                  40
                ],
                "w": 42.0,
                "h": 40,
                "text": "stable\nstar"
              },
              {
                "line": [
                  167.0,
                  40,
                  181.0,
                  40
                ],
                "arrow": true
              },
              {
                "box": "process",
                "at": [
                  202.0,
                  40
                ],
                "w": 42.0,
                "h": 40,
                "text": "red\ngiant"
              },
              {
                "line": [
                  223.0,
                  40,
                  237.0,
                  40
                ],
                "arrow": true
              },
              {
                "box": "process",
                "at": [
                  258.0,
                  40
                ],
                "w": 42.0,
                "h": 40,
                "text": "B"
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "star-life-cycle.p-protostar",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what is a protostar?",
      "options": [
        {
          "text": "A collapsing cloud of gas and dust that heats up because of its own gravity",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The remains of a supernova",
          "feedback": "That's a neutron star or nebula."
        },
        {
          "text": "A star that has run out of hydrogen",
          "feedback": "That's a red giant stage."
        },
        {
          "text": "A star made of protons only",
          "feedback": "It's a collapsing, heating cloud."
        }
      ],
      "extended": true
    },
    {
      "id": "star-life-cycle.p-balance",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what is balanced in a stable star?",
      "options": [
        {
          "text": "Fusion and fission",
          "feedback": "It's a force balance."
        },
        {
          "text": "The inward force of gravity and an outward force due to the high temperature at its centre",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Heat in and heat out only",
          "feedback": "It's a force balance."
        },
        {
          "text": "Gravity and magnetism",
          "feedback": "It's gravity and the outward force from the high temperature."
        }
      ],
      "extended": true
    },
    {
      "id": "star-life-cycle.p-white-dwarf",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what is left at the centre of a planetary nebula?",
      "options": [
        {
          "text": "A planet",
          "feedback": "A white dwarf."
        },
        {
          "text": "A black hole",
          "feedback": "That's from a supernova."
        },
        {
          "text": "A neutron star",
          "feedback": "That's from a supernova."
        },
        {
          "text": "A white dwarf",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "star-life-cycle.p-supernova",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what happens to a red supergiant at the end of its life?",
      "options": [
        {
          "text": "It becomes a white dwarf directly",
          "feedback": "That's for less massive stars."
        },
        {
          "text": "It turns into a planet",
          "feedback": "It explodes."
        },
        {
          "text": "It explodes as a supernova",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It becomes a protostar",
          "feedback": "That's the start."
        }
      ],
      "extended": true
    },
    {
      "id": "star-life-cycle.p-remnant",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what can be left at the centre after a supernova?",
      "options": [
        {
          "text": "A neutron star or a black hole",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A white dwarf",
          "feedback": "That's from a red giant."
        },
        {
          "text": "A protostar",
          "feedback": "That's a young star."
        },
        {
          "text": "A red giant",
          "feedback": "That's earlier."
        }
      ],
      "extended": true
    },
    {
      "id": "star-life-cycle.p-def-protostar",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** define a protostar.",
      "modelAnswer": "An interstellar cloud (of gas and dust) that is collapsing and increasing in temperature due to its internal gravitational attraction.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "star-life-cycle.p-short-planetary",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** describe what happens to a red giant formed from a less massive star.",
      "modelAnswer": "Its outer layers drift away to form a planetary nebula.\nA white dwarf is left at its centre.",
      "form": "short",
      "extended": true
    },
    {
      "id": "star-life-cycle.p-desc-birth",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** describe how a star forms.",
      "modelAnswer": "An interstellar cloud of gas and dust (containing hydrogen) starts to collapse under gravity.\nAs it collapses it heats up, forming a protostar.\nWhen it is hot enough for fusion, and gravity is balanced by the outward force from the high temperature, it becomes a stable star.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "star-life-cycle.p-desc-massive",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** describe what happens to a star much more massive than the Sun when its core hydrogen runs out.",
      "modelAnswer": "It expands to form a red supergiant.\nThis explodes as a supernova, forming a nebula containing hydrogen and new heavier elements.\nA neutron star or a black hole is left at the centre.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "star-life-cycle.p-d-low-b",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in the diagram of a Sun-like star's life, what is stage B?",
      "options": [
        {
          "text": "A supernova",
          "feedback": "That's for massive stars."
        },
        {
          "text": "A planetary nebula with a white dwarf",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A protostar",
          "feedback": "That's stage A."
        },
        {
          "text": "A black hole",
          "feedback": "That's for massive stars."
        }
      ],
      "figure": {
        "alt": "The life cycle of a Sun-like star in five boxes: nebula, then box A, then stable star, then red giant, then box B.",
        "panels": [
          {
            "type": "scene",
            "w": 300,
            "h": 80,
            "items": [
              {
                "box": "process",
                "at": [
                  34.0,
                  40
                ],
                "w": 42.0,
                "h": 40,
                "text": "nebula"
              },
              {
                "line": [
                  55.0,
                  40,
                  69.0,
                  40
                ],
                "arrow": true
              },
              {
                "box": "process",
                "at": [
                  90.0,
                  40
                ],
                "w": 42.0,
                "h": 40,
                "text": "A"
              },
              {
                "line": [
                  111.0,
                  40,
                  125.0,
                  40
                ],
                "arrow": true
              },
              {
                "box": "process",
                "at": [
                  146.0,
                  40
                ],
                "w": 42.0,
                "h": 40,
                "text": "stable\nstar"
              },
              {
                "line": [
                  167.0,
                  40,
                  181.0,
                  40
                ],
                "arrow": true
              },
              {
                "box": "process",
                "at": [
                  202.0,
                  40
                ],
                "w": 42.0,
                "h": 40,
                "text": "red\ngiant"
              },
              {
                "line": [
                  223.0,
                  40,
                  237.0,
                  40
                ],
                "arrow": true
              },
              {
                "box": "process",
                "at": [
                  258.0,
                  40
                ],
                "w": 42.0,
                "h": 40,
                "text": "B"
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "star-life-cycle.p-st-life",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "**Extended:** the Sun is a stable star that will eventually change.",
      "parts": [
        {
          "kind": "written",
          "id": "star-life-cycle.p-st-life-1",
          "question": "Explain why the Sun is stable at present.",
          "modelAnswer": "The inward force of gravity\nis balanced by the outward force due to the high temperature in its centre.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "star-life-cycle.p-st-life-2",
          "question": "State what the Sun will become when it runs out of hydrogen in its core.",
          "modelAnswer": "A red giant.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "star-life-cycle.p-st-life-3",
          "question": "State what will finally be left at its centre.",
          "modelAnswer": "A white dwarf.",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "star-life-cycle.p-elements",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** where do heavy elements such as iron and gold in the Earth come from?",
      "options": [
        {
          "text": "Chemical reactions on Earth",
          "feedback": "They can't make new elements."
        },
        {
          "text": "The Big Bang",
          "feedback": "That made mainly hydrogen and helium."
        },
        {
          "text": "Stars and supernovae that existed before the Solar System",
          "correct": true,
          "feedback": "Yes. Supernova nebulae contain new heavier elements."
        },
        {
          "text": "The Sun's current fusion",
          "feedback": "The Sun makes helium now."
        }
      ],
      "extended": true
    },
    {
      "id": "star-life-cycle.p-mass-decides",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** what decides whether a star ends as a white dwarf or as a neutron star or black hole?",
      "options": [
        {
          "text": "The number of planets it has",
          "feedback": "It's the mass."
        },
        {
          "text": "Its mass",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Its distance from the Earth",
          "feedback": "No."
        },
        {
          "text": "Its colour at birth",
          "feedback": "It's the mass."
        }
      ],
      "extended": true
    },
    {
      "id": "star-life-cycle.p-new-stars",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** what can happen to the nebula left after a supernova?",
      "options": [
        {
          "text": "It can form new stars with orbiting planets",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It turns back into the same star",
          "feedback": "New stars form."
        },
        {
          "text": "It always becomes a black hole",
          "feedback": "The nebula can form new stars."
        },
        {
          "text": "Nothing: it disappears",
          "feedback": "It can form new stars and planets."
        }
      ],
      "extended": true
    },
    {
      "id": "star-life-cycle.p-hydrogen-runs",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why does a star eventually leave the stable stage?",
      "options": [
        {
          "text": "Its gravity disappears",
          "feedback": "Gravity remains."
        },
        {
          "text": "It runs out of hydrogen in its centre to fuse",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It gets too cold",
          "feedback": "Fuel runs out in its core."
        },
        {
          "text": "It is hit by a comet",
          "feedback": "It runs out of fuel."
        }
      ],
      "extended": true
    },
    {
      "id": "star-life-cycle.p-def-supernova",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** state what is meant by a supernova.",
      "modelAnswer": "The explosion of a red supergiant (very massive star) at the end of its life.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "star-life-cycle.p-short-nebula",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** explain why the nebula from a supernova is different from the cloud that formed the original star.",
      "modelAnswer": "It contains new heavier elements made in the star and in the supernova.\nThe original cloud was mainly hydrogen (and helium).",
      "form": "short",
      "extended": true
    },
    {
      "id": "star-life-cycle.p-desc-full",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** compare the life cycles of a star like the Sun and a star much more massive than the Sun, after the stable stage.",
      "modelAnswer": "Both stars run out of hydrogen in their centres.\nThe Sun-like star expands into a red giant; the massive star into a red supergiant.\nThe red giant forms a planetary nebula with a white dwarf at its centre.\nThe red supergiant explodes as a supernova, forming a nebula with heavier elements and leaving a neutron star or black hole.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "star-life-cycle.p-desc-stable",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** explain how a protostar becomes a stable star, and what keeps it stable.",
      "modelAnswer": "Gravity makes the cloud collapse, so it gets hotter and denser.\nWhen the centre is hot enough, hydrogen nuclei fuse into helium, releasing energy.\nThe outward force due to the high temperature then balances the inward pull of gravity, so the star is stable.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "star-life-cycle.p-d-high",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** the diagram shows the end of a massive star's life. What are X and Y?",
      "options": [
        {
          "text": "X supernova; Y neutron star or black hole",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "X protostar; Y stable star",
          "feedback": "Those are early stages."
        },
        {
          "text": "X white dwarf; Y planetary nebula",
          "feedback": "That's a Sun-like star."
        },
        {
          "text": "X red giant; Y supernova",
          "feedback": "The supergiant comes before X."
        }
      ],
      "figure": {
        "alt": "The life cycle of a very massive star in five boxes: stable star, then red supergiant, then box X, then box Y, with a nebula also formed.",
        "panels": [
          {
            "type": "scene",
            "w": 280,
            "h": 80,
            "items": [
              {
                "box": "process",
                "at": [
                  38.5,
                  40
                ],
                "w": 51.0,
                "h": 40,
                "text": "stable\nstar"
              },
              {
                "line": [
                  64.0,
                  40,
                  78.0,
                  40
                ],
                "arrow": true
              },
              {
                "box": "process",
                "at": [
                  103.5,
                  40
                ],
                "w": 51.0,
                "h": 40,
                "text": "red\nsuper-\ngiant"
              },
              {
                "line": [
                  129.0,
                  40,
                  143.0,
                  40
                ],
                "arrow": true
              },
              {
                "box": "process",
                "at": [
                  168.5,
                  40
                ],
                "w": 51.0,
                "h": 40,
                "text": "X"
              },
              {
                "line": [
                  194.0,
                  40,
                  208.0,
                  40
                ],
                "arrow": true
              },
              {
                "box": "process",
                "at": [
                  233.5,
                  40
                ],
                "w": 51.0,
                "h": 40,
                "text": "Y"
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "star-life-cycle.p-st-cycle",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "**Extended:** a star 20 times the mass of the Sun reaches the end of its stable stage.",
      "parts": [
        {
          "kind": "written",
          "id": "star-life-cycle.p-st-cycle-1",
          "question": "State what it becomes when most of the hydrogen in its centre has been converted to helium.",
          "modelAnswer": "A red supergiant.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "star-life-cycle.p-st-cycle-2",
          "question": "Describe what happens next and what is left.",
          "modelAnswer": "It explodes as a supernova.\nA neutron star or black hole is left at the centre, inside a nebula.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "star-life-cycle.p-st-cycle-3",
          "question": "Explain why the nebula is important for forming planets like the Earth.",
          "modelAnswer": "It contains new heavier elements, which can form new stars and rocky planets.",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
