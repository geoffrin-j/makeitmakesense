import type { Topic } from "../../schema";
import { ar } from "../shared";

export const einsteinEquation: Topic = {
  id: "einstein-equation",
  title: "Einstein's photoelectric equation",
  summary: "One photon, one electron: part of the photon's energy pays the work function, the rest is kinetic energy. That single idea explains every observation.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Each photon of a beam carries 3.5 eV. It hits sodium, whose work function is 2.75 eV."],
      question: {
        kind: "mcq",
        id: "einstein-equation.leftover",
        question: "What is the most kinetic energy a freed electron can have?",
        options: [
          { text: "0.75 eV", correct: true, feedback: "Yes. 2.75 eV pays for the escape; at most 0.75 eV is left as kinetic energy." },
          { text: "3.5 eV", feedback: "Some of the photon's energy is used up overcoming the work function." },
          { text: "6.25 eV", feedback: "The work function is subtracted, not added." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Einstein's photoelectric equation",
      statement:
        "Light consists of quanta (photons) of energy $h\\nu$. A photon is absorbed by one electron. The electron uses at least the work function $\\phi_0$ to escape; the most energetic electrons (from the surface) keep the rest as kinetic energy. With $\\phi_0 = h\\nu_0$ and $K_{max} = eV_0$:",
      formula: "K_{max} = h\\nu - \\phi_0, \\qquad eV_0 = h\\nu - \\phi_0",
    },
    {
      type: "chat",
      messages: [
        "Now every observation falls into place. $K_{max}$ depends on ν, not intensity. If $h\\nu < \\phi_0$, no electron can escape: threshold $\\nu_0 = \\phi_0/h$. Absorption by one electron is instant.",
        "More intense light means **more photons per second**, so more electrons per second: a larger current, but the same $K_{max}$.",
      ],
    },
    {
      type: "derivation",
      title: "Stopping potential against frequency",
      steps: [
        "Einstein's equation: $eV_0 = h\\nu - \\phi_0$.",
        "Divide by e: $V_0 = \\frac{h}{e}\\nu - \\frac{\\phi_0}{e}$.",
        "This is a straight line in $V_0$ against ν with slope $\\frac{h}{e}$, the same for every metal.",
        "It cuts the ν axis ($V_0 = 0$) at $\\nu_0 = \\phi_0/h$, the threshold frequency, and the $V_0$ axis at $-\\phi_0/e$.",
        "Millikan's measurements of this slope gave Planck's constant, confirming Einstein's equation.",
      ],
      result: "V_0 = \\frac{h}{e}\\nu - \\frac{\\phi_0}{e}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "einstein-equation.slope",
        question: "What does the slope of a V₀–ν graph equal?",
        options: [
          { text: "h/e", correct: true, feedback: "Yes. About 4.1 × 10⁻¹⁵ V s, the same for every metal." },
          { text: "φ₀/e", feedback: "That's the size of the intercept on the V₀ axis." },
          { text: "ν₀", feedback: "That's the intercept on the frequency axis." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Light of wavelength 600 nm doesn't eject electrons from a metal, but 400 nm light does."],
      question: {
        kind: "mcq",
        id: "einstein-equation.shorter",
        question: "What can you say about the metal's work function?",
        options: [
          {
            text: "It lies between the photon energies of 600 nm and 400 nm light (about 2.07 eV and 3.1 eV)",
            correct: true,
            feedback: "Yes. E = hc/λ: 600 nm gives about 2.07 eV, too little; 400 nm gives about 3.1 eV, enough.",
          },
          { text: "It is below 2 eV", feedback: "Then 600 nm (2.07 eV) photons would work." },
          { text: "It is above 3.1 eV", feedback: "Then 400 nm photons wouldn't work either." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Light of wavelength 400 nm falls on potassium (work function 2.30 eV). Find the maximum kinetic energy of the photoelectrons and the stopping potential. ($hc = 1240$ eV nm)",
      steps: [
        "Photon energy: $E = \\frac{hc}{\\lambda} = \\frac{1240}{400}$ $= 3.10$ eV.",
        "$K_{max} = E - \\phi_0 = 3.10 - 2.30$ $= 0.80$ eV.",
        "$V_0 = K_{max}/e$ $= 0.80$ V.",
      ],
      answer: "K_max = 0.80 eV; stopping potential 0.80 V.",
    },
    {
      type: "explain-it",
      id: "einstein-equation.explain",
      prompt: "Use Einstein's photoelectric equation to explain why the maximum kinetic energy of photoelectrons is independent of intensity but increases with frequency.",
      modelAnswer:
        "Einstein's equation is K_max = hν − φ₀. Each electron absorbs a single photon of energy hν, so the energy available to one electron depends only on the frequency of the light. The work function φ₀ is fixed for the metal, so K_max rises linearly with frequency. Increasing the intensity only increases the number of photons per second, which increases the number of electrons emitted (the current) but not the energy of each, so K_max is independent of intensity.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "einstein-equation.exam-write",
          question: "Write Einstein's photoelectric equation.",
          modelAnswer: "K_max = hν − φ₀ (or eV₀ = hν − φ₀), where φ₀ is the work function.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "einstein-equation.exam-ar-slope",
          question:
            "**Assertion (A):** The V₀–ν graphs for different metals are parallel straight lines.\n**Reason (R):** Their slope is h/e, which is the same for all metals.",
          options: ar(0, [
            "Correct. Only the intercept (threshold) depends on the metal.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "einstein-equation.exam-threshold",
          question: "The threshold frequency of a metal is 5.0 × 10¹⁴ Hz. Find its work function in eV. ($h = 6.63 \\times 10^{-34}$ J s)",
          modelAnswer: "φ₀ = hν₀ = 6.63 × 10⁻³⁴ × 5.0 × 10¹⁴ = 3.3 × 10⁻¹⁹ J.\nIn eV: 3.3 × 10⁻¹⁹/1.6 × 10⁻¹⁹ ≈ 2.07 eV.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "einstein-equation.exam-double",
          question: "Light of frequency 2ν₀ (twice the threshold) gives photoelectrons of maximum kinetic energy K. With frequency 3ν₀, the maximum kinetic energy is:",
          options: [
            { text: "2K", correct: true, feedback: "Yes. K = 2hν₀ − hν₀ = hν₀; then 3hν₀ − hν₀ = 2hν₀ = 2K." },
            { text: "3K/2", feedback: "Subtract the work function first: K = hν₀, new K = 2hν₀." },
            { text: "3K", feedback: "K_max = hν − hν₀, not proportional to ν." },
            { text: "K", feedback: "Higher frequency gives more energy." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "K_{max} = h\\nu - \\phi_0 = eV_0", note: "Einstein's photoelectric equation." },
        { tex: "\\phi_0 = h\\nu_0", note: "Work function and threshold frequency." },
        { tex: "V_0 = \\frac{h}{e}\\nu - \\frac{\\phi_0}{e}", note: "Straight line, slope h/e." },
        { tex: "E = \\frac{hc}{\\lambda} = \\frac{1240}{\\lambda\\ (\\text{nm})}\\ \\text{eV}", note: "Photon energy shortcut." },
      ],
      points: [
        "One photon is absorbed by one electron.",
        "Intensity → number of photons → current; frequency → K_max.",
        "Millikan's V₀–ν slope gave h, confirming the equation.",
      ],
      mistakes: ["Don't make K_max proportional to ν: subtract φ₀ first."],
      examTips: ["Use hc = 1240 eV nm for quick photon energies."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "einstein-equation.p-ar-freq",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The maximum kinetic energy of photoelectrons increases with the frequency of incident light.\n**Reason (R):** Einstein's equation gives K_max = hν − φ₀.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. K_max rises linearly with ν."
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
      "id": "einstein-equation.p-kmax-3",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Light of wavelength 300 nm falls on a metal of work function 2.5 eV. Find the photon energy, the maximum kinetic energy of the photoelectrons and the stopping potential. ($hc = 1240$ eV nm)",
      "modelAnswer": "The photon energy is E = 1240/300 ≈ 4.13 eV.\nThe maximum kinetic energy is K_max = E − φ₀ = 4.13 − 2.5 = 1.63 eV.\nThe stopping potential is V₀ = K_max/e = 1.63 V."
    },
    {
      "id": "einstein-equation.p-case-millikan",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Millikan measured the stopping potential V₀ for several frequencies ν of light on a metal and plotted V₀ against ν. He got a straight line that cut the ν axis at 5.0 × 10¹⁴ Hz. The figure shows the line.",
      "parts": [
        {
          "kind": "mcq",
          "id": "einstein-equation.p-case-millikan-1",
          "question": "The slope of the line equals",
          "options": [
            {
              "text": "h",
              "feedback": "Divide by e."
            },
            {
              "text": "φ₀",
              "feedback": "That's related to the intercept."
            },
            {
              "text": "h/e",
              "correct": true,
              "feedback": "From V₀ = (h/e)ν − φ₀/e."
            },
            {
              "text": "e/h",
              "feedback": "V₀ = (h/e)ν − φ₀/e."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "einstein-equation.p-case-millikan-2",
          "question": "The threshold frequency of the metal is",
          "options": [
            {
              "text": "zero",
              "feedback": "It's where the line meets the ν axis."
            },
            {
              "text": "5.0 × 10¹⁴ Hz",
              "correct": true,
              "feedback": "Where V₀ = 0."
            },
            {
              "text": "1.0 × 10¹⁵ Hz",
              "feedback": "Read the intercept: 5.0 × 10¹⁴ Hz."
            },
            {
              "text": "the slope",
              "feedback": "It's the intercept."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "einstein-equation.p-case-millikan-3",
          "question": "The work function is about",
          "options": [
            {
              "text": "5.0 eV",
              "feedback": "Multiply by h and convert to eV."
            },
            {
              "text": "4.14 eV",
              "feedback": "That's for 1.0 × 10¹⁵ Hz."
            },
            {
              "text": "2.07 eV",
              "correct": true,
              "feedback": "hν₀ = 6.63 × 10⁻³⁴ × 5 × 10¹⁴ J."
            },
            {
              "text": "0.5 eV",
              "feedback": "hν₀ = 3.3 × 10⁻¹⁹ J ≈ 2.07 eV."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "einstein-equation.p-case-millikan-4",
          "question": "For a different metal, the line would",
          "options": [
            {
              "text": "be the same line",
              "feedback": "Different φ₀, different intercept."
            },
            {
              "text": "have a different slope",
              "feedback": "The slope h/e is universal."
            },
            {
              "text": "be parallel, with a different intercept",
              "correct": true,
              "feedback": "Same slope h/e."
            },
            {
              "text": "pass through the origin",
              "feedback": "It cuts at that metal's ν₀."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Graph of stopping potential V₀ (V) against frequency ν (10¹⁴ Hz): a straight line starting on the ν axis at 5.0 and rising to about 2.1 V at 10.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "ν (10¹⁴ Hz)",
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
              "label": "V₀ (V)",
              "max": 2.5,
              "ticks": [
                0,
                1,
                2
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    5,
                    0
                  ],
                  [
                    10,
                    2.07
                  ]
                ]
              }
            ]
          }
        ]
      }
    },
    {
      "id": "einstein-equation.p-laws-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Write Einstein's photoelectric equation and use it to explain the laws of the photoelectric effect.",
      "modelAnswer": "Einstein's equation is K_max = hν − φ₀: a photon of energy hν is absorbed by one electron, which uses at least φ₀ to escape and keeps the rest as kinetic energy.\nIf hν < φ₀ no electron can escape, so there is a threshold frequency ν₀ = φ₀/h.\nK_max depends only on ν, and increases linearly with it, so it is independent of intensity.\nA more intense beam has more photons per second, so more electrons are emitted and the photocurrent is proportional to intensity.\nEach photon is absorbed in a single, instantaneous event, so there is no time lag even in dim light."
    },
    {
      "id": "einstein-equation.p-v0-2",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Photons of energy 4 eV fall on a metal of work function 2 eV. The stopping potential is",
      "options": [
        {
          "text": "6 V",
          "feedback": "Subtract, don't add."
        },
        {
          "text": "4 V",
          "feedback": "Subtract the work function."
        },
        {
          "text": "2 V",
          "correct": true,
          "feedback": "eV₀ = 4 − 2 eV."
        },
        {
          "text": "0.5 V",
          "feedback": "eV₀ = hν − φ₀."
        }
      ]
    },
    {
      "id": "einstein-equation.p-nu0",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A metal has a work function of 4.2 eV. Find its threshold frequency. ($h = 6.63 \\times 10^{-34}$ J s)",
      "modelAnswer": "ν₀ = φ₀/h = 4.2 × 1.6 × 10⁻¹⁹/(6.63 × 10⁻³⁴).\nSo ν₀ ≈ 1.0 × 10¹⁵ Hz (in the ultraviolet)."
    },
    {
      "id": "einstein-equation.p-find-phi",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Light of wavelength 400 nm gives a stopping potential of 1.5 V for a metal. Find the work function and the threshold wavelength. ($hc = 1240$ eV nm)",
      "modelAnswer": "The photon energy is 1240/400 = 3.1 eV.\nThe work function is φ₀ = hν − eV₀ = 3.1 − 1.5 = 1.6 eV.\nThe threshold wavelength is λ₀ = 1240/1.6 = 775 nm."
    },
    {
      "id": "einstein-equation.p-graph-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Starting from Einstein's equation, show that a graph of stopping potential against frequency is a straight line, and explain how h and φ₀ are found from it. What did Millikan's experiment establish?",
      "modelAnswer": "Einstein's equation is eV₀ = hν − φ₀.\nDividing by e gives V₀ = (h/e)ν − φ₀/e, a straight line in V₀ against ν.\nThe slope is h/e, so h = e × slope, and it is the same for every metal.\nThe line cuts the ν axis at the threshold frequency ν₀, giving φ₀ = hν₀ (and the V₀ intercept is −φ₀/e).\nMillikan's careful measurements gave straight lines whose slope matched Planck's constant, confirming Einstein's equation."
    },
    {
      "id": "einstein-equation.p-four-nu0",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Light of frequency 2ν₀ (ν₀ = threshold) gives photoelectrons of maximum kinetic energy K. Light of frequency 4ν₀ gives",
      "options": [
        {
          "text": "4K",
          "feedback": "K_max isn't proportional to ν."
        },
        {
          "text": "2K",
          "feedback": "Subtract the work function hν₀."
        },
        {
          "text": "K",
          "feedback": "Higher frequency, more energy."
        },
        {
          "text": "3K",
          "correct": true,
          "feedback": "K = hν₀; new K_max = 4hν₀ − hν₀ = 3hν₀."
        }
      ]
    },
    {
      "id": "einstein-equation.p-ar-range",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Photoelectrons from a metal have a range of kinetic energies, up to a maximum K_max.\n**Reason (R):** Electrons from below the surface lose some energy before escaping, so only surface electrons leave with K_max = hν − φ₀.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. The fastest electrons come from the surface."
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
      "id": "einstein-equation.p-two-lambdas",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A metal of work function 2.0 eV is lit first with 500 nm light and then with 300 nm light. Find K_max in each case and the ratio of the maximum speeds. ($hc = 1240$ eV nm)",
      "modelAnswer": "For 500 nm, E = 2.48 eV, so K_max = 2.48 − 2.0 = 0.48 eV.\nFor 300 nm, E = 4.13 eV, so K_max = 4.13 − 2.0 = 2.13 eV.\nSince v ∝ √K, the ratio of maximum speeds is √(2.13/0.48) ≈ 2.1."
    },
    {
      "id": "einstein-equation.p-case-data",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A student measures stopping potentials for a metal: ν = 6.0 × 10¹⁴ Hz, V₀ = 0.48 V; 7.0 × 10¹⁴ Hz, 0.90 V; 8.0 × 10¹⁴ Hz, 1.31 V; 9.0 × 10¹⁴ Hz, 1.72 V. (e = 1.6 × 10⁻¹⁹ C) The figure shows her results.",
      "parts": [
        {
          "kind": "mcq",
          "id": "einstein-equation.p-case-data-1",
          "question": "The slope of the V₀–ν graph is about",
          "options": [
            {
              "text": "4.1 × 10¹⁵ V s",
              "feedback": "Check the sign of the power."
            },
            {
              "text": "2.4 × 10¹⁴ V s",
              "feedback": "That's the inverse."
            },
            {
              "text": "0.41 V s",
              "feedback": "Per 10¹⁴ Hz: divide by 10¹⁴."
            },
            {
              "text": "4.1 × 10⁻¹⁵ V s",
              "correct": true,
              "feedback": "≈ 0.41 V per 10¹⁴ Hz."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "einstein-equation.p-case-data-2",
          "question": "From the slope, Planck's constant is about",
          "options": [
            {
              "text": "2.6 × 10⁻³⁴ J s",
              "feedback": "4.1 × 10⁻¹⁵ × 1.6 × 10⁻¹⁹."
            },
            {
              "text": "6.6 × 10⁻³⁴ eV s",
              "feedback": "In J s: multiply by e."
            },
            {
              "text": "6.6 × 10⁻³⁴ J s",
              "correct": true,
              "feedback": "h = e × slope."
            },
            {
              "text": "4.1 × 10⁻¹⁵ J s",
              "feedback": "Multiply the slope by e."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "einstein-equation.p-case-data-3",
          "question": "The threshold frequency is about",
          "options": [
            {
              "text": "9.0 × 10¹⁴ Hz",
              "feedback": "That's the highest data point."
            },
            {
              "text": "zero",
              "feedback": "The line meets the axis above zero."
            },
            {
              "text": "4.8 × 10¹⁴ Hz",
              "correct": true,
              "feedback": "Extrapolate to V₀ = 0: 6.0 − 0.48/0.41."
            },
            {
              "text": "6.0 × 10¹⁴ Hz",
              "feedback": "V₀ is still positive there."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "einstein-equation.p-case-data-4",
          "question": "The work function is about",
          "options": [
            {
              "text": "0.48 eV",
              "feedback": "That's V₀ at 6 × 10¹⁴ Hz."
            },
            {
              "text": "1.0 eV",
              "feedback": "hν₀ ≈ 2.0 eV."
            },
            {
              "text": "4.8 eV",
              "feedback": "Multiply ν₀ by h in eV s."
            },
            {
              "text": "2.0 eV",
              "correct": true,
              "feedback": "hν₀ ≈ 4.14 × 10⁻¹⁵ × 4.8 × 10¹⁴ eV."
            }
          ]
        }
      ],
      "figure": {
        "alt": "The student's four points plotted as V₀ (V) against ν (10¹⁴ Hz), with a straight line through them: (6.0, 0.48), (7.0, 0.90), (8.0, 1.31), (9.0, 1.72).",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "ν (10¹⁴ Hz)",
              "max": 10,
              "ticks": [
                4,
                6,
                8,
                10
              ],
              "min": 4
            },
            "y": {
              "label": "V₀ (V)",
              "max": 2,
              "ticks": [
                0,
                0.5,
                1.0,
                1.5,
                2.0
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    4.85,
                    0
                  ],
                  [
                    9.5,
                    1.93
                  ]
                ]
              }
            ],
            "labels": [
              {
                "at": [
                  6,
                  0.48
                ],
                "text": "",
                "dot": true
              },
              {
                "at": [
                  7,
                  0.9
                ],
                "text": "",
                "dot": true
              },
              {
                "at": [
                  8,
                  1.31
                ],
                "text": "",
                "dot": true
              },
              {
                "at": [
                  9,
                  1.72
                ],
                "text": "",
                "dot": true
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
