import type { Topic } from "../../schema";

export const emSpectrum: Topic = {
  id: "em-spectrum",
  title: "The electromagnetic spectrum",
  summary: "Your phone, a TV remote, sunlight, a hospital X-ray and a cancer treatment all use the same kind of wave. The seven regions in order, their uses, and the harm too much exposure can do.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["A TV remote control, a mobile phone, the Sun and a hospital X-ray machine all send out electromagnetic waves."],
      question: {
        kind: "mcq",
        id: "em-spectrum.same",
        question: "In a vacuum, which of these waves travels fastest?",
        options: [
          { text: "They all travel at the same speed", correct: true, feedback: "Yes. All electromagnetic waves travel at the same speed in a vacuum: the speed of light." },
          { text: "X-rays, because they have the most energy", feedback: "Energy doesn't change their speed in a vacuum." },
          { text: "Radio waves, because they are longest", feedback: "Wavelength doesn't change their speed in a vacuum." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Electromagnetic (EM) waves** are transverse waves that can travel through a vacuum. Visible light is just one small part of a whole family, the **electromagnetic spectrum**.",
        "In order of **increasing frequency** (and **decreasing wavelength**):\n**radio waves → microwaves → infrared → visible light → ultraviolet → X-rays → gamma rays**.",
        "All EM waves travel at the **same high speed in a vacuum**. **Extended:** this speed is **3.0 × 10⁸ m/s**, and it is approximately the same in air.",
      ],
    },
    {
      type: "visual",
      visual: "em-spectrum",
      caption: "Move along the spectrum to see each region's uses and dangers.",
    },
    {
      type: "chat",
      messages: [
        "**Uses** you need to know:\n- **Radio waves**: radio and television transmissions, astronomy (radio telescopes), radio frequency identification (RFID: contactless cards, library and shop tags)\n- **Microwaves**: satellite television, mobile phones, microwave ovens\n- **Infrared**: electric grills, short-range communication such as TV remote controls, intruder alarms, thermal imaging, optical fibres\n- **Visible light**: vision, photography, illumination",
        "- **Ultraviolet**: security marking (invisible ink that glows under UV), detecting fake bank notes, sterilising water\n- **X-rays**: medical scanning (bones), security scanners at airports\n- **Gamma rays**: sterilising food and medical equipment, detecting cancer and treating it (radiotherapy).",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Harmful effects** of too much exposure:\n- **Microwaves**: internal heating of body cells\n- **Infrared**: skin burns\n- **Ultraviolet**: damage to surface cells and the eyes, leading to skin cancer and eye conditions (such as cataracts)\n- **X-rays and gamma rays**: mutation or damage to cells in the body (they can cause cancer).",
        "In general, the higher the frequency, the more dangerous the radiation. This is why radiographers stand behind a screen when taking X-rays.",
      ],
    },
    {
      type: "trap",
      messages: ["A student lists the EM spectrum in order of increasing wavelength: \"radio, microwave, infrared, visible, ultraviolet, X-rays, gamma\"."],
      question: {
        kind: "mcq",
        id: "em-spectrum.trap-order",
        question: "Is that correct?",
        options: [
          { text: "No: that's increasing frequency; increasing wavelength starts with gamma rays", correct: true, feedback: "Yes. Gamma rays have the shortest wavelength; radio waves the longest." },
          { text: "Yes", feedback: "Radio waves have the longest wavelength, so they come last in increasing wavelength." },
          { text: "No: visible light should be first", feedback: "Visible is in the middle either way." },
          { text: "No: X-rays have a longer wavelength than ultraviolet", feedback: "X-rays have a shorter wavelength than UV." },
        ],
      },
    },
    {
      type: "worked",
      problem: "**Extended:** a microwave oven uses microwaves of frequency 2.45 GHz. Calculate their wavelength. (Speed of EM waves = 3.0 × 10⁸ m/s)",
      steps: ["2.45 GHz = 2.45 × 10⁹ Hz.", "λ = v ÷ f = 3.0 × 10⁸ ÷ 2.45 × 10⁹."],
      answer: "λ = 0.12 m (12 cm)",
    },
    {
      type: "explain-it",
      id: "em-spectrum.teach",
      prompt: "Teach it: name the three EM regions with the highest frequencies, give one use of each, and describe the danger of too much exposure to each.",
      modelAnswer:
        "Ultraviolet, X-rays and gamma rays. Ultraviolet is used to detect fake bank notes and sterilise water; too much damages surface cells and eyes, leading to skin cancer and eye conditions. X-rays are used in medical scanning and airport security scanners; gamma rays are used to sterilise food and medical equipment and to treat cancer. Too much X-ray or gamma radiation can cause mutation or damage to cells in the body.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "em-spectrum.exam-between",
          question: "Which region of the EM spectrum lies between microwaves and visible light?",
          options: [
            { text: "Infrared", correct: true, feedback: "Yes." },
            { text: "Ultraviolet", feedback: "UV is on the other side of visible light." },
            { text: "Radio waves", feedback: "Radio waves have longer wavelengths than microwaves." },
            { text: "X-rays", feedback: "X-rays are beyond ultraviolet." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "em-spectrum.exam-uses",
          question: "State one use of (a) infrared and (b) gamma rays. [2]",
          modelAnswer: "(a) TV remote controls (or thermal imaging, electric grills, intruder alarms, optical fibres).\n(b) Sterilising food or medical equipment (or detecting / treating cancer).",
        },
        {
          format: "structured",
          kind: "written",
          id: "em-spectrum.exam-speed",
          question: "**Extended:** state the speed of electromagnetic waves in a vacuum. [1]",
          modelAnswer: "3.0 × 10⁸ m/s.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Electromagnetic spectrum", meaning: "The family of transverse waves that travel at the same speed in a vacuum: radio, microwave, infrared, visible, ultraviolet, X-rays, gamma." }],
      points: [
        "Increasing frequency, decreasing wavelength: radio → micro → IR → visible → UV → X → gamma.",
        "Same speed in a vacuum. Extended: 3.0 × 10⁸ m/s (about the same in air).",
        "Uses: radio (broadcasts, astronomy, RFID), micro (satellite TV, phones, ovens), IR (grills, remotes, alarms, thermal imaging, fibres), visible (vision, photography), UV (security marks, fake notes, sterilising water), X (medical and security scanning), gamma (sterilising, cancer).",
        "Harm: micro: internal heating; IR: skin burns; UV: skin cancer and eye damage; X and gamma: cell mutation and damage.",
      ],
      mistakes: ["Learn the order in both directions.", "Don't say higher-frequency EM waves are faster."],
      examTips: ["Match each use to the property that makes it work (e.g. X-rays pass through soft tissue but not bone)."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "em-spectrum.p-order-low",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which region of the electromagnetic spectrum has the lowest frequency?",
      "options": [
        {
          "text": "Radio waves",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "X-rays",
          "feedback": "X-rays have a very high frequency."
        },
        {
          "text": "Gamma rays",
          "feedback": "Gamma rays have the highest frequency."
        },
        {
          "text": "Visible light",
          "feedback": "Visible light is in the middle."
        }
      ]
    },
    {
      "id": "em-spectrum.p-speed",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How do the speeds of X-rays and radio waves in a vacuum compare?",
      "options": [
        {
          "text": "They are the same",
          "correct": true,
          "feedback": "Yes. All EM waves travel at the same speed in a vacuum."
        },
        {
          "text": "X-rays are faster",
          "feedback": "All EM waves have the same speed in a vacuum."
        },
        {
          "text": "Radio waves are faster",
          "feedback": "They're equal in a vacuum."
        },
        {
          "text": "X-rays can't travel in a vacuum",
          "feedback": "All EM waves can."
        }
      ]
    },
    {
      "id": "em-spectrum.p-between",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which region lies between visible light and X-rays?",
      "options": [
        {
          "text": "Infrared",
          "feedback": "Infrared is on the other side of visible light."
        },
        {
          "text": "Ultraviolet",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Gamma rays",
          "feedback": "Gamma rays are beyond X-rays."
        },
        {
          "text": "Microwaves",
          "feedback": "Microwaves are below infrared."
        }
      ]
    },
    {
      "id": "em-spectrum.p-remote",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which type of radiation does a TV remote control use?",
      "options": [
        {
          "text": "X-rays",
          "feedback": "X-rays are for scanning."
        },
        {
          "text": "Ultraviolet",
          "feedback": "UV is used for security marking."
        },
        {
          "text": "Infrared",
          "correct": true,
          "feedback": "Yes. Short-range communication."
        },
        {
          "text": "Gamma rays",
          "feedback": "Gamma rays are dangerous; they're used for sterilising."
        }
      ]
    },
    {
      "id": "em-spectrum.p-oven",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which type of radiation heats food in a microwave oven?",
      "options": [
        {
          "text": "Radio waves",
          "feedback": "The oven uses microwaves."
        },
        {
          "text": "Ultraviolet",
          "feedback": "UV isn't used in ovens."
        },
        {
          "text": "Gamma rays",
          "feedback": "Gamma rays are used to sterilise food, not cook it."
        },
        {
          "text": "Microwaves",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "em-spectrum.p-bones",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which radiation is used to take images of broken bones?",
      "options": [
        {
          "text": "Microwaves",
          "feedback": "Microwaves are for phones and cooking."
        },
        {
          "text": "Infrared",
          "feedback": "Infrared is used for thermal imaging."
        },
        {
          "text": "X-rays",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Radio waves",
          "feedback": "Radio waves are for broadcasting."
        }
      ]
    },
    {
      "id": "em-spectrum.p-notes",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which radiation is used to detect fake bank notes?",
      "options": [
        {
          "text": "Radio waves",
          "feedback": "Radio waves are for broadcasting."
        },
        {
          "text": "X-rays",
          "feedback": "X-rays are for scanning bodies and luggage."
        },
        {
          "text": "Gamma rays",
          "feedback": "Gamma rays are used for sterilising."
        },
        {
          "text": "Ultraviolet",
          "correct": true,
          "feedback": "Yes. Real notes have marks that glow under UV."
        }
      ]
    },
    {
      "id": "em-spectrum.p-uv-harm",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What harm can too much ultraviolet radiation do?",
      "options": [
        {
          "text": "Damage to skin and eyes, which can lead to skin cancer",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Internal heating of body cells",
          "feedback": "That's microwaves."
        },
        {
          "text": "Nothing at all",
          "feedback": "UV damages skin and eyes."
        },
        {
          "text": "Broken bones",
          "feedback": "Radiation doesn't break bones."
        }
      ]
    },
    {
      "id": "em-spectrum.p-ir-harm",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the main danger of too much infrared radiation?",
      "options": [
        {
          "text": "Cancer of internal organs",
          "feedback": "That's X-rays and gamma rays."
        },
        {
          "text": "Deafness",
          "feedback": "That's very loud sound."
        },
        {
          "text": "Skin burns",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Internal heating of cells",
          "feedback": "That's microwaves."
        }
      ]
    },
    {
      "id": "em-spectrum.p-transverse",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Electromagnetic waves are…",
      "options": [
        {
          "text": "only visible light",
          "feedback": "Visible light is one part of the EM spectrum."
        },
        {
          "text": "transverse waves that can travel through a vacuum",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "longitudinal waves that need a medium",
          "feedback": "That describes sound."
        },
        {
          "text": "transverse waves that need a medium",
          "feedback": "EM waves can travel through a vacuum."
        }
      ]
    },
    {
      "id": "em-spectrum.p-def-em",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State one property that all electromagnetic waves have in common.",
      "modelAnswer": "They all travel at the same speed in a vacuum (or: they are all transverse / can all travel through a vacuum).",
      "form": "definition"
    },
    {
      "id": "em-spectrum.p-def-gamma-use",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "State one use of gamma rays.",
      "modelAnswer": "Sterilising food or medical equipment (or detecting / treating cancer).",
      "form": "definition"
    },
    {
      "id": "em-spectrum.p-short-two-uses",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State one use of radio waves and one use of microwaves.",
      "modelAnswer": "Radio waves: radio or television broadcasts (or astronomy, RFID).\nMicrowaves: mobile phones (or satellite television, microwave ovens).",
      "form": "short"
    },
    {
      "id": "em-spectrum.p-short-xray-harm",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain why a radiographer stands behind a screen when taking X-ray images.",
      "modelAnswer": "X-rays can cause mutation or damage to cells (and cancer).\nThe radiographer takes many X-rays a day, so must reduce their own exposure.",
      "form": "short"
    },
    {
      "id": "em-spectrum.p-calc-radio",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A radio wave has a frequency of 1.0 × 10⁶ Hz. Radio waves travel at 3.0 × 10⁸ m/s. Calculate the wavelength.",
      "modelAnswer": "λ = v ÷ f = 3.0 × 10⁸ ÷ 1.0 × 10⁶.\nλ = 300 m.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Wavelength",
            "value": 300.0,
            "unit": "m"
          }
        ],
        "method": [
          {
            "text": "Uses λ = v ÷ f: 3.0 × 10⁸ ÷ 1.0 × 10⁶",
            "eq": "wave",
            "sub": "3e8/1e6"
          }
        ]
      }
    },
    {
      "id": "em-spectrum.p-calc-micro-f",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Microwaves of wavelength 0.030 m travel at 3.0 × 10⁸ m/s. Calculate their frequency.",
      "modelAnswer": "f = v ÷ λ = 3.0 × 10⁸ ÷ 0.030.\nf = 1.0 × 10¹⁰ Hz.",
      "form": "calculation",
      "calc": {
        "answers": [
          {
            "label": "Frequency",
            "value": 10000000000.0,
            "unit": "Hz"
          }
        ],
        "method": [
          {
            "text": "Uses f = v ÷ λ: 3.0 × 10⁸ ÷ 0.030",
            "eq": "wave",
            "sub": "3e8/0.03"
          }
        ]
      }
    },
    {
      "id": "em-spectrum.p-desc-uses",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe one use each of infrared, visible light and ultraviolet radiation.",
      "modelAnswer": "Infrared: TV remote controls (or electric grills, thermal imaging, intruder alarms).\nVisible light: seeing (vision) or photography (illumination).\nUltraviolet: detecting fake bank notes (or security marking, sterilising water).",
      "form": "descriptive"
    },
    {
      "id": "em-spectrum.p-desc-dangers",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the harmful effects of excessive exposure to microwaves, infrared and ultraviolet radiation.",
      "modelAnswer": "Microwaves: internal heating of body cells.\nInfrared: skin burns.\nUltraviolet: damage to surface cells and eyes, leading to skin cancer and eye conditions.",
      "form": "descriptive"
    },
    {
      "id": "em-spectrum.p-x-remote",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A student wants to test which materials stop the infrared from a TV remote. What is the best method?",
      "options": [
        {
          "text": "Shine the remote at a thermometer",
          "feedback": "The signal is too weak to measure that way."
        },
        {
          "text": "Use a different remote for each material",
          "feedback": "Keep the remote the same."
        },
        {
          "text": "Hold each material between the remote and the TV at the same distance and see if the TV still responds",
          "correct": true,
          "feedback": "Yes. Change only the material."
        },
        {
          "text": "Measure the mass of each material",
          "feedback": "Mass doesn't test whether it blocks infrared."
        }
      ],
      "form": "practical"
    },
    {
      "id": "em-spectrum.p-d-ab",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows the EM spectrum. What are regions A, B and C?",
      "options": [
        {
          "text": "A microwaves, B gamma rays, C ultraviolet",
          "feedback": "B is between visible and X-rays: ultraviolet."
        },
        {
          "text": "A ultraviolet, B microwaves, C gamma rays",
          "feedback": "A is between radio and infrared: microwaves."
        },
        {
          "text": "A microwaves, B ultraviolet, C gamma rays",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A infrared, B ultraviolet, C radio",
          "feedback": "Infrared is already shown; C is beyond X-rays: gamma."
        }
      ],
      "figure": {
        "alt": "The electromagnetic spectrum drawn as seven boxes in order of increasing frequency. The boxes read: radio waves, A, infrared, visible, B, X-rays, C.",
        "panels": [
          {
            "type": "scene",
            "w": 300,
            "h": 70,
            "items": [
              {
                "poly": [
                  [
                    10.0,
                    15
                  ],
                  [
                    50.0,
                    15
                  ],
                  [
                    50.0,
                    50
                  ],
                  [
                    10.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "radio",
                "at": [
                  30.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    50.0,
                    15
                  ],
                  [
                    90.0,
                    15
                  ],
                  [
                    90.0,
                    50
                  ],
                  [
                    50.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "A",
                "at": [
                  70.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    90.0,
                    15
                  ],
                  [
                    130.0,
                    15
                  ],
                  [
                    130.0,
                    50
                  ],
                  [
                    90.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "infrared",
                "at": [
                  110.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    130.0,
                    15
                  ],
                  [
                    170.0,
                    15
                  ],
                  [
                    170.0,
                    50
                  ],
                  [
                    130.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "visible",
                "at": [
                  150.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    170.0,
                    15
                  ],
                  [
                    210.0,
                    15
                  ],
                  [
                    210.0,
                    50
                  ],
                  [
                    170.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "B",
                "at": [
                  190.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    210.0,
                    15
                  ],
                  [
                    250.0,
                    15
                  ],
                  [
                    250.0,
                    50
                  ],
                  [
                    210.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "X-rays",
                "at": [
                  230.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    250.0,
                    15
                  ],
                  [
                    290.0,
                    15
                  ],
                  [
                    290.0,
                    50
                  ],
                  [
                    250.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "C",
                "at": [
                  270.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "increasing frequency →",
                "at": [
                  290,
                  66
                ],
                "anchor": "end",
                "small": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "em-spectrum.p-st-hospital",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A hospital uses several types of electromagnetic radiation.",
      "parts": [
        {
          "kind": "written",
          "id": "em-spectrum.p-st-hospital-1",
          "question": "Name the radiation used to see a broken bone.",
          "modelAnswer": "X-rays.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "em-spectrum.p-st-hospital-2",
          "question": "Name the radiation used to sterilise surgical instruments.",
          "modelAnswer": "Gamma rays.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "em-spectrum.p-st-hospital-3",
          "question": "State one harmful effect of these two radiations on the body.",
          "modelAnswer": "Mutation or damage to cells (can cause cancer).",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "em-spectrum.p-st-hospital-4",
          "question": "Which radiation has the highest frequency?",
          "options": [
            {
              "text": "Ultraviolet",
              "feedback": "UV is lower than X-rays."
            },
            {
              "text": "Gamma rays",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "X-rays",
              "feedback": "Gamma rays are higher."
            },
            {
              "text": "Infrared",
              "feedback": "Infrared is much lower."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "em-spectrum.p-st-kitchen",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A kitchen has a microwave oven, an electric grill and a lamp.",
      "parts": [
        {
          "kind": "written",
          "id": "em-spectrum.p-st-kitchen-1",
          "question": "Name the EM radiation used by the electric grill to cook food.",
          "modelAnswer": "Infrared.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "em-spectrum.p-st-kitchen-2",
          "question": "State the harmful effect of microwaves on the body.",
          "modelAnswer": "Internal heating of body cells.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "em-spectrum.p-st-kitchen-3",
          "question": "Name the region of the spectrum that lies between microwaves and visible light.",
          "modelAnswer": "Infrared.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "em-spectrum.p-st-kitchen-4",
          "question": "How does the speed of light from the lamp compare with the speed of the microwaves in a vacuum?",
          "options": [
            {
              "text": "Microwaves are faster",
              "feedback": "They are equal."
            },
            {
              "text": "Microwaves don't travel in a vacuum",
              "feedback": "All EM waves do."
            },
            {
              "text": "They are the same",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Light is faster",
              "feedback": "All EM waves have the same speed in a vacuum."
            }
          ]
        }
      ],
      "form": "structured"
    },
    {
      "id": "em-spectrum.p-order-wl",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which list is in order of increasing wavelength?",
      "options": [
        {
          "text": "Radio waves, infrared, ultraviolet, gamma rays",
          "feedback": "That's increasing frequency."
        },
        {
          "text": "Ultraviolet, gamma rays, infrared, radio waves",
          "feedback": "Gamma rays have the shortest wavelength."
        },
        {
          "text": "Infrared, radio waves, ultraviolet, gamma rays",
          "feedback": "Radio waves have the longest wavelength."
        },
        {
          "text": "Gamma rays, ultraviolet, infrared, radio waves",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "em-spectrum.p-c-value",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what is the speed of electromagnetic waves in a vacuum?",
      "options": [
        {
          "text": "1500 m/s",
          "feedback": "That's sound in water."
        },
        {
          "text": "3.0 × 10⁸ m/s",
          "correct": true,
          "feedback": "Yes. About the same in air."
        },
        {
          "text": "3.0 × 10⁶ m/s",
          "feedback": "Check the power of ten: 10⁸."
        },
        {
          "text": "340 m/s",
          "feedback": "That's sound in air."
        }
      ],
      "extended": true
    },
    {
      "id": "em-spectrum.p-air",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** how does the speed of light in air compare with its speed in a vacuum?",
      "options": [
        {
          "text": "Light can't travel in air",
          "feedback": "It can."
        },
        {
          "text": "It is much faster",
          "feedback": "Nothing is faster than light in a vacuum."
        },
        {
          "text": "It is approximately the same",
          "correct": true,
          "feedback": "Yes. Very slightly less."
        },
        {
          "text": "It is half as fast",
          "feedback": "It's almost the same."
        }
      ],
      "extended": true
    },
    {
      "id": "em-spectrum.p-rfid",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which radiation is used by RFID tags, such as contactless travel cards?",
      "options": [
        {
          "text": "Gamma rays",
          "feedback": "Gamma rays are dangerous; not used for cards."
        },
        {
          "text": "X-rays",
          "feedback": "X-rays are for scanning."
        },
        {
          "text": "Ultraviolet",
          "feedback": "UV is for security marks."
        },
        {
          "text": "Radio waves",
          "correct": true,
          "feedback": "Yes. Radio frequency identification."
        }
      ]
    },
    {
      "id": "em-spectrum.p-thermal",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Fire-fighters use cameras to find people in smoke-filled rooms. Which radiation do the cameras detect?",
      "options": [
        {
          "text": "X-rays",
          "feedback": "X-rays aren't emitted by people."
        },
        {
          "text": "Ultraviolet",
          "feedback": "UV isn't used for thermal imaging."
        },
        {
          "text": "Infrared",
          "correct": true,
          "feedback": "Yes. Thermal imaging: warm bodies emit more infrared."
        },
        {
          "text": "Microwaves",
          "feedback": "Thermal imaging uses infrared."
        }
      ]
    },
    {
      "id": "em-spectrum.p-water",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which radiation is used to sterilise drinking water?",
      "options": [
        {
          "text": "Ultraviolet",
          "correct": true,
          "feedback": "Yes. It kills bacteria."
        },
        {
          "text": "Radio waves",
          "feedback": "Radio waves don't kill bacteria."
        },
        {
          "text": "Visible light",
          "feedback": "UV is used."
        },
        {
          "text": "Infrared",
          "feedback": "Infrared heats; UV sterilises water."
        }
      ]
    },
    {
      "id": "em-spectrum.p-cancer",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which radiation is used both to detect and to treat cancer?",
      "options": [
        {
          "text": "Radio waves",
          "feedback": "Radio waves aren't used to kill cancer cells."
        },
        {
          "text": "Infrared",
          "feedback": "Infrared is used for thermal imaging."
        },
        {
          "text": "Microwaves",
          "feedback": "Microwaves heat food."
        },
        {
          "text": "Gamma rays",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "em-spectrum.p-danger-order",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which radiations can cause mutation of cells in the body?",
      "options": [
        {
          "text": "Infrared and visible light",
          "feedback": "Infrared causes burns."
        },
        {
          "text": "Radio waves and microwaves",
          "feedback": "Their main effect is heating (microwaves)."
        },
        {
          "text": "Microwaves and infrared",
          "feedback": "These cause heating and burns."
        },
        {
          "text": "X-rays and gamma rays",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "em-spectrum.p-def-order",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "Name the region of the EM spectrum with the shortest wavelength.",
      "modelAnswer": "Gamma rays.",
      "form": "definition"
    },
    {
      "id": "em-spectrum.p-short-uv-sun",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain why people should use sun cream and sunglasses on bright sunny days.",
      "modelAnswer": "Sunlight contains ultraviolet radiation.\nToo much UV damages skin and eyes, leading to skin cancer and eye conditions.",
      "form": "short"
    },
    {
      "id": "em-spectrum.p-calc-micro-wl",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a mobile phone signal has a frequency of 1.8 GHz. Calculate its wavelength.",
      "modelAnswer": "λ = v ÷ f = 3.0 × 10⁸ ÷ 1.8 × 10⁹.\nλ = 0.17 m.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Wavelength",
            "value": 0.166667,
            "unit": "m"
          }
        ],
        "method": [
          {
            "text": "Uses λ = v ÷ f with f = 1.8 × 10⁹ Hz",
            "eq": "wave",
            "sub": [
              "3e8/1.8e9",
              "300000000/1800000000"
            ]
          }
        ]
      }
    },
    {
      "id": "em-spectrum.p-calc-uv-f",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** ultraviolet radiation has a wavelength of 3.0 × 10⁻⁷ m. Calculate its frequency.",
      "modelAnswer": "f = v ÷ λ = 3.0 × 10⁸ ÷ 3.0 × 10⁻⁷.\nf = 1.0 × 10¹⁵ Hz.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Frequency",
            "value": 1000000000000000.0,
            "unit": "Hz"
          }
        ],
        "method": [
          {
            "text": "Uses f = v ÷ λ: 3.0 × 10⁸ ÷ 3.0 × 10⁻⁷",
            "eq": "wave",
            "sub": "3e8/3e-7"
          }
        ]
      }
    },
    {
      "id": "em-spectrum.p-desc-high",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe one use and one harmful effect of X-rays, and one use of gamma rays.",
      "modelAnswer": "Use of X-rays: medical scanning (or airport security scanners).\nHarmful effect: mutation or damage to cells in the body.\nUse of gamma rays: sterilising food or medical equipment (or detecting / treating cancer).",
      "form": "descriptive"
    },
    {
      "id": "em-spectrum.p-prac-wl",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A student shines a TV remote at the TV through sheets of paper, adding one sheet at a time. Describe how the results show how well paper absorbs infrared.",
      "modelAnswer": "Count the number of sheets at which the TV stops responding (keeping the distance and remote the same).\nThe fewer sheets needed to stop the signal, the better the material absorbs (blocks) infrared.",
      "form": "practical"
    },
    {
      "id": "em-spectrum.p-d-p",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The diagram shows part of the EM spectrum. Which region is P, and what is one use of it?",
      "options": [
        {
          "text": "Gamma rays: sterilising food",
          "feedback": "Gamma rays are at the high-frequency end."
        },
        {
          "text": "Ultraviolet: detecting fake bank notes",
          "feedback": "UV is beyond visible light."
        },
        {
          "text": "Infrared: TV remote controls",
          "feedback": "Infrared is the third box."
        },
        {
          "text": "Microwaves: satellite television",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "figure": {
        "alt": "Seven boxes for the electromagnetic spectrum in order of increasing frequency. The first box reads radio, the fourth reads visible, and the second box is labelled P.",
        "panels": [
          {
            "type": "scene",
            "w": 300,
            "h": 70,
            "items": [
              {
                "poly": [
                  [
                    10.0,
                    15
                  ],
                  [
                    50.0,
                    15
                  ],
                  [
                    50.0,
                    50
                  ],
                  [
                    10.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "radio",
                "at": [
                  30.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    50.0,
                    15
                  ],
                  [
                    90.0,
                    15
                  ],
                  [
                    90.0,
                    50
                  ],
                  [
                    50.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "P",
                "at": [
                  70.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    90.0,
                    15
                  ],
                  [
                    130.0,
                    15
                  ],
                  [
                    130.0,
                    50
                  ],
                  [
                    90.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "",
                "at": [
                  110.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    130.0,
                    15
                  ],
                  [
                    170.0,
                    15
                  ],
                  [
                    170.0,
                    50
                  ],
                  [
                    130.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "visible",
                "at": [
                  150.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    170.0,
                    15
                  ],
                  [
                    210.0,
                    15
                  ],
                  [
                    210.0,
                    50
                  ],
                  [
                    170.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "",
                "at": [
                  190.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    210.0,
                    15
                  ],
                  [
                    250.0,
                    15
                  ],
                  [
                    250.0,
                    50
                  ],
                  [
                    210.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "",
                "at": [
                  230.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    250.0,
                    15
                  ],
                  [
                    290.0,
                    15
                  ],
                  [
                    290.0,
                    50
                  ],
                  [
                    250.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "",
                "at": [
                  270.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "increasing frequency →",
                "at": [
                  290,
                  66
                ],
                "anchor": "end",
                "small": true
              }
            ]
          }
        ]
      },
      "form": "diagram"
    },
    {
      "id": "em-spectrum.p-st-phone",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "**Extended:** a mobile phone sends signals at a frequency of 900 MHz. The speed of electromagnetic waves is 3.0 × 10⁸ m/s.",
      "parts": [
        {
          "kind": "written",
          "id": "em-spectrum.p-st-phone-1",
          "question": "Name the region of the EM spectrum used.",
          "modelAnswer": "Microwaves.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "em-spectrum.p-st-phone-2",
          "question": "Calculate the wavelength of the signal.",
          "modelAnswer": "λ = v ÷ f = 3.0 × 10⁸ ÷ 9.0 × 10⁸.\nλ = 0.33 m.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Wavelength",
                "value": 0.333333,
                "unit": "m"
              }
            ],
            "method": [
              {
                "text": "Uses λ = v ÷ f with f = 9.0 × 10⁸ Hz",
                "eq": "wave",
                "sub": [
                  "3e8/9e8",
                  "3e8/900e6",
                  "300000000/900000000"
                ]
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "em-spectrum.p-st-phone-3",
          "question": "Give one reason why this region is used for mobile phones.",
          "modelAnswer": "It can pass through some walls (or only needs a short aerial).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "em-spectrum.p-st-phone-4",
          "question": "State one possible harmful effect of excessive exposure to microwaves.",
          "modelAnswer": "Internal heating of body cells.",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "em-spectrum.p-st-ir-uv",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Infrared and ultraviolet are on either side of visible light in the EM spectrum.",
      "parts": [
        {
          "kind": "written",
          "id": "em-spectrum.p-st-ir-uv-1",
          "question": "State which of the two has the higher frequency.",
          "modelAnswer": "Ultraviolet.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "em-spectrum.p-st-ir-uv-2",
          "question": "Give one use of infrared in the home.",
          "modelAnswer": "TV remote control (or electric grill).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "em-spectrum.p-st-ir-uv-3",
          "question": "Give one use of ultraviolet.",
          "modelAnswer": "Security marking (or detecting fake bank notes, sterilising water).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "em-spectrum.p-st-ir-uv-4",
          "question": "State one danger of each.",
          "modelAnswer": "Infrared: skin burns.\nUltraviolet: skin cancer (damage to surface cells) or eye damage.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "em-spectrum.p-f-ratio",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** radiation A has a wavelength 1000 times that of radiation B. Both are EM waves. How do their frequencies compare?",
      "options": [
        {
          "text": "A's frequency is 1000 times smaller",
          "correct": true,
          "feedback": "Yes. Same speed, so f is inversely proportional to λ."
        },
        {
          "text": "A's frequency is 1000 times larger",
          "feedback": "Longer wavelength means lower frequency."
        },
        {
          "text": "A travels 1000 times slower",
          "feedback": "All EM waves have the same speed."
        },
        {
          "text": "They have the same frequency",
          "feedback": "Different wavelengths, same speed: different frequencies."
        }
      ],
      "extended": true
    },
    {
      "id": "em-spectrum.p-identify",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** an EM wave has a wavelength of 5 × 10⁻⁷ m. Which region is it in?",
      "options": [
        {
          "text": "Microwaves",
          "feedback": "Microwaves are millimetres to centimetres."
        },
        {
          "text": "X-rays",
          "feedback": "X-rays are around 10⁻¹⁰ m."
        },
        {
          "text": "Radio waves",
          "feedback": "Radio waves are metres or longer."
        },
        {
          "text": "Visible light",
          "correct": true,
          "feedback": "Yes. About 400–700 nm."
        }
      ],
      "extended": true
    },
    {
      "id": "em-spectrum.p-xray-why",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why are X-rays useful for imaging bones?",
      "options": [
        {
          "text": "They make bones glow",
          "feedback": "They form a shadow image."
        },
        {
          "text": "They pass through bone but not skin",
          "feedback": "The opposite."
        },
        {
          "text": "They pass through soft tissue but are absorbed more by bone",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They are reflected by bone",
          "feedback": "They are absorbed by bone."
        }
      ]
    },
    {
      "id": "em-spectrum.p-security",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Airport security scanners use X-rays to check luggage. Which property makes this possible?",
      "options": [
        {
          "text": "X-rays pass through some materials but are absorbed by dense ones such as metal",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "X-rays reflect off clothes",
          "feedback": "They pass through most materials."
        },
        {
          "text": "X-rays are visible",
          "feedback": "They're invisible; detectors form the image."
        },
        {
          "text": "X-rays heat metals",
          "feedback": "The point is different absorption."
        }
      ]
    },
    {
      "id": "em-spectrum.p-gamma-food",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Food is sterilised with gamma rays. Why doesn't this make the food radioactive or hot?",
      "options": [
        {
          "text": "Gamma rays kill bacteria by damaging their cells, but don't heat the food much or make it radioactive",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Gamma rays cool the food",
          "feedback": "They don't cool it."
        },
        {
          "text": "The food absorbs no gamma rays",
          "feedback": "Some are absorbed and kill bacteria."
        },
        {
          "text": "Gamma rays only touch the packaging",
          "feedback": "They pass through the food."
        }
      ]
    },
    {
      "id": "em-spectrum.p-astro",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why do astronomers use radio telescopes as well as optical telescopes?",
      "options": [
        {
          "text": "Radio waves travel faster than light",
          "feedback": "Same speed in a vacuum."
        },
        {
          "text": "Light can't travel through space",
          "feedback": "It can."
        },
        {
          "text": "Radio waves have the highest frequency",
          "feedback": "They have the lowest."
        },
        {
          "text": "Many objects in space emit radio waves, and radio waves pass through clouds and dust",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "em-spectrum.p-most-dangerous",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why are gamma rays more dangerous than radio waves?",
      "options": [
        {
          "text": "They have longer wavelengths",
          "feedback": "They have far shorter wavelengths."
        },
        {
          "text": "They are longitudinal",
          "feedback": "All EM waves are transverse."
        },
        {
          "text": "They travel faster",
          "feedback": "All EM waves travel at the same speed."
        },
        {
          "text": "They have much higher frequency (and energy), so they can damage and mutate cells",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "em-spectrum.p-def-uv-use",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "State one use of ultraviolet radiation in security.",
      "modelAnswer": "Security marking (marks visible only under UV), or detecting fake bank notes.",
      "form": "definition"
    },
    {
      "id": "em-spectrum.p-def-speed",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** state the speed of electromagnetic waves in a vacuum.",
      "modelAnswer": "3.0 × 10⁸ m/s.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "em-spectrum.p-short-order",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Explain why the order of the EM spectrum by increasing frequency is the reverse of the order by increasing wavelength.",
      "modelAnswer": "All EM waves travel at the same speed in a vacuum, and v = fλ.\nSo a higher frequency must mean a shorter wavelength.",
      "form": "short"
    },
    {
      "id": "em-spectrum.p-calc-gamma",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** gamma rays from a source have a frequency of 3.0 × 10²⁰ Hz. Calculate their wavelength.",
      "modelAnswer": "λ = v ÷ f = 3.0 × 10⁸ ÷ 3.0 × 10²⁰.\nλ = 1.0 × 10⁻¹² m.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Wavelength",
            "value": 1e-12,
            "unit": "m"
          }
        ],
        "method": [
          {
            "text": "Uses λ = v ÷ f: 3.0 × 10⁸ ÷ 3.0 × 10²⁰",
            "eq": "wave",
            "sub": "3e8/3e20"
          }
        ]
      }
    },
    {
      "id": "em-spectrum.p-desc-safe",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe how the danger of EM radiation to people changes across the spectrum, from microwaves to gamma rays.",
      "modelAnswer": "Microwaves cause internal heating of body cells; infrared causes skin burns.\nUltraviolet damages surface cells and eyes, leading to skin cancer and eye conditions.\nX-rays and gamma rays (highest frequencies) can cause mutation or damage to cells deep in the body.",
      "form": "descriptive"
    },
    {
      "id": "em-spectrum.p-x-uv-detect",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A student wants to show that a 'blacklight' lamp gives out ultraviolet. Which observation would show it?",
      "options": [
        {
          "text": "The lamp feels warm",
          "feedback": "That's infrared."
        },
        {
          "text": "A thermometer reading falls",
          "feedback": "It wouldn't show UV."
        },
        {
          "text": "A security mark on a bank note glows when lit by the lamp",
          "correct": true,
          "feedback": "Yes. UV makes these marks fluoresce."
        },
        {
          "text": "A radio crackles near it",
          "feedback": "That's radio interference."
        }
      ],
      "form": "practical"
    },
    {
      "id": "em-spectrum.p-d-wl-p",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** the diagram shows part of the EM spectrum. Radiation P has a frequency of 1.0 × 10¹⁰ Hz. What is its wavelength?",
      "options": [
        {
          "text": "3.0 × 10¹⁸ m",
          "feedback": "That's v × f."
        },
        {
          "text": "30 m",
          "feedback": "That's a radio wavelength; check the powers of ten."
        },
        {
          "text": "3 × 10⁻⁷ m",
          "feedback": "That's ultraviolet."
        },
        {
          "text": "0.03 m",
          "correct": true,
          "feedback": "Yes. λ = 3.0 × 10⁸ ÷ 1.0 × 10¹⁰: microwaves."
        }
      ],
      "figure": {
        "alt": "Seven boxes for the electromagnetic spectrum in order of increasing frequency. The first box reads radio, the fourth reads visible, and the second box is labelled P.",
        "panels": [
          {
            "type": "scene",
            "w": 300,
            "h": 70,
            "items": [
              {
                "poly": [
                  [
                    10.0,
                    15
                  ],
                  [
                    50.0,
                    15
                  ],
                  [
                    50.0,
                    50
                  ],
                  [
                    10.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "radio",
                "at": [
                  30.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    50.0,
                    15
                  ],
                  [
                    90.0,
                    15
                  ],
                  [
                    90.0,
                    50
                  ],
                  [
                    50.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "P",
                "at": [
                  70.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    90.0,
                    15
                  ],
                  [
                    130.0,
                    15
                  ],
                  [
                    130.0,
                    50
                  ],
                  [
                    90.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "",
                "at": [
                  110.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    130.0,
                    15
                  ],
                  [
                    170.0,
                    15
                  ],
                  [
                    170.0,
                    50
                  ],
                  [
                    130.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "visible",
                "at": [
                  150.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    170.0,
                    15
                  ],
                  [
                    210.0,
                    15
                  ],
                  [
                    210.0,
                    50
                  ],
                  [
                    170.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "",
                "at": [
                  190.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    210.0,
                    15
                  ],
                  [
                    250.0,
                    15
                  ],
                  [
                    250.0,
                    50
                  ],
                  [
                    210.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "",
                "at": [
                  230.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "poly": [
                  [
                    250.0,
                    15
                  ],
                  [
                    290.0,
                    15
                  ],
                  [
                    290.0,
                    50
                  ],
                  [
                    250.0,
                    50
                  ]
                ],
                "closed": true
              },
              {
                "text": "",
                "at": [
                  270.0,
                  37
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "increasing frequency →",
                "at": [
                  290,
                  66
                ],
                "anchor": "end",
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
      "id": "em-spectrum.p-st-spectrum-calc",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "**Extended:** an X-ray machine produces X-rays of wavelength 1.0 × 10⁻¹⁰ m.",
      "parts": [
        {
          "kind": "written",
          "id": "em-spectrum.p-st-spectrum-calc-1",
          "question": "Calculate the frequency of the X-rays.",
          "modelAnswer": "f = v ÷ λ = 3.0 × 10⁸ ÷ 1.0 × 10⁻¹⁰.\nf = 3.0 × 10¹⁸ Hz.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Frequency",
                "value": 3e+18,
                "unit": "Hz"
              }
            ],
            "method": [
              {
                "text": "Uses f = v ÷ λ: 3.0 × 10⁸ ÷ 1.0 × 10⁻¹⁰",
                "eq": "wave",
                "sub": "3e8/1e-10"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "em-spectrum.p-st-spectrum-calc-2",
          "question": "Explain why X-rays produce an image of bones.",
          "modelAnswer": "X-rays pass through soft tissue (flesh).\nBut they are absorbed by bone, so bones show as shadows on the detector.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "em-spectrum.p-st-spectrum-calc-3",
          "question": "State the danger of X-rays and one way the radiographer is protected.",
          "modelAnswer": "They can cause mutation or damage to cells (cancer).\nThe radiographer stands behind a (lead) screen or leaves the room.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "em-spectrum.p-st-sunbed",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Sunbeds use ultraviolet lamps to tan the skin.",
      "parts": [
        {
          "kind": "written",
          "id": "em-spectrum.p-st-sunbed-1",
          "question": "State where ultraviolet lies in the spectrum compared with visible light, in terms of frequency.",
          "modelAnswer": "It has a higher frequency than visible light.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "em-spectrum.p-st-sunbed-2",
          "question": "Describe two harmful effects of using a sunbed too often.",
          "modelAnswer": "Damage to surface cells of the skin, which can lead to skin cancer.\nDamage to the eyes (eye conditions such as cataracts).",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "em-spectrum.p-st-sunbed-3",
          "question": "Suggest why users must wear goggles.",
          "modelAnswer": "To protect the eyes from ultraviolet damage.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "em-spectrum.p-st-sunbed-4",
          "question": "Give one useful application of ultraviolet radiation.",
          "modelAnswer": "Sterilising water (or security marking, detecting fake bank notes).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
