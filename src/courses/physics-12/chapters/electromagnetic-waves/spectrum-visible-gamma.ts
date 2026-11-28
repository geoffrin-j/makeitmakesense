import type { Topic } from "../../schema";
import { ar } from "../shared";

export const spectrumVisibleGamma: Topic = {
  id: "spectrum-visible-gamma",
  title: "The electromagnetic spectrum: visible light to gamma rays",
  summary: "You can't get a suntan through a closed window. Short wavelengths bring big effects, useful and harmful.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["You sit all afternoon beside a closed glass window in bright sunshine. Your arm gets warm, but it never tans or burns."],
      question: {
        kind: "mcq",
        id: "spectrum-visible-gamma.window",
        question: "Why not?",
        options: [
          {
            text: "Ordinary glass absorbs ultraviolet, the part of sunlight that causes tanning",
            correct: true,
            feedback: "Yes. Visible light and some infrared pass through, so you see and feel warm, but the ultraviolet that triggers tanning is absorbed by the glass.",
          },
          { text: "Glass blocks most visible light", feedback: "The room is bright, so visible light gets through fine. Tanning is caused by ultraviolet." },
          { text: "Sunlight through a window is too weak to tan", feedback: "It's bright enough to warm you. What's missing is one particular band: ultraviolet." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Visible light** is the narrow band our eyes detect: about $4 \\times 10^{14}$ Hz to $7 \\times 10^{14}$ Hz, or wavelengths of about 700 nm (red) down to 400 nm (violet). Light coming from or reflected by things around us is how we learn about the world.",
        "Other animals see different ranges: snakes can detect infrared, and the 'visible' range of many insects reaches well into the ultraviolet.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "spectrum-visible-gamma.violet",
        question: "Which has the higher frequency: red light (700 nm) or violet light (400 nm)?",
        options: [
          { text: "Violet", correct: true, feedback: "Yes. Shorter wavelength, higher frequency: $\\nu = c/\\lambda$, about $7.5 \\times 10^{14}$ Hz for violet against $4.3 \\times 10^{14}$ Hz for red." },
          { text: "Red", feedback: "Red has the longer wavelength, so the lower frequency. $\\nu\\lambda = c$ is fixed." },
          { text: "They're the same; only the colour differs", feedback: "Colour is set by frequency. Different wavelengths at the same speed must have different frequencies." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Ultraviolet** runs from about 400 nm down to about 1 nm. Special lamps and very hot bodies make it; the Sun is a major source. Most of the Sun's UV is absorbed by the **ozone layer**, about 40–50 km up, which is why its thinning by chlorofluorocarbons (CFCs such as freon) is a worldwide concern.",
        "Large doses harm us. Smaller exposure makes skin produce more melanin, which tans it. Glass absorbs UV, so welders wear glass goggles or masks with glass windows against the intense UV of welding arcs.",
        "UV is useful too: its short wavelength can be focused into very narrow beams for LASIK eye surgery, and UV lamps kill germs in water purifiers.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "spectrum-visible-gamma.welder",
        question: "A welder's mask has a window of special dark glass. Besides cutting the glare, what is the glass mainly protecting the eyes from?",
        options: [
          { text: "Ultraviolet from the welding arc", correct: true, feedback: "Yes. The arc is so hot that it gives out intense UV, and glass absorbs UV." },
          { text: "X-rays from the hot metal", feedback: "A welding arc is very hot, but it doesn't make X-rays; those need fast electrons hitting a target in a tube. The danger is ultraviolet." },
          { text: "Microwaves from the welding machine", feedback: "The hazard to the eyes is the arc's intense ultraviolet, which glass absorbs." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**X-rays** come next, from about 10 nm down to about $10^{-13}$ m. A common way to make them is to fire high-energy electrons at a metal target in an X-ray tube. They are used to see inside the body and to treat some cancers, but they damage living tissue, so needless exposure is avoided.",
        "**Gamma rays** have the shortest wavelengths, about $10^{-10}$ m to below $10^{-14}$ m. They come from nuclear reactions and radioactive nuclei, and are used in hospitals to destroy cancer cells. X-rays and gamma rays are detected with photographic film, Geiger tubes and ionisation chambers.",
      ],
    },
    {
      type: "trap",
      messages: ["Look at those ranges again: X-rays reach down to about $10^{-13}$ m, while gamma rays start at about $10^{-10}$ m. A ray of wavelength $10^{-11}$ m is detected."],
      question: {
        kind: "mcq",
        id: "spectrum-visible-gamma.overlap",
        question: "Is it an X-ray or a gamma ray?",
        options: [
          {
            text: "You can't tell from the wavelength alone: it depends on where it came from",
            correct: true,
            feedback: "Yes. The two ranges overlap. Rays from electrons (an X-ray tube) are called X-rays; rays from nuclei (radioactive decay) are called gamma rays.",
          },
          { text: "A gamma ray: anything shorter than an X-ray's typical wavelength is gamma", feedback: "The ranges overlap, so a single wavelength doesn't decide it. The source does." },
          { text: "An X-ray: gamma rays are always shorter than $10^{-12}$ m", feedback: "Gamma rays can be as long as about $10^{-10}$ m. The names come from the source, and the ranges overlap." },
        ],
      },
    },
    {
      type: "name-it",
      term: "How the high-frequency end is made",
      statement:
        "**Visible:** electrons in atoms dropping from higher to lower energy levels. **Ultraviolet:** inner-shell electrons in atoms dropping to lower levels. **X-rays:** X-ray tubes or inner-shell electrons. **Gamma rays:** radioactive decay of nuclei. The higher the frequency, the more penetrating and damaging the radiation tends to be.",
    },
    {
      type: "worked",
      problem: "Green light has a wavelength of 500 nm. Find its frequency.",
      steps: [
        "Convert the wavelength: $500\\ \\text{nm} = 5.00 \\times 10^{-7}$ m.",
        "$\\nu = \\frac{c}{\\lambda} = \\frac{3.0 \\times 10^8}{5.00 \\times 10^{-7}}$ $= 6.0 \\times 10^{14}$ Hz.",
      ],
      answer: "$\\nu = 6.0 \\times 10^{14}$ Hz, in the middle of the visible range.",
    },
    {
      type: "explain-it",
      id: "spectrum-visible-gamma.explain-ozone",
      prompt: "Why is the thinning of the ozone layer a matter of international concern?",
      modelAnswer:
        "The ozone layer, about 40–50 km up in the atmosphere, absorbs most of the ultraviolet radiation from the Sun. Ultraviolet in large amounts is harmful to people. If chlorofluorocarbons (such as freon) thin the ozone layer, more UV reaches the ground, harming people all over the world, so it needs international action.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "spectrum-visible-gamma.exam-purifier",
          question: "Which part of the electromagnetic spectrum is used to kill germs in water purifiers?",
          modelAnswer: "Ultraviolet rays.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "spectrum-visible-gamma.exam-ar-glass",
          question:
            "**Assertion (A):** A person sitting behind a closed glass window does not get sunburnt.\n**Reason (R):** Ordinary glass absorbs ultraviolet radiation.",
          options: ar(0, [
            "Correct. Sunburn is caused by ultraviolet, and the glass absorbs it.",
            "R is exactly why there's no sunburn, so it explains A.",
            "R is true: that's why welders' goggles are made of glass.",
            "Both are true.",
          ]),
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "spectrum-visible-gamma.exam-ar-overlap",
          question:
            "**Assertion (A):** An X-ray and a gamma ray can have the same wavelength.\n**Reason (R):** X-rays are given out by radioactive nuclei.",
          options: ar(2, [
            "R is false: gamma rays come from nuclei; X-rays come from electrons (X-ray tubes, inner-shell electrons).",
            "R is false, so this can't be the answer.",
            "Correct. A is true because the ranges overlap; R is false because it's gamma rays that come from nuclei.",
            "A is true: their wavelength ranges overlap.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "spectrum-visible-gamma.exam-order",
          question:
            "Arrange these in order of increasing frequency: microwaves, gamma rays, visible light, radio waves, ultraviolet. State one use each of the two with the highest frequencies.",
          modelAnswer:
            "Radio waves, microwaves, visible light, ultraviolet, gamma rays.\nUltraviolet: killing germs in water purifiers (or LASIK eye surgery).\nGamma rays: destroying cancer cells.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "spectrum-visible-gamma.exam-detect",
          question: "Which pairing of radiation and detector is **wrong**?",
          options: [
            { text: "Infrared: Geiger tube", correct: true, feedback: "Right, that's the wrong pair. Infrared is detected with thermopiles or bolometers; Geiger tubes detect X-rays and gamma rays." },
            { text: "Visible light: photocell", feedback: "That's a correct pairing: photocells respond to visible light (and ultraviolet)." },
            { text: "Gamma rays: ionisation chamber", feedback: "That's a correct pairing: gamma rays ionise the gas in the chamber." },
            { text: "Radio waves: aerial", feedback: "That's a correct pairing: the wave drives charges in the receiving aerial." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "Visible (700–400 nm, $4$–$7 \\times 10^{14}$ Hz): electrons in atoms changing energy levels; detected by the eye, photocells, film.",
        "Ultraviolet (400 nm–1 nm): special lamps, very hot bodies, the Sun; absorbed by ozone (40–50 km) and by glass; tanning; LASIK, germ-killing lamps in water purifiers; detected by photocells, film.",
        "X-rays (about 10 nm–$10^{-13}$ m): electrons hitting a metal target in an X-ray tube; medical diagnosis, cancer treatment; damage tissue.",
        "Gamma rays (about $10^{-10}$ m to below $10^{-14}$ m): nuclear reactions, radioactive nuclei; destroying cancer cells.",
        "X-rays and gamma rays are detected by photographic film, Geiger tubes and ionisation chambers.",
        "X-ray and gamma ranges overlap; the name depends on the source (electrons or nuclei).",
      ],
      mistakes: [
        "Don't say violet light has a lower frequency than red.",
        "Don't name X-rays and gamma rays by wavelength alone; name them by their source.",
      ],
      examTips: [
        "Convert nm to m ($1\\ \\text{nm} = 10^{-9}$ m) before using $\\nu = c/\\lambda$.",
        "For 'one use' questions, give a specific one: LASIK, water purifiers, X-ray imaging, killing cancer cells.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "spectrum-visible-gamma.p-shortest",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these has the shortest wavelength?",
      "options": [
        {
          "text": "Ultraviolet rays",
          "feedback": "UV is shorter than visible light but much longer than gamma rays."
        },
        {
          "text": "Infrared waves",
          "feedback": "Infrared is longer than visible light."
        },
        {
          "text": "Visible light",
          "feedback": "Visible light (400–700 nm) is far longer than gamma rays."
        },
        {
          "text": "Gamma rays",
          "correct": true,
          "feedback": "They have the highest frequency and shortest wavelength of all."
        }
      ]
    },
    {
      "id": "spectrum-visible-gamma.p-ar-welder",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Welders wear masks with glass windows while welding.\n**Reason (R):** Ordinary glass absorbs ultraviolet radiation.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. The arc gives out intense UV, and the glass absorbs it."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is the reason the glass window protects the eyes."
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
    {
      "id": "spectrum-visible-gamma.p-medicine",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give one medical use each of X-rays and gamma rays.",
      "modelAnswer": "X-rays are used to take images for diagnosis, for example of broken bones (and to treat some cancers).\nGamma rays are used to destroy cancer cells."
    },
    {
      "id": "spectrum-visible-gamma.p-visible-ends",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State the approximate wavelength range of visible light. Name the radiation just beyond each end of this range and give one use of each.",
      "modelAnswer": "Visible light ranges from about 400 nm (violet) to 700 nm (red).\nBeyond the red end (longer wavelength) is infrared, used in TV remote controls or physiotherapy lamps.\nBeyond the violet end (shorter wavelength) is ultraviolet, used in germ-killing lamps in water purifiers or LASIK eye surgery."
    },
    {
      "id": "spectrum-visible-gamma.p-case-hospital",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A hospital uses several kinds of electromagnetic radiation: an X-ray machine to look at broken bones, a source of gamma rays to treat a tumour, and ultraviolet lamps to sterilise water. Staff working with X-rays and gamma rays wear badges with photographic film to check their exposure. The figure shows the electromagnetic spectrum in order of frequency.",
      "parts": [
        {
          "kind": "mcq",
          "id": "spectrum-visible-gamma.p-case-hospital-1",
          "question": "The X-rays are produced by",
          "options": [
            {
              "text": "radioactive nuclei",
              "feedback": "That's the source of gamma rays."
            },
            {
              "text": "an aerial",
              "feedback": "Aerials produce radio waves."
            },
            {
              "text": "fast electrons striking a metal target",
              "correct": true,
              "feedback": "That's how an X-ray tube works."
            },
            {
              "text": "hot bodies",
              "feedback": "Hot bodies give out infrared (and visible light if very hot)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spectrum-visible-gamma.p-case-hospital-2",
          "question": "Gamma rays are used on the tumour because they",
          "options": [
            {
              "text": "destroy living cells",
              "correct": true,
              "feedback": "High-energy gamma rays kill cancer cells."
            },
            {
              "text": "are absorbed by water molecules",
              "feedback": "That describes microwaves and infrared."
            },
            {
              "text": "heat the tumour gently",
              "feedback": "That would describe infrared."
            },
            {
              "text": "show its shape on film",
              "feedback": "Gamma rays are used here to destroy the cells."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spectrum-visible-gamma.p-case-hospital-3",
          "question": "The UV lamps sterilise water because ultraviolet",
          "options": [
            {
              "text": "heats the water to boiling",
              "feedback": "UV lamps don't boil the water."
            },
            {
              "text": "dissolves dirt",
              "feedback": "UV does not dissolve anything; it kills microorganisms."
            },
            {
              "text": "kills germs",
              "correct": true,
              "feedback": "UV lamps kill germs in water purifiers."
            },
            {
              "text": "is absorbed by glass",
              "feedback": "That's true, but it isn't why UV sterilises water."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spectrum-visible-gamma.p-case-hospital-4",
          "question": "Photographic film can detect",
          "options": [
            {
              "text": "only X-rays",
              "feedback": "Gamma rays also darken film."
            },
            {
              "text": "both X-rays and gamma rays",
              "correct": true,
              "feedback": "Film is darkened by both."
            },
            {
              "text": "only gamma rays",
              "feedback": "X-rays also darken film."
            },
            {
              "text": "neither",
              "feedback": "Both darken photographic film."
            }
          ]
        }
      ],
      "figure": {
        "alt": "The electromagnetic spectrum as seven boxes in order of increasing frequency: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma.",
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
                "text": "micro",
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
                "text": "IR",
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
                "text": "light",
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
                "text": "UV",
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
                "text": "X-ray",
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
                "text": "γ",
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
      }
    },
    {
      "id": "spectrum-visible-gamma.p-full-four",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "For visible light, ultraviolet rays, X-rays and gamma rays, state how each is produced and give one use of each.",
      "modelAnswer": "Visible light is given out when electrons in atoms move from a higher to a lower energy level; it lets us see the world around us.\nUltraviolet comes from special lamps, very hot bodies and the Sun; it is used in germ-killing lamps in water purifiers and in LASIK eye surgery.\nX-rays are produced when high-energy electrons strike a metal target in an X-ray tube; they are used to take medical images and to treat some cancers.\nGamma rays are emitted by radioactive nuclei and in nuclear reactions; they are used to destroy cancer cells.\nIn order of increasing frequency: visible, ultraviolet, X-rays, gamma rays."
    },
    {
      "id": "spectrum-visible-gamma.p-ozone",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Most of the ultraviolet radiation from the Sun is absorbed by",
      "options": [
        {
          "text": "the ozone layer in the upper atmosphere",
          "correct": true,
          "feedback": "About 40–50 km up."
        },
        {
          "text": "clouds",
          "feedback": "Clouds do not remove most of the UV; the ozone layer does."
        },
        {
          "text": "water vapour near the ground",
          "feedback": "Water vapour absorbs infrared, not most UV."
        },
        {
          "text": "carbon dioxide",
          "feedback": "Carbon dioxide traps infrared (greenhouse effect)."
        }
      ]
    },
    {
      "id": "spectrum-visible-gamma.p-ar-gamma-long",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Gamma rays are emitted by radioactive nuclei.\n**Reason (R):** Gamma rays have the longest wavelengths in the electromagnetic spectrum.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: gamma rays have the shortest wavelengths."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but gamma rays are at the short-wavelength, high-frequency end."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "spectrum-visible-gamma.p-ozone-role",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is the role of the ozone layer, and why is its depletion a cause for concern?",
      "modelAnswer": "The ozone layer, about 40–50 km up, absorbs most of the Sun's ultraviolet radiation.\nChlorofluorocarbons (such as freon) deplete it, letting more harmful UV reach the ground, which affects people everywhere."
    },
    {
      "id": "spectrum-visible-gamma.p-uv-pd",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "How is ultraviolet radiation produced and detected? Give one useful application and one harmful effect of UV.",
      "modelAnswer": "Ultraviolet is produced by special lamps and very hot bodies; the Sun is a major source.\nIt is detected by photocells and photographic film.\nIt is used in germ-killing lamps in water purifiers (or LASIK eye surgery); in large doses it harms people, for example causing sunburn and eye damage."
    },
    {
      "id": "spectrum-visible-gamma.p-case-purifier",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A household water purifier has a UV lamp that shines on the water as it flows past. The lamp is enclosed in a quartz sleeve, because ordinary glass would absorb most of its ultraviolet. The manufacturer warns never to look at the lit lamp.",
      "parts": [
        {
          "kind": "mcq",
          "id": "spectrum-visible-gamma.p-case-purifier-1",
          "question": "The UV lamp is there to",
          "options": [
            {
              "text": "make the water glow",
              "feedback": "Its purpose is to kill germs."
            },
            {
              "text": "heat the water",
              "feedback": "The lamp's job isn't heating."
            },
            {
              "text": "kill germs in the water",
              "correct": true,
              "feedback": "UV kills microorganisms."
            },
            {
              "text": "remove dissolved salts",
              "feedback": "UV doesn't remove salts."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spectrum-visible-gamma.p-case-purifier-2",
          "question": "Ordinary glass would not be suitable for the sleeve because glass",
          "options": [
            {
              "text": "absorbs ultraviolet",
              "correct": true,
              "feedback": "That's why you can't tan through a window."
            },
            {
              "text": "reflects all UV",
              "feedback": "Glass absorbs UV."
            },
            {
              "text": "melts under UV",
              "feedback": "The issue is absorption."
            },
            {
              "text": "is transparent to ultraviolet",
              "feedback": "It's the opposite: glass absorbs UV."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spectrum-visible-gamma.p-case-purifier-3",
          "question": "Looking at the lamp is dangerous because UV in large amounts",
          "options": [
            {
              "text": "is radioactive",
              "feedback": "UV comes from atoms, not nuclei, and is not radioactivity."
            },
            {
              "text": "is too bright to see",
              "feedback": "The danger is the invisible UV itself."
            },
            {
              "text": "is a sound wave",
              "feedback": "UV is electromagnetic."
            },
            {
              "text": "harms the eyes",
              "correct": true,
              "feedback": "That's also why welders protect their eyes."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spectrum-visible-gamma.p-case-purifier-4",
          "question": "The wavelength of UV is roughly in the range",
          "options": [
            {
              "text": "1 mm to 0.1 m",
              "feedback": "That's microwaves."
            },
            {
              "text": "400 nm to 1 nm",
              "correct": true,
              "feedback": "Just shorter than violet light."
            },
            {
              "text": "below $10^{-12}$ m",
              "feedback": "That's gamma rays."
            },
            {
              "text": "700 nm to 1 mm",
              "feedback": "That's infrared."
            }
          ]
        }
      ]
    },
    {
      "id": "spectrum-visible-gamma.p-full-uv",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Write a note on ultraviolet radiation: its wavelength range, its sources, why most of the Sun's UV doesn't reach us, its effects on people, and two uses.",
      "modelAnswer": "Ultraviolet covers wavelengths from about 400 nm down to about 1 nm, just shorter than violet light.\nIt is produced by special lamps and very hot bodies; the Sun is an important source.\nMost of the Sun's UV is absorbed by the ozone layer about 40–50 km up, which CFCs can deplete.\nLarge amounts are harmful; smaller exposure makes the skin produce more melanin (tanning); glass absorbs UV, so welders protect their eyes with glass.\nUses: germ-killing lamps in water purifiers, and narrow focused UV beams in LASIK eye surgery."
    },
    {
      "id": "spectrum-visible-gamma.p-decreasing",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which order is one of decreasing frequency?",
      "options": [
        {
          "text": "Ultraviolet, X-rays, infrared, microwaves",
          "feedback": "X-rays have a higher frequency than ultraviolet."
        },
        {
          "text": "Microwaves, infrared, ultraviolet, X-rays",
          "feedback": "That's increasing frequency."
        },
        {
          "text": "X-rays, infrared, ultraviolet, microwaves",
          "feedback": "Ultraviolet has a higher frequency than infrared."
        },
        {
          "text": "X-rays, ultraviolet, infrared, microwaves",
          "correct": true,
          "feedback": "Frequency falls as wavelength grows across the spectrum."
        }
      ]
    },
    {
      "id": "spectrum-visible-gamma.p-ar-glass-uv",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** One does not get sunburnt sitting behind a closed glass window.\n**Reason (R):** Ordinary glass is transparent to ultraviolet radiation.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: glass absorbs UV, which is why A is true."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false: ordinary glass absorbs ultraviolet."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "spectrum-visible-gamma.p-names",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "X-rays and gamma rays can have the same wavelength. Why are they given different names?",
      "modelAnswer": "Their wavelength ranges overlap, so wavelength alone can't tell them apart.\nThey are named by their source: X-rays come from electrons (X-ray tubes, inner-shell electrons) and gamma rays from nuclei (radioactive decay, nuclear reactions)."
    },
    {
      "id": "spectrum-visible-gamma.p-xray-ratio",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "An X-ray has a wavelength of 0.10 nm and green light a wavelength of 500 nm. Find the frequency of each and the ratio of the X-ray frequency to the light's frequency.",
      "modelAnswer": "For the X-ray, $\\nu = c/\\lambda = 3.0 \\times 10^8/1.0 \\times 10^{-10} = 3.0 \\times 10^{18}$ Hz.\nFor the green light, $\\nu = 3.0 \\times 10^8/5.0 \\times 10^{-7} = 6.0 \\times 10^{14}$ Hz.\nThe ratio is $3.0 \\times 10^{18}/6.0 \\times 10^{14} = 5.0 \\times 10^3$, so the X-ray's frequency is 5000 times higher."
    },
    {
      "id": "spectrum-visible-gamma.p-case-xray-tube",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "In an X-ray tube, electrons are accelerated through a high voltage and strike a metal target, giving out X-rays with wavelengths around 0.01–1 nm. A hospital also stores a radioactive source that gives out gamma rays of wavelength about 0.001 nm. Both are detected with Geiger tubes and ionisation chambers.",
      "parts": [
        {
          "kind": "mcq",
          "id": "spectrum-visible-gamma.p-case-xray-tube-1",
          "question": "The X-rays are produced by",
          "options": [
            {
              "text": "an aerial in the tube",
              "feedback": "Aerials give radio waves."
            },
            {
              "text": "the target being heated",
              "feedback": "Heating gives infrared."
            },
            {
              "text": "fast electrons being stopped by the target",
              "correct": true,
              "feedback": "Rapidly decelerated electrons (and inner-shell electrons) give out X-rays."
            },
            {
              "text": "nuclei of the target decaying",
              "feedback": "That would give gamma rays."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spectrum-visible-gamma.p-case-xray-tube-2",
          "question": "The frequency of a 0.01 nm X-ray is",
          "options": [
            {
              "text": "$3 \\times 10^{17}$ Hz",
              "feedback": "0.01 nm is $10^{-11}$ m, not $10^{-9}$ m."
            },
            {
              "text": "$3 \\times 10^{-3}$ Hz",
              "feedback": "Divide $c$ by the wavelength."
            },
            {
              "text": "$3 \\times 10^{19}$ Hz",
              "correct": true,
              "feedback": "$3 \\times 10^8/10^{-11}$."
            },
            {
              "text": "$3 \\times 10^{10}$ Hz",
              "feedback": "That's a microwave frequency."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spectrum-visible-gamma.p-case-xray-tube-3",
          "question": "A ray of wavelength 0.01 nm from the radioactive source would be called",
          "options": [
            {
              "text": "an X-ray, because of its wavelength",
              "feedback": "The ranges overlap; the source decides the name."
            },
            {
              "text": "an X-ray, because Geiger tubes detect it",
              "feedback": "Geiger tubes detect both."
            },
            {
              "text": "ultraviolet",
              "feedback": "UV is far longer."
            },
            {
              "text": "a gamma ray, because it comes from a nucleus",
              "correct": true,
              "feedback": "The name depends on the source."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "spectrum-visible-gamma.p-case-xray-tube-4",
          "question": "Care is needed with both radiations because they",
          "options": [
            {
              "text": "heat the body strongly",
              "feedback": "The danger is tissue damage, not heating."
            },
            {
              "text": "damage living tissue",
              "correct": true,
              "feedback": "So exposure is kept as low as possible."
            },
            {
              "text": "are absorbed by glass",
              "feedback": "That's a property of UV."
            },
            {
              "text": "travel slower than light",
              "feedback": "Both travel at $c$."
            }
          ]
        }
      ]
    },
    {
      "id": "spectrum-visible-gamma.p-full-table",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "For visible light, ultraviolet, X-rays and gamma rays, state the approximate wavelength range, how each is produced and how each is detected.",
      "modelAnswer": "Visible light: about 700–400 nm; electrons in atoms moving from a higher to a lower energy level; detected by the eye, photocells and photographic film.\nUltraviolet: about 400 nm to 1 nm; inner-shell electrons in atoms moving to lower levels (special lamps, very hot bodies, the Sun); detected by photocells and photographic film.\nX-rays: about 1 nm to $10^{-3}$ nm; X-ray tubes (fast electrons striking a target) or inner-shell electrons; detected by photographic film, Geiger tubes and ionisation chambers.\nGamma rays: below about $10^{-3}$ nm; radioactive decay of nuclei; detected in the same ways as X-rays.\nThe ranges, especially of X-rays and gamma rays, overlap; the name depends on the source."
    },
  ],
  // practice-bank:end
};
