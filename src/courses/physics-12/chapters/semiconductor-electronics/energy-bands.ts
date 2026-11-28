import type { Topic } from "../../schema";
import { ar } from "../shared";

export const energyBands: Topic = {
  id: "energy-bands",
  title: "Conductors, semiconductors and insulators: energy bands",
  summary: "Copper conducts, glass doesn't, and silicon sits in between. The size of one energy gap decides which is which.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Heat a copper wire and its resistance rises. Heat a piece of pure silicon and its resistance falls."],
      question: {
        kind: "mcq",
        id: "energy-bands.heat",
        question: "Why does silicon conduct better when hot?",
        options: [
          {
            text: "Heat frees more electrons to carry current",
            correct: true,
            feedback: "Yes. In a semiconductor, thermal energy lifts electrons across a small energy gap into the band where they can move. More carriers, more current.",
          },
          { text: "Hot silicon expands and lets electrons through", feedback: "Expansion is tiny. The number of free charge carriers rises." },
          { text: "Hot atoms vibrate less", feedback: "They vibrate more, which actually hinders carriers; the increase in carriers wins." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "By resistivity: **metals** ρ ~ 10⁻² to 10⁻⁸ Ω m; **semiconductors** ρ ~ 10⁻⁵ to 10⁶ Ω m; **insulators** ρ ~ 10¹¹ to 10¹⁹ Ω m. Semiconductors include elements like silicon (Si) and germanium (Ge), and compounds like GaAs and CdS.",
        "In a single atom electrons have sharp energy levels. In a crystal, with about 10²³ atoms close together, each level spreads into a **band** of very many closely spaced levels.",
      ],
    },
    {
      type: "name-it",
      term: "Valence band, conduction band, energy gap",
      statement:
        "The **valence band** contains the valence electrons; the band above it is the **conduction band**, where electrons are free to move and carry current. Between them may be a **forbidden energy gap** $E_g$, with no allowed states.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "energy-bands.gap",
        question: "In which material is the energy gap largest?",
        options: [
          { text: "An insulator, such as diamond (Eg about 5.4 eV)", correct: true, feedback: "Yes. Thermal energy can't lift electrons across such a gap, so there are almost no free carriers." },
          { text: "A metal", feedback: "In metals the bands overlap or the conduction band is partly filled: no gap." },
          { text: "A semiconductor", feedback: "Semiconductors have small gaps (Si 1.1 eV, Ge 0.7 eV)." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Classification by energy bands",
      statement:
        "**Metals:** the conduction band is partly filled, or overlaps the valence band ($E_g = 0$), so many electrons can move. **Insulators:** a large gap ($E_g > 3$ eV); the conduction band is empty. **Semiconductors:** a small gap ($E_g < 3$ eV); at room temperature some electrons gain enough thermal energy to cross into the conduction band, leaving vacancies in the valence band.",
    },
    {
      type: "trap",
      messages: ["At absolute zero (0 K), a pure silicon crystal is examined."],
      question: {
        kind: "mcq",
        id: "energy-bands.zero",
        question: "How does it behave?",
        options: [
          { text: "As an insulator: no electrons have the energy to cross the gap", correct: true, feedback: "Yes. At 0 K the valence band is full and the conduction band empty. Only with heat (or light) does it conduct." },
          { text: "As a superconductor", feedback: "Not silicon. With no carriers, it insulates." },
          { text: "As a good metal", feedback: "Silicon's gap means no conduction at 0 K." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "energy-bands.explain",
      prompt: "Distinguish between metals, insulators and semiconductors on the basis of energy bands.",
      modelAnswer:
        "In metals the conduction band is partly filled or overlaps the valence band, so there is no energy gap and many electrons are free to move: they conduct well. In insulators the valence band is full, the conduction band empty, and the energy gap between them is large (more than about 3 eV), so electrons cannot be excited across it and there is almost no conduction. In semiconductors the gap is small (less than about 3 eV, e.g. 1.1 eV for silicon), so at room temperature some electrons are thermally excited into the conduction band, giving a small conductivity that increases with temperature.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "energy-bands.exam-si",
          question: "What is the energy gap of silicon?",
          modelAnswer: "About 1.1 eV.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "energy-bands.exam-ar-temp",
          question:
            "**Assertion (A):** The resistance of a semiconductor decreases when it is heated.\n**Reason (R):** Heating excites more electrons across the energy gap into the conduction band.",
          options: ar(0, [
            "Correct. More free carriers, lower resistance.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "energy-bands.exam-bands",
          question: "What are the valence band and the conduction band? What is the forbidden gap?",
          modelAnswer: "The valence band is the band of energies occupied by the valence electrons; the conduction band is the higher band in which electrons are free to move and conduct.\nThe forbidden gap is the range of energies between them in which no electron states exist; its width is E_g.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "energy-bands.exam-photon",
          question: "The longest wavelength of light that can lift an electron across germanium's energy gap (Eg ≈ 0.7 eV, hc = 1240 eV nm) is about:",
          options: [
            { text: "1770 nm", correct: true, feedback: "Yes. λ = 1240/0.7 ≈ 1770 nm (infrared). Longer wavelengths have too little energy." },
            { text: "870 nm", feedback: "That's for 1.43 eV." },
            { text: "1130 nm", feedback: "That's for silicon (1.1 eV)." },
            { text: "177 nm", feedback: "Check: 1240/0.7." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Valence band", meaning: "The band of energy levels occupied by valence electrons." },
        { term: "Conduction band", meaning: "The higher band in which electrons can move freely and conduct." },
        { term: "Energy gap (Eg)", meaning: "The forbidden energy range between the top of the valence band and the bottom of the conduction band." },
      ],
      points: [
        "Resistivity: metals 10⁻²–10⁻⁸, semiconductors 10⁻⁵–10⁶, insulators 10¹¹–10¹⁹ Ω m.",
        "Metals: bands overlap or partly filled (Eg = 0). Insulators: Eg > 3 eV (diamond 5.4 eV). Semiconductors: Eg < 3 eV (Si 1.1, Ge 0.7 eV).",
        "Semiconductors insulate at 0 K; their conductivity rises with temperature.",
      ],
      mistakes: ["Don't say semiconductors behave like metals when heated: their resistance falls, a metal's rises."],
      examTips: ["Draw the three band diagrams side by side."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "energy-bands.p-gap-insulator",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The energy gap of an insulator is typically",
      "options": [
        {
          "text": "zero",
          "feedback": "That's a metal."
        },
        {
          "text": "about 1 eV",
          "feedback": "That's a semiconductor like silicon."
        },
        {
          "text": "negative",
          "feedback": "A gap can't be negative."
        },
        {
          "text": "more than 3 eV",
          "correct": true,
          "feedback": "Diamond's is about 5.4 eV."
        }
      ]
    },
    {
      "id": "energy-bands.p-ar-heat",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The resistance of a semiconductor falls as its temperature rises.\n**Reason (R):** Heating excites more electrons across the energy gap.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. More carriers, lower resistance."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R explains A."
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
      "id": "energy-bands.p-bands",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are the valence band and conduction band in a solid?",
      "modelAnswer": "The valence band is the band of energy levels occupied by the valence electrons of the atoms.\nThe conduction band is the higher band of energy levels in which electrons are free to move and conduct electricity."
    },
    {
      "id": "energy-bands.p-classify",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Distinguish between conductors, semiconductors and insulators on the basis of energy bands.",
      "modelAnswer": "In conductors (metals), the conduction band is partly filled or overlaps the valence band, so there is no energy gap and many electrons are free.\nIn insulators the energy gap is large (more than about 3 eV), so electrons cannot be excited into the conduction band.\nIn semiconductors the gap is small (less than about 3 eV), so some electrons are thermally excited into the conduction band at room temperature."
    },
    {
      "id": "energy-bands.p-case-materials",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A technician measures three samples at room temperature: copper (resistivity 1.7 × 10⁻⁸ Ω m), silicon (about 10³ Ω m) and glass (about 10¹² Ω m). The energy gap of silicon is 1.1 eV. The figure sketches the energy bands of copper (a), silicon (b) and glass (c).",
      "parts": [
        {
          "kind": "mcq",
          "id": "energy-bands.p-case-materials-1",
          "question": "Silicon is classed as",
          "options": [
            {
              "text": "a semiconductor",
              "correct": true,
              "feedback": "Intermediate resistivity and a small gap."
            },
            {
              "text": "a superconductor",
              "feedback": "It has resistance."
            },
            {
              "text": "an insulator",
              "feedback": "Its gap is small."
            },
            {
              "text": "a metal",
              "feedback": "Its resistivity is far higher."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "energy-bands.p-case-materials-2",
          "question": "Glass has a high resistivity because",
          "options": [
            {
              "text": "it has many free electrons",
              "feedback": "It has almost none."
            },
            {
              "text": "its bands overlap",
              "feedback": "That's a metal."
            },
            {
              "text": "its energy gap is large",
              "correct": true,
              "feedback": "Electrons can't reach the conduction band."
            },
            {
              "text": "it is a semiconductor",
              "feedback": "It's an insulator."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "energy-bands.p-case-materials-3",
          "question": "If the silicon is heated, its resistivity",
          "options": [
            {
              "text": "increases",
              "feedback": "That's a metal."
            },
            {
              "text": "becomes zero",
              "feedback": "It falls, but not to zero."
            },
            {
              "text": "stays the same",
              "feedback": "It changes with temperature."
            },
            {
              "text": "decreases",
              "correct": true,
              "feedback": "More electron–hole pairs."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "energy-bands.p-case-materials-4",
          "question": "In copper, the conduction band is",
          "options": [
            {
              "text": "separated by 1.1 eV",
              "feedback": "That's silicon."
            },
            {
              "text": "separated by a large gap",
              "feedback": "Metals have no gap."
            },
            {
              "text": "empty",
              "feedback": "That's an insulator."
            },
            {
              "text": "partly filled (or overlaps the valence band)",
              "correct": true,
              "feedback": "No gap."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Energy-band sketches. (a) Copper: the conduction band overlaps the valence band. (b) Silicon: a small gap between the filled valence band and the empty conduction band. (c) Glass: a large gap between them.",
        "panels": [
          {
            "type": "scene",
            "w": 120,
            "h": 175,
            "items": [
              {
                "poly": [
                  [
                    15,
                    110
                  ],
                  [
                    105,
                    110
                  ],
                  [
                    105,
                    150
                  ],
                  [
                    15,
                    150
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    15,
                    80
                  ],
                  [
                    105,
                    80
                  ],
                  [
                    105,
                    120
                  ],
                  [
                    15,
                    120
                  ]
                ],
                "closed": true,
                "accent": true
              },
              {
                "text": "VB",
                "at": [
                  60,
                  138
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "CB",
                "at": [
                  60,
                  94
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "copper",
                "at": [
                  60,
                  168
                ],
                "anchor": "middle",
                "small": true
              }
            ]
          },
          {
            "type": "scene",
            "w": 120,
            "h": 175,
            "items": [
              {
                "poly": [
                  [
                    15,
                    110
                  ],
                  [
                    105,
                    110
                  ],
                  [
                    105,
                    150
                  ],
                  [
                    15,
                    150
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    15,
                    55
                  ],
                  [
                    105,
                    55
                  ],
                  [
                    105,
                    95
                  ],
                  [
                    15,
                    95
                  ]
                ],
                "closed": true,
                "accent": true
              },
              {
                "text": "VB",
                "at": [
                  60,
                  138
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "CB",
                "at": [
                  60,
                  69
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "silicon",
                "at": [
                  60,
                  168
                ],
                "anchor": "middle",
                "small": true
              }
            ]
          },
          {
            "type": "scene",
            "w": 120,
            "h": 175,
            "items": [
              {
                "poly": [
                  [
                    15,
                    110
                  ],
                  [
                    105,
                    110
                  ],
                  [
                    105,
                    150
                  ],
                  [
                    15,
                    150
                  ]
                ],
                "closed": true,
                "fill": "soft"
              },
              {
                "poly": [
                  [
                    15,
                    10
                  ],
                  [
                    105,
                    10
                  ],
                  [
                    105,
                    50
                  ],
                  [
                    15,
                    50
                  ]
                ],
                "closed": true,
                "accent": true
              },
              {
                "text": "VB",
                "at": [
                  60,
                  138
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "CB",
                "at": [
                  60,
                  24
                ],
                "anchor": "middle",
                "small": true
              },
              {
                "text": "glass",
                "at": [
                  60,
                  168
                ],
                "anchor": "middle",
                "small": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "energy-bands.p-bands-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Explain how energy bands form in a solid. Use the band picture to explain the conduction of metals, insulators and semiconductors, and why a semiconductor's conductivity increases with temperature.",
      "modelAnswer": "In an isolated atom electrons have sharp energy levels; in a crystal the atoms are so close that each level spreads into a band of very many closely spaced levels.\nThe valence band holds the valence electrons, and the conduction band above it holds free electrons; between them there may be a forbidden gap E_g.\nIn metals the conduction band is partly filled or overlaps the valence band, so many free electrons exist; in insulators E_g is large (> 3 eV), so almost none can cross.\nIn semiconductors E_g is small (Si 1.1 eV, Ge 0.7 eV), so some electrons cross at room temperature, leaving holes.\nRaising the temperature excites more electrons across the gap, increasing the number of carriers and so the conductivity."
    },
    {
      "id": "energy-bands.p-si-gap",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The longest wavelength of light that can create an electron–hole pair in silicon (Eg = 1.1 eV) is about",
      "options": [
        {
          "text": "11 300 nm",
          "feedback": "1240/1.1 ≈ 1127."
        },
        {
          "text": "1130 nm",
          "correct": true,
          "feedback": "1240/1.1."
        },
        {
          "text": "1.1 nm",
          "feedback": "Use λ = 1240/E in nm."
        },
        {
          "text": "560 nm",
          "feedback": "Check the division."
        }
      ]
    },
    {
      "id": "energy-bands.p-ar-metal-heat",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The resistance of a metal increases with temperature.\n**Reason (R):** Heating a metal increases the number of free electrons greatly.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: the number of free electrons in a metal hardly changes; collisions increase."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "energy-bands.p-gaas",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Gallium arsenide has an energy gap of 1.43 eV. Find the longest wavelength of light it can absorb to create an electron–hole pair. ($hc = 1240$ eV nm)",
      "modelAnswer": "The photon energy must be at least E_g, so λ_max = hc/E_g.\nλ_max = 1240/1.43 ≈ 867 nm, in the near infrared."
    },
    {
      "id": "energy-bands.p-diamond",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Diamond has an energy gap of about 5.4 eV and silicon 1.1 eV. Explain why diamond is an insulator and silicon a semiconductor, and find the longest wavelength each can absorb. ($hc = 1240$ eV nm)",
      "modelAnswer": "Diamond's gap is so large that thermal energy at room temperature cannot excite electrons into the conduction band, so it has almost no free carriers: an insulator.\nSilicon's small gap lets some electrons cross at room temperature, so it conducts a little: a semiconductor.\nThe longest wavelengths are 1240/5.4 ≈ 230 nm (ultraviolet) for diamond and 1240/1.1 ≈ 1130 nm (infrared) for silicon."
    },
    {
      "id": "energy-bands.p-eb-explain",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Using the band picture, explain what happens when (a) a semiconductor is heated, (b) light of photon energy greater than E_g falls on it, (c) light with photon energy less than E_g falls on it. For silicon (E_g = 1.1 eV), find the threshold wavelength.",
      "modelAnswer": "(a) Heating gives some valence electrons enough energy to cross the gap into the conduction band, creating electron–hole pairs and increasing the conductivity.\n(b) A photon with energy greater than E_g can lift an electron from the valence band to the conduction band, creating an electron–hole pair and increasing conduction.\n(c) A photon with energy less than E_g cannot lift an electron across the gap, so it isn't absorbed in this way and the conductivity is unchanged.\nThe threshold wavelength for silicon is λ = hc/E_g = 1240/1.1 ≈ 1130 nm.\nSo visible light (400–700 nm) can create electron–hole pairs in silicon, which is why silicon solar cells work."
    },
    {
      "id": "energy-bands.p-conduction-0",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "At 0 K, an intrinsic semiconductor behaves like",
      "options": [
        {
          "text": "a superconductor",
          "feedback": "It insulates."
        },
        {
          "text": "a conductor",
          "feedback": "No free carriers at 0 K."
        },
        {
          "text": "an insulator",
          "correct": true,
          "feedback": "Empty conduction band."
        },
        {
          "text": "an n-type semiconductor",
          "feedback": "It's intrinsic."
        }
      ]
    },
    {
      "id": "energy-bands.p-photo-ge",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Can light of wavelength 2000 nm create electron–hole pairs in germanium (E_g = 0.7 eV)? Show your working. ($hc = 1240$ eV nm)",
      "modelAnswer": "The photon energy is 1240/2000 = 0.62 eV.\nThis is less than the 0.7 eV gap, so it cannot create electron–hole pairs in germanium."
    },
    {
      "id": "energy-bands.p-case-solar",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A silicon solar cell (E_g = 1.1 eV) and a cadmium sulphide sensor (E_g = 2.4 eV) are lit with red light (700 nm), green light (530 nm) and infrared (1500 nm). ($hc = 1240$ eV nm)",
      "parts": [
        {
          "kind": "mcq",
          "id": "energy-bands.p-case-solar-1",
          "question": "The photon energy of red light is about",
          "options": [
            {
              "text": "0.83 eV",
              "feedback": "That's the infrared."
            },
            {
              "text": "700 eV",
              "feedback": "Divide 1240 by 700."
            },
            {
              "text": "2.34 eV",
              "feedback": "That's green."
            },
            {
              "text": "1.77 eV",
              "correct": true,
              "feedback": "1240/700."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "energy-bands.p-case-solar-2",
          "question": "Which light can create carriers in silicon?",
          "options": [
            {
              "text": "all three",
              "feedback": "Infrared at 1500 nm has only 0.83 eV."
            },
            {
              "text": "only green",
              "feedback": "Red's 1.77 eV also exceeds 1.1 eV."
            },
            {
              "text": "none",
              "feedback": "Visible photons exceed 1.1 eV."
            },
            {
              "text": "red and green, but not the infrared",
              "correct": true,
              "feedback": "1.77 and 2.34 eV exceed 1.1; 0.83 eV doesn't."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "energy-bands.p-case-solar-3",
          "question": "Which light can create carriers in cadmium sulphide?",
          "options": [
            {
              "text": "none of these three",
              "correct": true,
              "feedback": "All are below 2.4 eV (green is 2.34 eV)."
            },
            {
              "text": "green only",
              "feedback": "2.34 eV is just below 2.4 eV."
            },
            {
              "text": "all three",
              "feedback": "None reach 2.4 eV."
            },
            {
              "text": "red and green",
              "feedback": "Both are below 2.4 eV."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "energy-bands.p-case-solar-4",
          "question": "The longest wavelength CdS can respond to is about",
          "options": [
            {
              "text": "517 nm",
              "correct": true,
              "feedback": "1240/2.4."
            },
            {
              "text": "1130 nm",
              "feedback": "That's silicon."
            },
            {
              "text": "700 nm",
              "feedback": "1240/2.4 ≈ 517 nm."
            },
            {
              "text": "2400 nm",
              "feedback": "Divide 1240 by 2.4."
            }
          ]
        }
      ]
    },
    {
      "id": "energy-bands.p-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Classify solids by resistivity and energy gap. Explain why the resistance of a metal rises but that of a semiconductor falls when heated, and why diamond is a good insulator.",
      "modelAnswer": "Metals have resistivity about 10⁻² to 10⁻⁸ Ω m, semiconductors 10⁻⁵ to 10⁶ Ω m and insulators 10¹¹ to 10¹⁹ Ω m.\nIn metals the bands overlap or the conduction band is partly filled (no gap); semiconductors have a small gap (< 3 eV); insulators a large gap (> 3 eV).\nIn a metal the number of free electrons is fixed; heating makes the ions vibrate more, so electrons collide more often and the resistance rises.\nIn a semiconductor heating excites many more electrons across the small gap, so the number of carriers rises sharply and the resistance falls.\nDiamond's gap is about 5.4 eV, far more than thermal energies at room temperature, so almost no electrons reach the conduction band: a good insulator."
    },
  ],
  // practice-bank:end
};
