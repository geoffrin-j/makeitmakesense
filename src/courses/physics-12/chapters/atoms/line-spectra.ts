import type { Topic } from "../../schema";
import { ar } from "../shared";

export const lineSpectra: Topic = {
  id: "line-spectra",
  title: "The line spectra of the hydrogen atom",
  summary: "Each line in hydrogen's spectrum is one jump between two levels. Compute the jump, and you get the colour.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Hydrogen's brightest visible line is red, at 656 nm."],
      question: {
        kind: "mcq",
        id: "line-spectra.red",
        question: "Which jump produces it?",
        options: [
          {
            text: "From n = 3 to n = 2",
            correct: true,
            feedback: "Yes. E₃ − E₂ = −1.51 − (−3.40) = 1.89 eV, and λ = 1240/1.89 ≈ 656 nm.",
          },
          { text: "From n = 2 to n = 1", feedback: "That's 10.2 eV: λ ≈ 122 nm, in the ultraviolet." },
          { text: "From n = 1 to n = 3", feedback: "Going up absorbs energy. Emission is a jump down." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Emission and absorption lines",
      statement:
        "When an electron jumps from a higher level $n_i$ to a lower level $n_f$, it emits a photon with $h\\nu_{if} = E_{n_i} - E_{n_f}$. Since both n's are integers, only certain discrete frequencies appear: **emission lines**. An atom can also **absorb** a photon whose energy exactly matches a jump upwards, giving dark **absorption lines** at the same frequencies.",
      formula: "h\\nu = E_{n_i} - E_{n_f} = 13.6\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right)\\ \\text{eV}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "line-spectra.region",
        question: "All jumps ending at n = 1 give photons of at least 10.2 eV. In which region are those lines?",
        options: [
          { text: "Ultraviolet", correct: true, feedback: "Yes. 10.2 eV corresponds to about 122 nm." },
          { text: "Visible", feedback: "Visible photons are about 1.8–3.1 eV." },
          { text: "Infrared", feedback: "Infrared photons have less than about 1.8 eV." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Jumps ending at **n = 1** give ultraviolet lines; jumps ending at **n = 2** give the visible lines (and some near-ultraviolet); jumps ending at **n = 3** and higher give infrared lines.",
        "An atom excited to level n can drop back through different routes. From n = 4, for example, it can go 4→1 directly or 4→3→1 or 4→2→1, and so on. In a gas with very many atoms, all these lines appear at once.",
      ],
    },
    {
      type: "trap",
      messages: ["A sample of hydrogen atoms is excited to the n = 4 level."],
      question: {
        kind: "mcq",
        id: "line-spectra.count",
        question: "How many different spectral lines can they emit on returning to the ground state?",
        options: [
          { text: "6", correct: true, feedback: "Yes. Any pair from 4 levels: 4×3/2 = 6 (4→3, 4→2, 4→1, 3→2, 3→1, 2→1)." },
          { text: "3", feedback: "That's one atom following one route. Many atoms take every route." },
          { text: "4", feedback: "Count every possible pair of levels: n(n − 1)/2 = 6." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the wavelength of the photon emitted when the electron in hydrogen jumps from n = 4 to n = 2. Which region is it in? ($hc = 1240$ eV nm)",
      steps: [
        "$E_4 = -\\frac{13.6}{16} = -0.85$ eV; $E_2 = -3.40$ eV.",
        "$h\\nu = E_4 - E_2 = -0.85 + 3.40$ $= 2.55$ eV.",
        "$\\lambda = \\frac{1240}{2.55}$ $\\approx 486$ nm.",
      ],
      answer: "About 486 nm: blue-green, in the visible region.",
    },
    {
      type: "explain-it",
      id: "line-spectra.explain-discrete",
      prompt: "How does Bohr's model explain why hydrogen gives a line spectrum rather than a continuous one?",
      modelAnswer:
        "In Bohr's model the electron can exist only in stationary states with definite energies E_n = −13.6/n² eV. When it jumps from a higher level n_i to a lower level n_f, it emits a single photon of energy hν = E_ni − E_nf. Since n_i and n_f are whole numbers, only certain energy differences, and hence only certain frequencies, are possible. So the light emitted consists of discrete lines, not a continuous spread of wavelengths.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "line-spectra.exam-energy",
          question: "Write the energy of the photon emitted when an electron in hydrogen jumps from level n_i to level n_f.",
          modelAnswer: "hν = E_ni − E_nf = 13.6(1/n_f² − 1/n_i²) eV.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "line-spectra.exam-ar-uv",
          question:
            "**Assertion (A):** All lines produced by transitions to the ground state of hydrogen lie in the ultraviolet.\n**Reason (R):** All such transitions involve energies of at least 10.2 eV.",
          options: ar(0, [
            "Correct. 10.2 eV and above corresponds to 122 nm or less.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "line-spectra.exam-shortest",
          question: "Find the shortest wavelength that a hydrogen atom can emit, and the longest wavelength emitted in a jump to n = 1. ($hc = 1240$ eV nm)",
          modelAnswer: "The shortest wavelength comes from n = ∞ → 1: 13.6 eV, so λ = 1240/13.6 ≈ 91 nm.\nThe longest wavelength for a jump to n = 1 is from n = 2: 10.2 eV, so λ = 1240/10.2 ≈ 122 nm.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "line-spectra.exam-ratio",
          question: "The ratio of the energies of photons emitted in the 2→1 and 3→2 transitions of hydrogen is about:",
          options: [
            { text: "5.4", correct: true, feedback: "Yes. 10.2/1.89 ≈ 5.4." },
            { text: "2", feedback: "Compute: 10.2 eV and 1.89 eV." },
            { text: "1.5", feedback: "10.2/1.89 ≈ 5.4." },
            { text: "0.19", feedback: "That's the inverse." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "h\\nu = E_{n_i} - E_{n_f} = 13.6\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right)\\ \\text{eV}", note: "Emitted photon." },
        { tex: "\\lambda = \\frac{1240}{\\Delta E\\ (\\text{eV})}\\ \\text{nm}", note: "Wavelength from energy." },
        { tex: "N = \\frac{n(n-1)}{2}", note: "Number of lines from level n to the ground state (many atoms)." },
      ],
      points: [
        "To n = 1: ultraviolet (≥ 10.2 eV). To n = 2: visible (656, 486, 434, 410 nm). To n = 3 and above: infrared.",
        "3→2 gives 656 nm (red); 4→2 gives 486 nm (blue-green).",
        "Absorption lines occur at the same frequencies as emission lines.",
      ],
      mistakes: ["Don't count lines for one atom only: many atoms take every route."],
      examTips: ["Find each level's energy first, subtract, then convert to λ."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "line-spectra.p-red-line",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Find the energy and wavelength of the photon emitted when the electron in hydrogen jumps from n = 3 to n = 2. In which region does it lie? ($hc = 1240$ eV nm)",
      "modelAnswer": "E₃ = −1.51 eV and E₂ = −3.40 eV, so the photon energy is 3.40 − 1.51 = 1.89 eV.\nThe wavelength is λ = 1240/1.89 ≈ 656 nm.\nThis lies in the visible region (red)."
    },
    {
      "id": "line-spectra.p-spectrum-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Explain how Bohr's model accounts for the line spectrum of hydrogen. Find the wavelengths of the photons emitted in the transitions 2 → 1 and 4 → 2, and state their regions. ($hc = 1240$ eV nm)",
      "modelAnswer": "The electron can only have the energies E_n = −13.6/n² eV.\nWhen it jumps from n_i to a lower n_f it emits one photon of energy hν = E_ni − E_nf; only certain energy differences exist, so only certain wavelengths appear, giving lines.\nFor 2 → 1, the photon energy is 13.6 − 3.40 = 10.2 eV, so λ = 1240/10.2 ≈ 122 nm, in the ultraviolet.\nFor 4 → 2, the photon energy is 3.40 − 0.85 = 2.55 eV, so λ = 1240/2.55 ≈ 486 nm, in the visible (blue-green).\nAbsorption lines appear at the same wavelengths when atoms absorb photons and jump up."
    },
    {
      "id": "line-spectra.p-lines-4",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Hydrogen atoms are excited to n = 4. The number of different spectral lines they can emit is",
      "options": [
        {
          "text": "10",
          "feedback": "That's for n = 5."
        },
        {
          "text": "4",
          "feedback": "Count all pairs of levels."
        },
        {
          "text": "3",
          "feedback": "That's one atom's route."
        },
        {
          "text": "6",
          "correct": true,
          "feedback": "4 × 3/2."
        }
      ]
    },
    {
      "id": "line-spectra.p-ar-visible",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Transitions of hydrogen's electron that end on n = 2 produce its visible lines.\n**Reason (R):** Transitions that end on n = 2 involve energies of at least 10.2 eV.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: jumps to n = 2 involve at most 3.40 eV (10.2 eV is the smallest jump to n = 1)."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false: jumps to n = 2 release 1.89–3.40 eV, which is visible light."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "line-spectra.p-series-limit",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Find the shortest wavelength emitted by hydrogen in transitions ending at n = 2. ($hc = 1240$ eV nm)",
      "modelAnswer": "The shortest wavelength comes from the largest jump, n = ∞ → 2, with energy 0 − (−3.40) = 3.40 eV.\nSo λ = 1240/3.40 ≈ 365 nm, at the edge of the ultraviolet."
    },
    {
      "id": "line-spectra.p-case-transitions",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Hydrogen atoms in a discharge tube are excited to the n = 3 level. They return to the ground state, either directly or through n = 2. ($hc = 1240$ eV nm) The figure shows the levels involved.",
      "parts": [
        {
          "kind": "mcq",
          "id": "line-spectra.p-case-transitions-1",
          "question": "The number of different lines emitted is",
          "options": [
            {
              "text": "6",
              "feedback": "That's for n = 4."
            },
            {
              "text": "1",
              "feedback": "There are several routes."
            },
            {
              "text": "3",
              "correct": true,
              "feedback": "3→2, 3→1, 2→1."
            },
            {
              "text": "2",
              "feedback": "Count all pairs: three."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "line-spectra.p-case-transitions-2",
          "question": "The 3 → 1 photon has energy",
          "options": [
            {
              "text": "1.89 eV",
              "feedback": "That's 3→2."
            },
            {
              "text": "13.6 eV",
              "feedback": "That's ionisation."
            },
            {
              "text": "12.09 eV",
              "correct": true,
              "feedback": "−1.51 + 13.6."
            },
            {
              "text": "10.2 eV",
              "feedback": "That's 2→1."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "line-spectra.p-case-transitions-3",
          "question": "Its wavelength is about",
          "options": [
            {
              "text": "122 nm",
              "feedback": "That's 2→1."
            },
            {
              "text": "656 nm",
              "feedback": "That's 3→2."
            },
            {
              "text": "103 nm (ultraviolet)",
              "correct": true,
              "feedback": "1240/12.09."
            },
            {
              "text": "1240 nm",
              "feedback": "Divide by 12.09."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "line-spectra.p-case-transitions-4",
          "question": "The only visible line among them is",
          "options": [
            {
              "text": "none",
              "feedback": "3→2 is visible."
            },
            {
              "text": "3 → 2",
              "correct": true,
              "feedback": "1.89 eV: 656 nm, red."
            },
            {
              "text": "2 → 1",
              "feedback": "Ultraviolet."
            },
            {
              "text": "3 → 1",
              "feedback": "Ultraviolet."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Energy-level diagram for hydrogen: horizontal lines at −13.6 eV (n = 1), −3.4 eV (n = 2) and −1.51 eV (n = 3), and a dashed line at 0 eV (n = ∞).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "",
              "max": 1.25
            },
            "y": {
              "label": "E (eV)",
              "max": 1.5,
              "ticks": [
                -13.6,
                -3.4,
                0
              ],
              "min": -14.5
            },
            "lines": [
              {
                "points": [
                  [
                    0.15,
                    -13.6
                  ],
                  [
                    0.85,
                    -13.6
                  ]
                ]
              },
              {
                "points": [
                  [
                    0.15,
                    -3.4
                  ],
                  [
                    0.85,
                    -3.4
                  ]
                ]
              },
              {
                "points": [
                  [
                    0.15,
                    -1.51
                  ],
                  [
                    0.85,
                    -1.51
                  ]
                ]
              },
              {
                "points": [
                  [
                    0.15,
                    0
                  ],
                  [
                    0.85,
                    0
                  ]
                ],
                "dashed": true
              }
            ],
            "labels": [
              {
                "at": [
                  0.87,
                  -13.9
                ],
                "text": "n = 1"
              },
              {
                "at": [
                  0.87,
                  -3.6999999999999997
                ],
                "text": "n = 2"
              },
              {
                "at": [
                  0.87,
                  -1.81
                ],
                "text": "n = 3"
              },
              {
                "at": [
                  0.87,
                  0.6
                ],
                "text": "n = ∞"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "line-spectra.p-ratio",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The ratio of photon energies for the 2 → 1 and 3 → 2 transitions of hydrogen is about",
      "options": [
        {
          "text": "1.5",
          "feedback": "10.2/1.89 ≈ 5.4."
        },
        {
          "text": "2",
          "feedback": "Compute each energy."
        },
        {
          "text": "5.4",
          "correct": true,
          "feedback": "10.2/1.89."
        },
        {
          "text": "0.19",
          "feedback": "That's inverted."
        }
      ]
    },
    {
      "id": "line-spectra.p-ir",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Find the wavelength of the photon emitted in the 5 → 3 transition of hydrogen and state its region. ($hc = 1240$ eV nm)",
      "modelAnswer": "The photon energy is E₅ − E₃ = −0.544 + 1.51 ≈ 0.967 eV.\nSo λ = 1240/0.967 ≈ 1280 nm, in the infrared."
    },
    {
      "id": "line-spectra.p-case-visible",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The four visible lines of hydrogen have wavelengths 656 nm, 486 nm, 434 nm and 410 nm. All come from transitions that end on the same level. ($hc = 1240$ eV nm) The figure shows the lines.",
      "parts": [
        {
          "kind": "mcq",
          "id": "line-spectra.p-case-visible-1",
          "question": "The level they end on is",
          "options": [
            {
              "text": "n = 3",
              "feedback": "Those give infrared."
            },
            {
              "text": "n = 4",
              "feedback": "Those give infrared."
            },
            {
              "text": "n = 1",
              "feedback": "Those give ultraviolet."
            },
            {
              "text": "n = 2",
              "correct": true,
              "feedback": "Jumps to n = 2 give visible light."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "line-spectra.p-case-visible-2",
          "question": "The 656 nm line comes from",
          "options": [
            {
              "text": "4 → 2",
              "feedback": "That's 486 nm."
            },
            {
              "text": "3 → 2",
              "correct": true,
              "feedback": "1.89 eV."
            },
            {
              "text": "6 → 2",
              "feedback": "That's 410 nm."
            },
            {
              "text": "2 → 1",
              "feedback": "That's ultraviolet."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "line-spectra.p-case-visible-3",
          "question": "The 434 nm line comes from",
          "options": [
            {
              "text": "4 → 2",
              "feedback": "That's 486 nm."
            },
            {
              "text": "6 → 2",
              "feedback": "That's 410 nm."
            },
            {
              "text": "3 → 2",
              "feedback": "That's 656 nm."
            },
            {
              "text": "5 → 2",
              "correct": true,
              "feedback": "E₅ − E₂ = 2.86 eV; 1240/2.86 ≈ 434 nm."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "line-spectra.p-case-visible-4",
          "question": "As the upper level increases, these lines get",
          "options": [
            {
              "text": "redder",
              "feedback": "They shift towards violet."
            },
            {
              "text": "longer in wavelength",
              "feedback": "Higher levels give shorter λ."
            },
            {
              "text": "further apart",
              "feedback": "They crowd together."
            },
            {
              "text": "closer together, approaching 365 nm",
              "correct": true,
              "feedback": "The levels crowd towards 0 eV."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Line spectrum along a wavelength axis from 380 to 700 nm: four bright lines at 410, 434, 486 and 656 nm, closer together towards the short-wavelength end.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "λ (nm)",
              "max": 700,
              "ticks": [
                400,
                500,
                600,
                700
              ],
              "min": 380
            },
            "y": {
              "label": "",
              "max": 1.45
            },
            "lines": [
              {
                "points": [
                  [
                    656,
                    0
                  ],
                  [
                    656,
                    1
                  ]
                ]
              },
              {
                "points": [
                  [
                    486,
                    0
                  ],
                  [
                    486,
                    1
                  ]
                ]
              },
              {
                "points": [
                  [
                    434,
                    0
                  ],
                  [
                    434,
                    1
                  ]
                ]
              },
              {
                "points": [
                  [
                    410,
                    0
                  ],
                  [
                    410,
                    1
                  ]
                ]
              }
            ],
            "labels": [
              {
                "at": [
                  650,
                  1.08
                ],
                "text": "656"
              },
              {
                "at": [
                  480,
                  1.08
                ],
                "text": "486"
              },
              {
                "at": [
                  428,
                  1.08
                ],
                "text": "434"
              },
              {
                "at": [
                  404,
                  1.26
                ],
                "text": "410"
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
