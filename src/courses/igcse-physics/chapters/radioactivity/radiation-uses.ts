import type { Topic } from "../../schema";

export const radiationUses: Topic = {
  id: "radiation-uses",
  title: "Choosing a radioactive isotope",
  summary: "Extended: a smoke alarm, a paper mill, a food factory and a cancer clinic each pick a different isotope. How the type of radiation and the half-life decide which isotope does each job.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["**Extended:** a household smoke alarm contains a small amount of americium-241, which emits α-particles and has a half-life of 430 years."],
      question: {
        kind: "mcq",
        id: "radiation-uses.alarm",
        question: "Why is a long half-life useful here?",
        options: [
          { text: "The source keeps the same activity for the whole life of the alarm, so it never needs replacing", correct: true, feedback: "Yes." },
          { text: "It makes the radiation more penetrating", feedback: "Half-life doesn't change the type of radiation." },
          { text: "It makes the alarm louder", feedback: "It keeps the activity steady for years." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Extended:** two questions decide which isotope to use:\n1. **Which radiation?** Does it need to be absorbed nearby (α), pass partly through a thin material (β), or pass through the body or thick materials (γ)?\n2. **What half-life?** Long enough to last as long as needed, but short enough not to stay dangerous (especially inside the body).",
      ],
    },
    {
      type: "chat",
      messages: [
        "**(a) Smoke alarms: α, long half-life.** α-particles ionise the air between two plates, so a small current flows. Smoke absorbs the α-particles, the current falls, and the alarm sounds. α is safe here because it can't get out of the alarm. A long half-life means the source lasts for years.",
        "**(b) Irradiating food** and **(c) sterilising medical equipment: γ.** γ-rays pass through the packaging and kill bacteria inside without making the food or equipment radioactive. A long half-life (e.g. cobalt-60, about 5 years) means the source doesn't need replacing often.",
      ],
    },
    {
      type: "chat",
      messages: [
        "**(d) Measuring and controlling thickness: choose by penetration.** A source is on one side of a sheet and a detector on the other. If the sheet gets thicker, more radiation is absorbed and the count rate falls; the machine adjusts the rollers. For **paper or thin plastic**, use **β** (α would be stopped completely; γ would pass through almost unchanged, so changes in thickness wouldn't show). For **thick metal sheets**, use **γ**. A long half-life keeps the count rate steady, so changes are due to thickness.",
        "**(e) Diagnosis and treatment of cancer: γ.** For **diagnosis**, a γ-emitting tracer with a **short half-life** (hours, e.g. technetium-99m) is injected; γ passes out of the body to a detector, and the short half-life keeps the patient's dose low. For **treatment** (radiotherapy), beams of γ from outside the body are aimed at the tumour from different directions to kill cancer cells.",
      ],
    },
    {
      type: "trap",
      messages: ["**Extended:** a paper mill wants to monitor the thickness of paper. An engineer suggests a gamma source because it is the most penetrating."],
      question: {
        kind: "mcq",
        id: "radiation-uses.paper",
        question: "Why is gamma a poor choice?",
        options: [
          { text: "Almost all the γ passes through paper, so small changes in thickness barely change the count rate", correct: true, feedback: "Yes. β is partly absorbed by paper, so it's sensitive to thickness." },
          { text: "γ would burn the paper", feedback: "The point is sensitivity to thickness." },
          { text: "γ is stopped completely by paper", feedback: "γ passes through easily." },
          { text: "γ has too short a half-life", feedback: "Half-life depends on the isotope, not the radiation type." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "radiation-uses.teach",
      prompt: "Teach it (Extended): explain why a hospital uses a γ-emitter with a half-life of about 6 hours as a tracer to diagnose a problem inside a patient's body.",
      modelAnswer:
        "The tracer must be detected from outside the body, so it must emit γ-radiation, which is weakly ionising and penetrates the body to reach the detector; α or β would be absorbed inside and do more damage. A half-life of about 6 hours is long enough for the tracer to spread through the body and for the scan to be done, but short enough that the activity quickly falls, so the patient receives only a small dose.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "radiation-uses.exam-steel",
          question: "**Extended:** which radiation is best for monitoring the thickness of steel sheets several centimetres thick?",
          options: [
            { text: "Gamma", correct: true, feedback: "Yes. Only γ penetrates thick steel." },
            { text: "Alpha", feedback: "α can't get through." },
            { text: "Beta", feedback: "β is stopped by a few mm of metal." },
            { text: "Any of them", feedback: "Only γ penetrates thick steel." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "radiation-uses.exam-alarm",
          question: "**Extended:** explain why the source in a smoke alarm emits α-particles and has a long half-life. [2]",
          modelAnswer: "α-particles are strongly ionising, so they ionise the air to make a current that smoke can interrupt; they can't escape the alarm, so it is safe.\nA long half-life means the activity stays almost constant for the life of the alarm.",
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Extended: smoke alarms: α, long half-life.",
        "Extended: food irradiation and sterilising equipment: γ (penetrates packaging; doesn't make things radioactive).",
        "Extended: thickness control: β for paper/thin sheets, γ for thick metal; long half-life.",
        "Extended: cancer: γ tracers with short half-life for diagnosis; γ beams for treatment.",
      ],
      mistakes: ["Most penetrating isn't always best: the radiation must be partly absorbed to sense thickness.", "Irradiated food doesn't become radioactive."],
      examTips: ["Always give two reasons: the radiation type (ionising/penetration) and the half-life."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "radiation-uses.p-alarm",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** why do smoke alarms use an α-emitter?",
      "options": [
        {
          "text": "α is not ionising",
          "feedback": "It's the most ionising."
        },
        {
          "text": "α ionises the air strongly but is easily stopped by smoke, and can't escape the alarm",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "α has a short half-life",
          "feedback": "Alarm sources have long half-lives."
        },
        {
          "text": "α passes through walls",
          "feedback": "It's stopped by paper."
        }
      ],
      "extended": true
    },
    {
      "id": "radiation-uses.p-tracer",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** a medical tracer is injected into a patient. Which is the best choice?",
      "options": [
        {
          "text": "A γ-emitter with a half-life of a few hours",
          "correct": true,
          "feedback": "Yes. Detectable outside the body; small dose."
        },
        {
          "text": "A γ-emitter with a half-life of 100 years",
          "feedback": "The patient would stay radioactive."
        },
        {
          "text": "A β-emitter with a half-life of 1000 years",
          "feedback": "Wrong radiation and half-life."
        },
        {
          "text": "An α-emitter with a half-life of a few hours",
          "feedback": "α wouldn't escape the body and is very damaging inside."
        }
      ],
      "extended": true
    },
    {
      "id": "radiation-uses.p-sterilise",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** which radiation is used to sterilise sealed medical equipment?",
      "options": [
        {
          "text": "Gamma",
          "correct": true,
          "feedback": "Yes. It passes through the packaging."
        },
        {
          "text": "Ultraviolet only",
          "feedback": "Gamma rays are used."
        },
        {
          "text": "Beta",
          "feedback": "β wouldn't penetrate all of it reliably."
        },
        {
          "text": "Alpha",
          "feedback": "α can't get through packaging."
        }
      ],
      "extended": true
    },
    {
      "id": "radiation-uses.p-short-thickness",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** explain why β-radiation is used to monitor the thickness of paper.",
      "modelAnswer": "β is partly absorbed by paper, so the count rate depends on the thickness.\nα would be completely stopped, and γ would pass through almost unchanged.",
      "form": "short",
      "extended": true
    },
    {
      "id": "radiation-uses.p-desc-food",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "**Extended:** explain why γ-radiation from a long-half-life source is used to irradiate food.",
      "modelAnswer": "γ-radiation penetrates the packaging and the food, killing bacteria throughout.\nIt doesn't make the food radioactive.\nA long half-life means the source keeps a steady activity and doesn't need replacing often.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "radiation-uses.p-d-thick",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** in the thickness-control system shown, the detector count rate suddenly falls. What does the control unit do?",
      "options": [
        {
          "text": "Nothing",
          "feedback": "It corrects the thickness."
        },
        {
          "text": "Switches the source off",
          "feedback": "It adjusts the rollers."
        },
        {
          "text": "Moves the rollers apart",
          "feedback": "A lower count rate means thicker paper."
        },
        {
          "text": "Moves the rollers closer together, because the paper has become thicker",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "figure": {
        "alt": "A thickness-control system: a sheet of paper passes between rollers; a radioactive source is below the sheet and a detector above it, connected to a control unit that adjusts the rollers.",
        "panels": [
          {
            "type": "scene",
            "w": 300,
            "h": 120,
            "items": [
              {
                "line": [
                  10,
                  60,
                  290,
                  60
                ],
                "accent": true
              },
              {
                "text": "paper sheet →",
                "at": [
                  200,
                  54
                ],
                "small": true
              },
              {
                "circle": [
                  40,
                  45,
                  14
                ]
              },
              {
                "circle": [
                  40,
                  75,
                  14
                ]
              },
              {
                "text": "rollers",
                "at": [
                  40,
                  110
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    140,
                    80
                  ],
                  [
                    170,
                    80
                  ],
                  [
                    170,
                    100
                  ],
                  [
                    140,
                    100
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "source",
                "at": [
                  155,
                  115
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    140,
                    20
                  ],
                  [
                    170,
                    20
                  ],
                  [
                    170,
                    40
                  ],
                  [
                    140,
                    40
                  ]
                ],
                "closed": true
              },
              {
                "text": "detector",
                "at": [
                  155,
                  14
                ],
                "anchor": "middle",
                "small": true
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "radiation-uses.p-st-tracer",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "**Extended:** a hospital uses technetium-99m as a tracer to find blockages in a patient's kidneys. It emits γ-radiation and has a half-life of 6 hours.",
      "parts": [
        {
          "kind": "written",
          "id": "radiation-uses.p-st-tracer-1",
          "question": "Explain why a γ-emitter is used.",
          "modelAnswer": "γ passes out of the body to be detected outside.\nIt is only weakly ionising, so it does less damage to cells.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "radiation-uses.p-st-tracer-2",
          "question": "Explain why a half-life of 6 hours is suitable.",
          "modelAnswer": "Long enough for the scan to be carried out.\nShort enough that the activity quickly falls, so the patient's dose is small.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "radiation-uses.p-st-tracer-3",
          "question": "Calculate the fraction of the technetium left after 24 hours.",
          "modelAnswer": "24 h = 4 half-lives: 1/16.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "Fraction left",
                "value": 0.0625
              }
            ]
          }
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "radiation-uses.p-steel",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a factory monitors the thickness of aluminium foil 0.1 mm thick. Which source is best?",
      "options": [
        {
          "text": "A β-emitter with a long half-life",
          "correct": true,
          "feedback": "Yes. Thin foil partly absorbs β."
        },
        {
          "text": "A β-emitter with a half-life of 10 minutes",
          "feedback": "The count rate would fall over time."
        },
        {
          "text": "A γ-emitter with a short half-life",
          "feedback": "γ passes straight through; a short half-life would change the count rate."
        },
        {
          "text": "An α-emitter with a long half-life",
          "feedback": "α would be stopped completely."
        }
      ],
      "extended": true
    },
    {
      "id": "radiation-uses.p-long-short",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why must a thickness-gauge source have a long half-life?",
      "options": [
        {
          "text": "So it emits gamma",
          "feedback": "Half-life doesn't change the radiation."
        },
        {
          "text": "So any change in count rate is due to the thickness, not to the source decaying",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "So it is safer",
          "feedback": "The reason is a steady count rate."
        },
        {
          "text": "So it is more penetrating",
          "feedback": "Half-life doesn't change penetration."
        }
      ],
      "extended": true
    },
    {
      "id": "radiation-uses.p-radiotherapy",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** in radiotherapy, γ beams are aimed at a tumour from several directions. Why?",
      "options": [
        {
          "text": "Because one beam can't reach the tumour",
          "feedback": "One could, but would damage more healthy tissue."
        },
        {
          "text": "To make the γ-rays more ionising",
          "feedback": "It spreads the dose to healthy tissue."
        },
        {
          "text": "To heat the tumour",
          "feedback": "It's about dose to healthy tissue."
        },
        {
          "text": "The tumour gets a large dose while each part of the healthy tissue gets a smaller dose",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "extended": true
    },
    {
      "id": "radiation-uses.p-short-choice",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** explain why an isotope used inside the body for diagnosis should emit γ-radiation and have a short half-life.",
      "modelAnswer": "γ passes out of the body to be detected and is weakly ionising, so it does little damage.\nA short half-life means the activity falls quickly, keeping the patient's total dose low.",
      "form": "short",
      "extended": true
    },
    {
      "id": "radiation-uses.p-desc-applications",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** explain how the type of radiation and the half-life determine the choice of isotope for (a) a smoke alarm and (b) controlling the thickness of paper.",
      "modelAnswer": "(a) An α-emitter: α ionises air strongly to give a current that smoke interrupts, and can't escape the alarm.\n(a) Long half-life, so the activity stays steady for the life of the alarm.\n(b) A β-emitter: β is partly absorbed by paper, so the count rate changes with thickness (α would be stopped, γ barely affected).\n(b) Long half-life, so changes in count rate are due to thickness, not decay.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "radiation-uses.p-d-gamma-thick",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** the system shown is changed to monitor thick steel plates instead of paper. What must change?",
      "options": [
        {
          "text": "Nothing",
          "feedback": "β can't pass through thick steel."
        },
        {
          "text": "The source must emit γ-radiation",
          "correct": true,
          "feedback": "Yes. Only γ penetrates thick steel."
        },
        {
          "text": "The detector must be removed",
          "feedback": "The detector is needed."
        },
        {
          "text": "The source must emit α",
          "feedback": "α can't pass through steel."
        }
      ],
      "figure": {
        "alt": "A thickness-control system: a sheet of paper passes between rollers; a radioactive source is below the sheet and a detector above it, connected to a control unit that adjusts the rollers.",
        "panels": [
          {
            "type": "scene",
            "w": 300,
            "h": 120,
            "items": [
              {
                "line": [
                  10,
                  60,
                  290,
                  60
                ],
                "accent": true
              },
              {
                "text": "paper sheet →",
                "at": [
                  200,
                  54
                ],
                "small": true
              },
              {
                "circle": [
                  40,
                  45,
                  14
                ]
              },
              {
                "circle": [
                  40,
                  75,
                  14
                ]
              },
              {
                "text": "rollers",
                "at": [
                  40,
                  110
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    140,
                    80
                  ],
                  [
                    170,
                    80
                  ],
                  [
                    170,
                    100
                  ],
                  [
                    140,
                    100
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "source",
                "at": [
                  155,
                  115
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    140,
                    20
                  ],
                  [
                    170,
                    20
                  ],
                  [
                    170,
                    40
                  ],
                  [
                    140,
                    40
                  ]
                ],
                "closed": true
              },
              {
                "text": "detector",
                "at": [
                  155,
                  14
                ],
                "anchor": "middle",
                "small": true
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "radiation-uses.p-st-sterilise",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** cobalt-60 emits γ-radiation and has a half-life of 5.3 years. It is used to sterilise sealed packs of syringes.",
      "parts": [
        {
          "kind": "written",
          "id": "radiation-uses.p-st-sterilise-1",
          "question": "Explain why γ-radiation is suitable.",
          "modelAnswer": "γ penetrates the sealed packaging and kills bacteria inside.\nIt doesn't make the syringes radioactive.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "radiation-uses.p-st-sterilise-2",
          "question": "Explain why a half-life of 5.3 years is suitable.",
          "modelAnswer": "The source keeps a fairly steady activity for years, so it needn't be replaced often.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "radiation-uses.p-st-sterilise-3",
          "question": "Calculate the fraction of the cobalt-60 left after 21.2 years.",
          "modelAnswer": "21.2 ÷ 5.3 = 4 half-lives.\nFraction left = 1/16.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Fraction left",
                "value": 0.0625
              }
            ],
            "method": [
              {
                "text": "21.2 ÷ 5.3 = 4 half-lives",
                "sub": "21.2/5.3",
                "value": 4.0
              }
            ]
          }
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
