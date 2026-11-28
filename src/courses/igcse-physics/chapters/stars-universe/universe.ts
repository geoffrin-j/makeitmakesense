import type { Topic } from "../../schema";

export const universe: Topic = {
  id: "universe",
  title: "The expanding Universe",
  summary: "Almost every galaxy is rushing away from us, and the further away it is, the faster it goes. Galaxies, redshift, the Big Bang, and (Extended) the CMBR, the Hubble constant and the age of the Universe.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["Dark lines in the spectrum of a distant galaxy's light appear at longer wavelengths than the same lines measured in a laboratory on Earth."],
      question: {
        kind: "mcq",
        id: "universe.shift",
        question: "What does this tell us about the galaxy?",
        options: [
          { text: "It is moving away from us", correct: true, feedback: "Yes. Light from receding sources is redshifted." },
          { text: "It is moving towards us", feedback: "That would shift the lines to shorter wavelengths." },
          { text: "It is made of different elements", feedback: "The pattern of lines is the same; it's shifted." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The **Milky Way** is just one of **many billions of galaxies** making up the **Universe**. The diameter of the Milky Way is about **100 000 light-years**.",
      ],
    },
    {
      type: "name-it",
      term: "Redshift",
      statement: "An increase in the observed wavelength of electromagnetic radiation emitted from stars and galaxies that are moving away (receding) from us. The light is shifted towards the red end of the spectrum.",
    },
    {
      type: "visual",
      visual: "redshift",
      caption: "Move the galaxy further away and watch the dark lines in its spectrum.",
    },
    {
      type: "chat",
      messages: [
        "The light from **distant galaxies** appears **redshifted** compared with light emitted on Earth. And the **further away** a galaxy is, the **bigger** its redshift, so the faster it is moving away.",
        "This is evidence that the **Universe is expanding**, and it supports the **Big Bang Theory**: the Universe began from a single point, very hot and dense, and has been expanding ever since.",
      ],
    },
    {
      type: "chat",
      messages: [
        "**Extended: cosmic microwave background radiation (CMBR).** Microwave radiation of a specific frequency is observed at all points in space around us. It was produced shortly after the Universe formed, as very high-energy radiation; as the Universe expanded, this radiation was stretched into the **microwave** region of the spectrum. It is more evidence for the Big Bang.",
        "**Extended: measuring speed and distance.** The **speed** v at which a galaxy moves away can be found from the **change in wavelength** of its starlight (its redshift). The **distance** d of a far galaxy can be found using the **brightness of a supernova** in that galaxy (supernovae of a certain type all have the same true brightness, so a dimmer one is further away).",
      ],
    },
    {
      type: "name-it",
      intro: "**Extended:** speed and distance are proportional.",
      term: "The Hubble constant",
      statement: "Extended: the Hubble constant H₀ is the ratio of the speed at which a galaxy is moving away from the Earth to its distance from the Earth: H₀ = v ÷ d. The current estimate is 2.2 × 10⁻¹⁸ per second. d ÷ v = 1 ÷ H₀ is an estimate for the age of the Universe: evidence that all the matter in the Universe was once at a single point.",
      formula: "H_0 = \\frac{v}{d}",
    },
    {
      type: "worked",
      problem: "**Extended:** a galaxy is 4.0 × 10²⁴ m away. Use H₀ = 2.2 × 10⁻¹⁸ /s to find how fast it is moving away.",
      steps: ["v = H₀ × d = 2.2 × 10⁻¹⁸ × 4.0 × 10²⁴."],
      answer: "v = 8.8 × 10⁶ m/s",
    },
    {
      type: "worked",
      problem: "**Extended:** estimate the age of the Universe from H₀ = 2.2 × 10⁻¹⁸ /s.",
      steps: ["Age ≈ 1 ÷ H₀ = 1 ÷ 2.2 × 10⁻¹⁸ = 4.5 × 10¹⁷ s.", "In years: 4.5 × 10¹⁷ ÷ 3.15 × 10⁷ s per year."],
      answer: "About 1.4 × 10¹⁰ years (14 billion years)",
    },
    {
      type: "trap",
      messages: ["A student says redshift means the galaxies are getting redder in colour because they are getting older."],
      question: {
        kind: "mcq",
        id: "universe.colour",
        question: "What does redshift really mean?",
        options: [
          { text: "The wavelengths of the light we receive are increased because the source is moving away", correct: true, feedback: "Yes. All the lines shift to longer wavelengths." },
          { text: "The galaxy is turning red as it ages", feedback: "It's about motion, not age." },
          { text: "The galaxy is very hot", feedback: "It's about motion away from us." },
          { text: "The galaxy is getting closer", feedback: "Approaching sources show a blueshift." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "universe.teach",
      prompt: "Teach it: explain what redshift is and how the redshift of distant galaxies supports the idea that the Universe began with a Big Bang. (Extended: include the CMBR.)",
      modelAnswer:
        "Redshift is an increase in the observed wavelength of light from a source that is moving away from us. Light from distant galaxies is redshifted, and the further away a galaxy is, the greater its redshift, so the faster it is receding. This means the Universe is expanding. If we run the expansion backwards, everything was once together at a single point, which supports the Big Bang Theory. Extended: the cosmic microwave background radiation, observed in every direction, is radiation from shortly after the Big Bang that has been stretched into the microwave region as the Universe expanded.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "universe.exam-evidence",
          question: "What does the redshift of light from distant galaxies show?",
          options: [
            { text: "The Universe is expanding", correct: true, feedback: "Yes." },
            { text: "The Universe is shrinking", feedback: "Galaxies are moving apart." },
            { text: "Galaxies are made of red stars", feedback: "It's about motion." },
            { text: "The Milky Way is at the centre of the Universe", feedback: "Every galaxy sees the others moving away." },
          ],
        },
        {
          format: "structured",
          kind: "written",
          id: "universe.exam-hubble",
          question: "**Extended:** a galaxy moving away at 1.1 × 10⁷ m/s is 5.0 × 10²⁴ m away. Calculate the Hubble constant from these data. [2]",
          modelAnswer: "H₀ = v ÷ d = 1.1 × 10⁷ ÷ 5.0 × 10²⁴.\nH₀ = 2.2 × 10⁻¹⁸ /s.",
        },
        {
          format: "structured",
          kind: "written",
          id: "universe.exam-cmbr",
          question: "**Extended:** explain why the CMBR is now observed as microwaves. [2]",
          modelAnswer: "The radiation was produced shortly after the Universe formed (at much shorter wavelengths).\nAs the Universe expanded, the radiation was stretched (its wavelength increased) into the microwave region.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Redshift", meaning: "An increase in the observed wavelength of radiation from receding stars and galaxies." },
        { term: "CMBR", meaning: "Extended: microwave radiation observed everywhere in space, produced shortly after the Universe formed and stretched by its expansion." },
        { term: "Hubble constant", meaning: "Extended: H₀ = v ÷ d, the ratio of a galaxy's recession speed to its distance; about 2.2 × 10⁻¹⁸ /s." },
      ],
      formulas: [
        { tex: "H_0 = \\frac{v}{d}", note: "Extended.", units: "/s" },
        { tex: "\\frac{d}{v} = \\frac{1}{H_0}", note: "Extended: estimate of the age of the Universe." },
      ],
      points: [
        "The Milky Way is one of billions of galaxies; diameter about 100 000 light-years.",
        "Distant galaxies are redshifted: the Universe is expanding; supports the Big Bang.",
        "Extended: v from redshift; d from the brightness of a supernova.",
      ],
      mistakes: ["Redshift is about motion, not colour or age.", "Keep powers of ten straight in Hubble calculations."],
      examTips: ["For \"evidence for the Big Bang\", give redshift (expansion) and, if Extended, the CMBR."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "universe.p-galaxies",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many galaxies are there in the Universe?",
      "options": [
        {
          "text": "Eight",
          "feedback": "That's planets."
        },
        {
          "text": "Many billions",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "About a hundred",
          "feedback": "Many billions."
        },
        {
          "text": "One",
          "feedback": "The Milky Way is one of billions."
        }
      ]
    },
    {
      "id": "universe.p-redshift-def",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is redshift?",
      "options": [
        {
          "text": "A decrease in wavelength",
          "feedback": "That's blueshift."
        },
        {
          "text": "Light from red stars only",
          "feedback": "It's a shift in wavelength."
        },
        {
          "text": "An increase in the observed wavelength of light from a galaxy moving away",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A galaxy turning red with age",
          "feedback": "It's about wavelength and motion."
        }
      ]
    },
    {
      "id": "universe.p-expanding",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does the redshift of distant galaxies show?",
      "options": [
        {
          "text": "The Sun is moving",
          "feedback": "Distant galaxies are receding."
        },
        {
          "text": "The Universe is expanding",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The Universe is shrinking",
          "feedback": "Galaxies are moving apart."
        },
        {
          "text": "Galaxies are getting hotter",
          "feedback": "It's about motion."
        }
      ]
    },
    {
      "id": "universe.p-bigbang",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which theory does the redshift of distant galaxies support?",
      "options": [
        {
          "text": "The accretion model",
          "feedback": "That's for the Solar System."
        },
        {
          "text": "Plate tectonics",
          "feedback": "That's about the Earth."
        },
        {
          "text": "The Big Bang Theory",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The theory that the Universe never changes",
          "feedback": "Redshift shows expansion."
        }
      ]
    },
    {
      "id": "universe.p-mw-size",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "About how wide is the Milky Way?",
      "options": [
        {
          "text": "100 light-years",
          "feedback": "Far bigger."
        },
        {
          "text": "100 000 km",
          "feedback": "It's light-years."
        },
        {
          "text": "100 000 light-years",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "1 light-year",
          "feedback": "Far bigger."
        }
      ]
    },
    {
      "id": "universe.p-def-redshift",
      "kind": "written",
      "marks": 1,
      "level": "easy",
      "question": "Describe what is meant by redshift.",
      "modelAnswer": "An increase in the observed wavelength of EM radiation from stars or galaxies that are moving away from us.",
      "form": "definition"
    },
    {
      "id": "universe.p-short-evidence",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State what redshift from distant galaxies tells us about the Universe, and which theory it supports.",
      "modelAnswer": "The Universe is expanding (galaxies are moving away).\nIt supports the Big Bang Theory.",
      "form": "short"
    },
    {
      "id": "universe.p-calc-hubble-easy",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "**Extended:** a galaxy is 2.0 × 10²⁴ m away. Using H₀ = 2.2 × 10⁻¹⁸ /s, calculate the speed at which it is moving away.",
      "modelAnswer": "v = H₀d = 2.2 × 10⁻¹⁸ × 2.0 × 10²⁴.\nv = 4.4 × 10⁶ m/s.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Speed",
            "value": 4400000.0,
            "unit": "m/s"
          }
        ],
        "method": [
          {
            "text": "Uses v = H₀d",
            "eq": "hubble",
            "sub": "2.2e-18*2e24"
          }
        ]
      }
    },
    {
      "id": "universe.p-desc-redshift",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Explain how astronomers know that distant galaxies are moving away from us.",
      "modelAnswer": "The light from distant galaxies is compared with light emitted on Earth.\nThe patterns of lines in their spectra are shifted to longer wavelengths (redshift).\nRedshift happens when the source is moving away.",
      "form": "descriptive"
    },
    {
      "id": "universe.p-x-spectrum",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How do astronomers measure the redshift of a galaxy?",
      "options": [
        {
          "text": "By measuring its size",
          "feedback": "They compare spectral lines."
        },
        {
          "text": "By timing its orbit",
          "feedback": "They compare spectral lines."
        },
        {
          "text": "By comparing the wavelengths of lines in its spectrum with the same lines measured on Earth",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "By measuring its temperature",
          "feedback": "They compare spectral lines."
        }
      ],
      "form": "practical"
    },
    {
      "id": "universe.p-d-spectra",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The diagram shows spectra from the Sun and from a distant galaxy. What does it show?",
      "options": [
        {
          "text": "The galaxy is not moving",
          "feedback": "The lines have shifted."
        },
        {
          "text": "The galaxy's light is redshifted, so it is moving away",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The galaxy is moving towards us",
          "feedback": "That would shift the lines to the violet end."
        },
        {
          "text": "The galaxy contains different elements",
          "feedback": "The pattern of lines is the same."
        }
      ],
      "figure": {
        "alt": "Two absorption spectra, with violet on the left and red on the right. Top: from the Sun, with dark lines at three positions. Bottom: from a distant galaxy, with the same pattern of three dark lines, all moved towards the red end.",
        "panels": [
          {
            "type": "scene",
            "w": 300,
            "h": 110,
            "items": [
              {
                "poly": [
                  [
                    20,
                    15
                  ],
                  [
                    280,
                    15
                  ],
                  [
                    280,
                    45
                  ],
                  [
                    20,
                    45
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "Sun",
                "at": [
                  16,
                  35
                ],
                "anchor": "end",
                "small": true
              },
              {
                "line": [
                  80,
                  15,
                  80,
                  45
                ]
              },
              {
                "line": [
                  140,
                  15,
                  140,
                  45
                ]
              },
              {
                "line": [
                  210,
                  15,
                  210,
                  45
                ]
              },
              {
                "poly": [
                  [
                    20,
                    60
                  ],
                  [
                    280,
                    60
                  ],
                  [
                    280,
                    90
                  ],
                  [
                    20,
                    90
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "text": "galaxy",
                "at": [
                  16,
                  80
                ],
                "anchor": "end",
                "small": true
              },
              {
                "line": [
                  100,
                  60,
                  100,
                  90
                ]
              },
              {
                "line": [
                  162,
                  60,
                  162,
                  90
                ]
              },
              {
                "line": [
                  234,
                  60,
                  234,
                  90
                ]
              },
              {
                "text": "violet",
                "at": [
                  20,
                  105
                ],
                "small": true
              },
              {
                "text": "red",
                "at": [
                  280,
                  105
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
      "id": "universe.p-st-universe",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Astronomers study light from distant galaxies.",
      "parts": [
        {
          "kind": "written",
          "id": "universe.p-st-universe-1",
          "question": "State what is observed about the light from distant galaxies.",
          "modelAnswer": "It is redshifted (its wavelengths are longer than expected).",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "universe.p-st-universe-2",
          "question": "State what this tells us about the galaxies.",
          "modelAnswer": "They are moving away from us.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "universe.p-st-universe-3",
          "question": "Name the theory of the origin of the Universe that this supports.",
          "modelAnswer": "The Big Bang Theory.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "universe.p-further-faster",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How does the redshift of a galaxy depend on its distance?",
      "options": [
        {
          "text": "Further galaxies have larger redshifts",
          "correct": true,
          "feedback": "Yes. They are moving away faster."
        },
        {
          "text": "All galaxies have the same redshift",
          "feedback": "It increases with distance."
        },
        {
          "text": "Nearby galaxies have the largest redshift",
          "feedback": "It increases with distance."
        },
        {
          "text": "Further galaxies have smaller redshifts",
          "feedback": "The opposite."
        }
      ]
    },
    {
      "id": "universe.p-cmbr-is",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what is the cosmic microwave background radiation (CMBR)?",
      "options": [
        {
          "text": "Microwave radiation observed at all points in space, left over from shortly after the Universe formed",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Microwaves from the Sun only",
          "feedback": "It comes from every direction."
        },
        {
          "text": "Radiation from mobile phones in space",
          "feedback": "It's from the early Universe."
        },
        {
          "text": "Radio waves from the Milky Way",
          "feedback": "It's microwave radiation from the early Universe."
        }
      ],
      "extended": true
    },
    {
      "id": "universe.p-h0",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what is the Hubble constant?",
      "options": [
        {
          "text": "The ratio of a galaxy's recession speed to its distance from the Earth",
          "correct": true,
          "feedback": "Yes. H₀ = v ÷ d."
        },
        {
          "text": "The speed of light",
          "feedback": "No."
        },
        {
          "text": "The size of the Milky Way",
          "feedback": "No."
        },
        {
          "text": "The age of the Universe",
          "feedback": "1/H₀ estimates the age."
        }
      ],
      "extended": true
    },
    {
      "id": "universe.p-h0-value",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** what is the current estimate of H₀?",
      "options": [
        {
          "text": "2.2 × 10⁻¹⁸ per second",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "9.5 × 10¹⁵ m",
          "feedback": "That's a light-year."
        },
        {
          "text": "2.2 × 10¹⁸ per second",
          "feedback": "Check the sign of the power."
        },
        {
          "text": "3.0 × 10⁸ m/s",
          "feedback": "That's the speed of light."
        }
      ],
      "extended": true
    },
    {
      "id": "universe.p-distance-method",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** how can the distance to a far galaxy be found?",
      "options": [
        {
          "text": "With a long tape measure",
          "feedback": "Far too far."
        },
        {
          "text": "From the brightness of a supernova in that galaxy",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "From its colour",
          "feedback": "From supernova brightness."
        },
        {
          "text": "From its redshift alone",
          "feedback": "Redshift gives its speed."
        }
      ],
      "extended": true
    },
    {
      "id": "universe.p-speed-method",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** how is the speed at which a galaxy moves away found?",
      "options": [
        {
          "text": "From the brightness of a supernova",
          "feedback": "That gives distance."
        },
        {
          "text": "From the change in wavelength (redshift) of its starlight",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "From its size",
          "feedback": "From its redshift."
        },
        {
          "text": "From the CMBR",
          "feedback": "From its redshift."
        }
      ],
      "extended": true
    },
    {
      "id": "universe.p-def-cmbr",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** state what is meant by the CMBR.",
      "modelAnswer": "Microwave radiation (of a specific frequency) observed at all points in space around us.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "universe.p-def-h0",
      "kind": "written",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** define the Hubble constant.",
      "modelAnswer": "The ratio of the speed at which a galaxy is moving away from the Earth to its distance from the Earth (H₀ = v ÷ d).",
      "form": "definition",
      "extended": true
    },
    {
      "id": "universe.p-short-cmbr",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** explain why the CMBR is evidence for the Big Bang.",
      "modelAnswer": "It was produced shortly after the Universe was formed and is found in every direction.\nIts wavelength has been stretched into the microwave region by the expansion of the Universe.",
      "form": "short",
      "extended": true
    },
    {
      "id": "universe.p-calc-d",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** a galaxy is moving away at 6.6 × 10⁶ m/s. Using H₀ = 2.2 × 10⁻¹⁸ /s, calculate its distance.",
      "modelAnswer": "d = v ÷ H₀ = 6.6 × 10⁶ ÷ 2.2 × 10⁻¹⁸.\nd = 3.0 × 10²⁴ m.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Distance",
            "value": 3e+24,
            "unit": "m"
          }
        ],
        "method": [
          {
            "text": "Uses d = v ÷ H₀",
            "eq": "hubble",
            "sub": "6.6e6/2.2e-18"
          }
        ]
      }
    },
    {
      "id": "universe.p-calc-age",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "**Extended:** use H₀ = 2.2 × 10⁻¹⁸ /s to estimate the age of the Universe in seconds.",
      "modelAnswer": "Age ≈ 1 ÷ H₀ = 1 ÷ 2.2 × 10⁻¹⁸.\nAge ≈ 4.5 × 10¹⁷ s.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Age",
            "value": 4.54545e+17,
            "unit": "s"
          }
        ],
        "method": [
          {
            "text": "Uses age ≈ 1 ÷ H₀",
            "eq": "hubble",
            "sub": "1/2.2e-18"
          }
        ]
      }
    },
    {
      "id": "universe.p-desc-bigbang",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain how the redshift of galaxies supports the Big Bang Theory.",
      "modelAnswer": "Light from distant galaxies is redshifted, so they are moving away from us.\nThe further away a galaxy is, the greater its redshift (the faster it recedes), so the Universe is expanding.\nIf the expansion is traced back, all the matter was once at a single point: the Big Bang.",
      "form": "descriptive"
    },
    {
      "id": "universe.p-x-plot-hubble",
      "kind": "plot",
      "marks": 4,
      "level": "average",
      "question": "**Extended:** astronomers measure the distances d and recession speeds v of six galaxies. Plot v against d, draw the line of best fit and find its gradient.",
      "points": [
        [
          1.0,
          2.4
        ],
        [
          2.0,
          4.2
        ],
        [
          3.0,
          6.8
        ],
        [
          4.0,
          8.6
        ],
        [
          5.0,
          11.2
        ],
        [
          6.0,
          13.0
        ]
      ],
      "x": {
        "label": "distance / 10²⁴ m",
        "max": 6,
        "step": 1
      },
      "y": {
        "label": "speed / 10⁶ m/s",
        "max": 14,
        "step": 2
      },
      "gradientMeaning": "the Hubble constant (in units of 10⁻¹⁸ /s)",
      "explanation": "v ÷ d is the Hubble constant: a gradient of about 2.17 × 10⁶ ÷ 10²⁴ = 2.17 × 10⁻¹⁸ per second, close to the accepted 2.2 × 10⁻¹⁸ /s.",
      "form": "practical",
      "table": [
        [
          "1.0",
          "2.4"
        ],
        [
          "2.0",
          "4.2"
        ],
        [
          "3.0",
          "6.8"
        ],
        [
          "4.0",
          "8.6"
        ],
        [
          "5.0",
          "11.2"
        ],
        [
          "6.0",
          "13.0"
        ]
      ],
      "gradientUnit": "× 10⁻¹⁸ /s",
      "extended": true
    },
    {
      "id": "universe.p-d-hubble-read",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Extended:** use the graph to find the recession speed of a galaxy 5.0 × 10²⁴ m away.",
      "options": [
        {
          "text": "1.1 × 10⁷ m/s",
          "correct": true,
          "feedback": "Yes. 11 × 10⁶ m/s."
        },
        {
          "text": "1.1 × 10²⁴ m/s",
          "feedback": "Mixed up the axes."
        },
        {
          "text": "5.0 × 10⁶ m/s",
          "feedback": "Read the speed axis: 11 × 10⁶."
        },
        {
          "text": "2.2 × 10⁷ m/s",
          "feedback": "That's at 10 × 10²⁴ m."
        }
      ],
      "figure": {
        "alt": "Graph of recession speed against distance for galaxies: a straight line through the origin, reaching a speed of 2.2 × 10⁷ m/s at a distance of 1.0 × 10²⁵ m.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "distance / 10²⁴ m",
              "max": 10,
              "ticks": [
                0,
                2,
                4,
                6,
                8,
                10
              ]
            },
            "y": {
              "label": "speed / 10⁶ m/s",
              "max": 25,
              "ticks": [
                0,
                5,
                10,
                15,
                20,
                25
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    10,
                    22
                  ]
                ]
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "universe.p-st-hubble",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "**Extended:** a galaxy is 4.5 × 10²⁴ m from the Earth. H₀ = 2.2 × 10⁻¹⁸ /s.",
      "parts": [
        {
          "kind": "written",
          "id": "universe.p-st-hubble-1",
          "question": "Calculate the speed at which the galaxy is moving away.",
          "modelAnswer": "v = H₀d = 2.2 × 10⁻¹⁸ × 4.5 × 10²⁴.\nv = 9.9 × 10⁶ m/s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "Speed",
                "value": 9900000.0,
                "unit": "m/s"
              }
            ],
            "method": [
              {
                "text": "Uses v = H₀d",
                "eq": "hubble",
                "sub": "2.2e-18*4.5e24"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "universe.p-st-hubble-2",
          "question": "State how this speed could be measured directly.",
          "modelAnswer": "From the redshift (change in wavelength) of the galaxy's starlight.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "universe.p-st-hubble-3",
          "question": "State how the distance could be measured.",
          "modelAnswer": "From the brightness of a supernova in the galaxy.",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "universe.p-every-direction",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Galaxies in every direction are moving away from us. Does this mean we are at the centre of the Universe?",
      "options": [
        {
          "text": "No: in an expanding Universe, observers in every galaxy see the others moving away",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Only in the Milky Way's direction",
          "feedback": "It's everywhere."
        },
        {
          "text": "Yes",
          "feedback": "Every galaxy would see the same."
        },
        {
          "text": "Yes, because the Sun is special",
          "feedback": "Every observer sees the same."
        }
      ]
    },
    {
      "id": "universe.p-age-years",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** 1 ÷ H₀ is about 4.5 × 10¹⁷ s. About how many years is that?",
      "options": [
        {
          "text": "1.4 × 10²⁵ years",
          "feedback": "Divide, don't multiply."
        },
        {
          "text": "1.4 × 10¹⁰ years",
          "correct": true,
          "feedback": "Yes. Divide by 3.15 × 10⁷ s per year."
        },
        {
          "text": "4.5 × 10¹⁷ years",
          "feedback": "Convert seconds to years."
        },
        {
          "text": "4.5 × 10⁹ years",
          "feedback": "That's the age of the Earth."
        }
      ],
      "extended": true
    },
    {
      "id": "universe.p-single-point",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** what does d ÷ v = 1 ÷ H₀ being the same for all galaxies suggest?",
      "options": [
        {
          "text": "Galaxies move at the same speed",
          "feedback": "Further ones are faster."
        },
        {
          "text": "All the matter in the Universe was once together at a single point",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The Universe is not expanding",
          "feedback": "It is expanding."
        },
        {
          "text": "Galaxies are all the same distance away",
          "feedback": "It's the same ratio, not distance."
        }
      ],
      "extended": true
    },
    {
      "id": "universe.p-cmbr-stretch",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why is the CMBR now in the microwave region?",
      "options": [
        {
          "text": "It was always microwaves",
          "feedback": "It started at much shorter wavelengths."
        },
        {
          "text": "The expansion of the Universe has stretched its wavelength",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It has been absorbed by dust",
          "feedback": "It has been stretched."
        },
        {
          "text": "It is produced by stars today",
          "feedback": "It comes from the early Universe."
        }
      ],
      "extended": true
    },
    {
      "id": "universe.p-double-d",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** galaxy Q is twice as far away as galaxy P. How does Q's recession speed compare?",
      "options": [
        {
          "text": "Four times as fast",
          "feedback": "Directly proportional: twice."
        },
        {
          "text": "It is twice as fast",
          "correct": true,
          "feedback": "Yes. v = H₀d."
        },
        {
          "text": "It is half as fast",
          "feedback": "Further is faster."
        },
        {
          "text": "The same",
          "feedback": "v is proportional to d."
        }
      ],
      "extended": true
    },
    {
      "id": "universe.p-supernova-d",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** why can a particular type of supernova be used to find the distance to a galaxy?",
      "options": [
        {
          "text": "Supernovae are nearby",
          "feedback": "They are seen in distant galaxies."
        },
        {
          "text": "Its true brightness is known, so how dim it appears shows how far away it is",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Supernovae are always red",
          "feedback": "It's about known brightness."
        },
        {
          "text": "Supernovae don't move",
          "feedback": "It's about brightness."
        }
      ],
      "extended": true
    },
    {
      "id": "universe.p-blueshift",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The Andromeda galaxy's light is shifted towards shorter wavelengths. What does this tell you?",
      "options": [
        {
          "text": "The Universe is shrinking",
          "feedback": "One nearby galaxy can move towards us while the Universe expands."
        },
        {
          "text": "Andromeda is moving away",
          "feedback": "That would be a redshift."
        },
        {
          "text": "Andromeda is moving towards us",
          "correct": true,
          "feedback": "Yes. A blueshift."
        },
        {
          "text": "Andromeda is not moving",
          "feedback": "Its lines are shifted."
        }
      ]
    },
    {
      "id": "universe.p-def-age",
      "kind": "written",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** state what 1 ÷ H₀ represents.",
      "modelAnswer": "An estimate of the age of the Universe.",
      "form": "definition",
      "extended": true
    },
    {
      "id": "universe.p-short-age",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** explain why 1 ÷ H₀ gives an estimate of the age of the Universe.",
      "modelAnswer": "d ÷ v is the time a galaxy has taken to reach distance d at speed v, starting from the same point.\nSince v ÷ d = H₀ for all galaxies, this time (1 ÷ H₀) is the same for all: the time since the expansion began.",
      "form": "short",
      "extended": true
    },
    {
      "id": "universe.p-calc-age-years",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "**Extended:** use H₀ = 2.2 × 10⁻¹⁸ /s to estimate the age of the Universe in years. (1 year = 3.15 × 10⁷ s)",
      "modelAnswer": "Age = 1 ÷ H₀ = 1 ÷ 2.2 × 10⁻¹⁸.\n= 4.5 × 10¹⁷ s.\nIn years: 4.5 × 10¹⁷ ÷ 3.15 × 10⁷ = 1.4 × 10¹⁰ years.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "Age",
            "value": 14430000000.0,
            "unit": "years",
            "unitGiven": true
          }
        ],
        "method": [
          {
            "text": "Age = 1 ÷ H₀ = 4.5 × 10¹⁷ s",
            "eq": "hubble",
            "value": 4.54545e+17
          },
          {
            "text": "Divides by 3.15 × 10⁷ s per year",
            "sub": [
              "4.5e17/3.15e7",
              "4.55e17/3.15e7"
            ]
          }
        ]
      }
    },
    {
      "id": "universe.p-calc-h0",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "**Extended:** a galaxy at 8.0 × 10²⁴ m is receding at 1.8 × 10⁷ m/s. Calculate the value of H₀ given by these data.",
      "modelAnswer": "H₀ = v ÷ d = 1.8 × 10⁷ ÷ 8.0 × 10²⁴.\nH₀ = 2.3 × 10⁻¹⁸ /s.",
      "form": "calculation",
      "extended": true,
      "calc": {
        "answers": [
          {
            "label": "H₀",
            "value": 2.25e-18,
            "unit": "/s"
          }
        ],
        "method": [
          {
            "text": "Uses H₀ = v ÷ d",
            "eq": "hubble",
            "sub": "1.8e7/8e24"
          }
        ]
      }
    },
    {
      "id": "universe.p-desc-evidence",
      "kind": "written",
      "marks": 4,
      "level": "difficult",
      "question": "**Extended:** describe two pieces of evidence for the Big Bang Theory and explain how each supports it.",
      "modelAnswer": "Redshift: light from distant galaxies is redshifted, more so for further galaxies.\nSo galaxies are moving apart and the Universe is expanding from a single point.\nCMBR: microwave radiation is observed from all directions in space.\nIt is radiation from shortly after the Universe formed, stretched to microwave wavelengths by the expansion.",
      "form": "descriptive",
      "extended": true
    },
    {
      "id": "universe.p-x-h0-num",
      "kind": "numeric",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** a galaxy 6.0 × 10²⁴ m away recedes at 1.4 × 10⁷ m/s. Calculate H₀ in units of 10⁻¹⁸ /s, to 2 significant figures.",
      "answer": 2.3,
      "tolerance": 0.05,
      "explanation": "H₀ = 1.4 × 10⁷ ÷ 6.0 × 10²⁴ = 2.3 × 10⁻¹⁸ /s.",
      "form": "practical",
      "sigFigs": [
        2,
        2
      ],
      "extended": true
    },
    {
      "id": "universe.p-d-hubble-gradient",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Extended:** what does the gradient of the graph shown represent?",
      "options": [
        {
          "text": "The distance to the nearest galaxy",
          "feedback": "It's v ÷ d."
        },
        {
          "text": "The Hubble constant",
          "correct": true,
          "feedback": "Yes. v ÷ d."
        },
        {
          "text": "The age of the Universe",
          "feedback": "That's 1 ÷ gradient."
        },
        {
          "text": "The speed of light",
          "feedback": "No."
        }
      ],
      "figure": {
        "alt": "Graph of recession speed against distance for galaxies: a straight line through the origin, reaching a speed of 2.2 × 10⁷ m/s at a distance of 1.0 × 10²⁵ m.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "distance / 10²⁴ m",
              "max": 10,
              "ticks": [
                0,
                2,
                4,
                6,
                8,
                10
              ]
            },
            "y": {
              "label": "speed / 10⁶ m/s",
              "max": 25,
              "ticks": [
                0,
                5,
                10,
                15,
                20,
                25
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    0,
                    0
                  ],
                  [
                    10,
                    22
                  ]
                ]
              }
            ]
          }
        ]
      },
      "extended": true,
      "form": "diagram"
    },
    {
      "id": "universe.p-st-cmbr",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "**Extended:** the CMBR was discovered in the 1960s.",
      "parts": [
        {
          "kind": "written",
          "id": "universe.p-st-cmbr-1",
          "question": "Describe the CMBR.",
          "modelAnswer": "Microwave radiation of a specific frequency observed at all points in space.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "universe.p-st-cmbr-2",
          "question": "Explain how it was produced and why it is now microwaves.",
          "modelAnswer": "It was produced shortly after the Universe formed (at much shorter wavelengths).\nAs the Universe expanded, the radiation was stretched into the microwave region.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "universe.p-st-cmbr-3",
          "question": "State one other piece of evidence for the Big Bang.",
          "modelAnswer": "The redshift of light from distant galaxies (the further the galaxy, the bigger the redshift).",
          "marks": 1
        }
      ],
      "form": "structured",
      "extended": true
    },
    {
      "id": "universe.p-st-age",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "**Extended:** a galaxy is observed 2.0 × 10²⁵ m away, moving away at 4.4 × 10⁷ m/s.",
      "parts": [
        {
          "kind": "written",
          "id": "universe.p-st-age-1",
          "question": "Calculate H₀ from these data.",
          "modelAnswer": "H₀ = v ÷ d = 4.4 × 10⁷ ÷ 2.0 × 10²⁵.\nH₀ = 2.2 × 10⁻¹⁸ /s.",
          "marks": 2,
          "calc": {
            "answers": [
              {
                "label": "H₀",
                "value": 2.2e-18,
                "unit": "/s"
              }
            ],
            "method": [
              {
                "text": "Uses H₀ = v ÷ d",
                "eq": "hubble",
                "sub": "4.4e7/2e25"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "universe.p-st-age-2",
          "question": "Calculate d ÷ v for this galaxy.",
          "modelAnswer": "2.0 × 10²⁵ ÷ 4.4 × 10⁷ = 4.5 × 10¹⁷ s.",
          "marks": 1,
          "calc": {
            "answers": [
              {
                "label": "d ÷ v",
                "value": 4.54545e+17,
                "unit": "s"
              }
            ]
          }
        },
        {
          "kind": "written",
          "id": "universe.p-st-age-3",
          "question": "State what d ÷ v estimates and what this suggests about the early Universe.",
          "modelAnswer": "The age of the Universe.\nAll the matter in the Universe was once at a single point.",
          "marks": 2
        }
      ],
      "form": "structured",
      "extended": true
    },
  ],
  // practice-bank:end
};
