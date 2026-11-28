import type { Topic } from "../../schema";
import { ar } from "../shared";

export const youngsExperiment: Topic = {
  id: "youngs-experiment",
  title: "Young's double-slit experiment",
  summary: "Thomas Young split one beam of light into two and got stripes of darkness. Light plus light made dark: light is a wave.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Young lit a pinhole, then let its light fall on two more pinholes very close together. On a screen beyond, he saw alternate bright and dark bands."],
      question: {
        kind: "mcq",
        id: "youngs-experiment.why-one",
        question: "Why did he light the two pinholes from a single source, rather than with two lamps?",
        options: [
          {
            text: "So both pinholes carried waves from the same source, locked in phase: coherent",
            correct: true,
            feedback: "Yes. Any phase jump in the source shows up equally at both pinholes, so their phase difference stays fixed.",
          },
          { text: "To make the light brighter", feedback: "It actually makes it dimmer. The point is coherence." },
          { text: "Because two lamps would be too hot", feedback: "Two lamps would be incoherent: no steady fringes." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Let the slits S₁ and S₂ be a distance $d$ apart, with a screen at distance $D$ (much larger than $d$). Consider a point P on the screen at height $x$ above the centre O.",
        "Path difference: $S_2P^2 - S_1P^2 = \\left[D^2 + \\left(x + \\frac d2\\right)^2\\right] - \\left[D^2 + \\left(x - \\frac d2\\right)^2\\right] = 2xd$.",
      ],
    },
    {
      type: "derivation",
      title: "Positions of bright and dark fringes",
      steps: [
        "$S_2P^2 - S_1P^2 = 2xd$, so $(S_2P - S_1P)(S_2P + S_1P) = 2xd$.",
        "For $x, d \\ll D$: $S_2P + S_1P \\approx 2D$, so the path difference is $S_2P - S_1P \\approx \\frac{xd}{D}$.",
        "Bright fringe (constructive): $\\frac{xd}{D} = n\\lambda$, so $x_n = \\frac{n\\lambda D}{d}$, $n = 0, \\pm1, \\pm2, \\dots$",
        "Dark fringe (destructive): $\\frac{xd}{D} = \\left(n + \\frac12\\right)\\lambda$, so $x_n = \\left(n + \\frac12\\right)\\frac{\\lambda D}{d}$.",
        "The centre (x = 0) has zero path difference: it is always bright (the central maximum).",
      ],
      result: "x_n = \\frac{n\\lambda D}{d}\\ (\\text{bright}), \\qquad x_n = \\left(n + \\tfrac12\\right)\\frac{\\lambda D}{d}\\ (\\text{dark})",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "youngs-experiment.centre",
        question: "What is at the centre of the screen, equidistant from both slits?",
        options: [
          { text: "A bright fringe", correct: true, feedback: "Yes. Zero path difference: constructive interference." },
          { text: "A dark fringe", feedback: "Zero path difference means the waves arrive in phase: bright." },
          { text: "It depends on the wavelength", feedback: "Path difference is zero for every wavelength: always bright." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Conditions for a good interference pattern",
      statement:
        "The two sources must be **coherent** (derived from one source), of the same frequency and of nearly equal amplitude (for good contrast). The slits must be narrow and close together ($d$ small), and the screen far away ($D \\gg d$).",
    },
    {
      type: "trap",
      messages: ["One of the two slits is covered with a sheet of red cellophane and the other with blue cellophane, and white light is used."],
      question: {
        kind: "mcq",
        id: "youngs-experiment.filters",
        question: "What appears on the screen?",
        options: [
          {
            text: "No interference fringes: the two slits now pass different frequencies, which can't interfere steadily",
            correct: true,
            feedback: "Yes. Red and blue light have different frequencies, so their phase difference changes all the time. The screen is just evenly lit (purple).",
          },
          { text: "Red and blue fringes side by side", feedback: "Each colour comes through only one slit, so neither has a partner to interfere with." },
          { text: "Purple fringes", feedback: "Different frequencies aren't coherent: no steady fringes." },
        ],
      },
    },
    {
      type: "worked",
      problem: "In a double-slit experiment, d = 0.30 mm, D = 1.2 m and λ = 600 nm. Find the distance of (a) the third bright fringe and (b) the second dark fringe from the centre.",
      steps: [
        "$\\frac{\\lambda D}{d} = \\frac{600 \\times 10^{-9} \\times 1.2}{0.30 \\times 10^{-3}}$ $= 2.4 \\times 10^{-3}$ m = 2.4 mm.",
        "(a) Third bright fringe: $x_3 = 3 \\times 2.4$ $= 7.2$ mm.",
        "(b) Second dark fringe: $n = 1$ in $(n + \\frac12)$: $x = 1.5 \\times 2.4$ $= 3.6$ mm.",
      ],
      answer: "(a) 7.2 mm; (b) 3.6 mm from the centre.",
    },
    {
      type: "explain-it",
      id: "youngs-experiment.explain-coherence",
      prompt: "Explain how Young obtained two coherent sources and why this is essential for seeing interference fringes.",
      modelAnswer:
        "Young illuminated a single pinhole with a bright source and let light from it fall on two very close pinholes S₁ and S₂. Both receive light from the same original wavefront, so any sudden phase change in the source appears equally at S₁ and S₂, and their phase difference stays constant: they are coherent. Only coherent sources give a fixed pattern of constructive and destructive interference; with independent sources the pattern would change every 10⁻¹⁰ s or so and only uniform brightness would be seen.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "youngs-experiment.exam-path",
          question: "Write the path difference at a point x from the centre of the screen in Young's experiment.",
          modelAnswer: "Path difference = xd/D, where d is the slit separation and D the slit–screen distance.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "youngs-experiment.exam-ar-lamps",
          question:
            "**Assertion (A):** Young lit his two pinholes from a single source.\n**Reason (R):** Two independent sources of light are always coherent.",
          options: ar(2, [
            "R is false: independent sources are incoherent, which is exactly why Young used one source.",
            "R is false.",
            "Correct. A is true; R is false: independent sources change phase randomly, so they are incoherent.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "youngs-experiment.exam-derive",
          question: "Derive the expression for the position of the nth bright fringe in Young's double-slit experiment.",
          modelAnswer:
            "For a point P at x from the centre, S₂P² − S₁P² = 2xd, so (S₂P − S₁P)(S₂P + S₁P) = 2xd.\nWith S₂P + S₁P ≈ 2D for D ≫ x, d, the path difference is xd/D.\nFor a bright fringe xd/D = nλ, so x_n = nλD/d.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "youngs-experiment.exam-overlap",
          question: "Light of wavelengths 600 nm and 400 nm is used together. Counting from the centre, the first place where bright fringes of both coincide is the:",
          options: [
            { text: "2nd bright of 600 nm and 3rd bright of 400 nm", correct: true, feedback: "Yes. n₁ × 600 = n₂ × 400 first at 2 × 600 = 3 × 400 = 1200 nm." },
            { text: "1st bright of each", feedback: "600 ≠ 400: the first fringes don't coincide." },
            { text: "3rd bright of 600 nm and 2nd of 400 nm", feedback: "That gives 1800 vs 800: not equal." },
            { text: "They never coincide", feedback: "They coincide when n₁λ₁ = n₂λ₂." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "\\Delta = \\frac{xd}{D}", note: "Path difference at x from the centre." },
        { tex: "x_n = \\frac{n\\lambda D}{d}", note: "Bright fringes, n = 0, ±1, ±2…" },
        { tex: "x_n = \\left(n + \\tfrac12\\right)\\frac{\\lambda D}{d}", note: "Dark fringes." },
      ],
      points: [
        "Young: one source → pinhole → two pinholes, giving coherent sources.",
        "Centre always bright.",
        "Conditions: coherent, same frequency, similar amplitudes, d small, D ≫ d.",
        "Different-colour filters on the two slits destroy the fringes.",
      ],
      mistakes: ["Don't use two independent lamps.", "Don't forget the ½ for dark fringes."],
      examTips: ["State the approximation S₂P + S₁P ≈ 2D in the derivation."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "youngs-experiment.p-conditions",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State two conditions necessary for a sustained interference pattern.",
      "modelAnswer": "The two sources must be coherent, keeping a constant phase difference (usually derived from a single source).\nThey must emit light of the same frequency, preferably with nearly equal amplitudes so the dark fringes are dark."
    },
    {
      "id": "youngs-experiment.p-positions",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "In Young's experiment, λ = 500 nm, d = 0.25 mm and D = 1.0 m. Find the distances from the centre of the second bright fringe and of the third dark fringe.",
      "modelAnswer": "λD/d = 500 × 10⁻⁹ × 1.0/(0.25 × 10⁻³) = 2.0 × 10⁻³ m = 2.0 mm.\nThe second bright fringe is at x = 2 × 2.0 = 4.0 mm.\nThe third dark fringe has n = 2 in (n + ½)λD/d, so x = 2.5 × 2.0 = 5.0 mm."
    },
    {
      "id": "youngs-experiment.p-case-young",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "In 1801 Thomas Young passed light through a pinhole and then through two closely spaced pinholes. On a screen he saw alternate bright and dark bands, proving that light behaves as a wave.",
      "parts": [
        {
          "kind": "mcq",
          "id": "youngs-experiment.p-case-young-1",
          "question": "The two pinholes act as",
          "options": [
            {
              "text": "mirrors",
              "feedback": "They are sources of waves."
            },
            {
              "text": "sources of different frequency",
              "feedback": "Same source, same frequency."
            },
            {
              "text": "incoherent sources",
              "feedback": "They share one source, so their phases are locked."
            },
            {
              "text": "coherent sources",
              "correct": true,
              "feedback": "Both are lit from one source."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "youngs-experiment.p-case-young-2",
          "question": "At the centre of the screen there is",
          "options": [
            {
              "text": "a dark fringe",
              "feedback": "Path difference is zero: constructive."
            },
            {
              "text": "no light",
              "feedback": "It's the central maximum."
            },
            {
              "text": "a bright fringe",
              "correct": true,
              "feedback": "Zero path difference."
            },
            {
              "text": "a coloured fringe",
              "feedback": "With monochromatic light, it's bright."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "youngs-experiment.p-case-young-3",
          "question": "Dark bands are where the path difference is",
          "options": [
            {
              "text": "a whole number of wavelengths",
              "feedback": "That's bright."
            },
            {
              "text": "exactly one wavelength",
              "feedback": "That's the first bright fringe."
            },
            {
              "text": "an odd number of half wavelengths",
              "correct": true,
              "feedback": "(n + ½)λ."
            },
            {
              "text": "zero",
              "feedback": "That's the central bright fringe."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "youngs-experiment.p-case-young-4",
          "question": "The experiment showed that light is",
          "options": [
            {
              "text": "a stream of particles only",
              "feedback": "Particles can't cancel to give darkness."
            },
            {
              "text": "a sound wave",
              "feedback": "Light is electromagnetic."
            },
            {
              "text": "a wave",
              "correct": true,
              "feedback": "Only waves can interfere and cancel."
            },
            {
              "text": "longitudinal",
              "feedback": "Interference doesn't show that; polarisation shows it's transverse."
            }
          ]
        }
      ]
    },
    {
      "id": "youngs-experiment.p-derive-beta",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe Young's double-slit experiment. Derive the expression for the fringe width.",
      "modelAnswer": "Light from one source passes through a pinhole and falls on two close, narrow slits S₁ and S₂, which act as coherent sources; bright and dark fringes appear on a distant screen.\nFor a point P at x from the centre, S₂P² − S₁P² = 2xd, where d is the slit separation.\nSince S₂P + S₁P ≈ 2D, the path difference is S₂P − S₁P = xd/D.\nFor bright fringes xd/D = nλ, so x_n = nλD/d.\nThe fringe width is β = x_{n+1} − x_n = λD/d (dark fringes have the same spacing)."
    },
    {
      "id": "youngs-experiment.p-ar-centre",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The centre of the screen in Young's experiment is bright.\n**Reason (R):** The path difference at the centre of the screen is λ/2.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: the path difference at the centre is zero."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false: λ/2 would make it dark."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "youngs-experiment.p-one-covered",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "In Young's experiment, one slit is covered with an opaque sheet. What happens to the pattern?",
      "modelAnswer": "The interference fringes disappear, because there are no longer two coherent sources.\nOnly the single-slit diffraction pattern of the open slit is seen: a broad bright central band with fainter bands on either side."
    },
    {
      "id": "youngs-experiment.p-case-two-colours",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A double-slit apparatus (d = 0.40 mm, D = 1.0 m) is lit with a mixture of red light (650 nm) and green light (520 nm).",
      "parts": [
        {
          "kind": "mcq",
          "id": "youngs-experiment.p-case-two-colours-1",
          "question": "The fringe width for red light is about",
          "options": [
            {
              "text": "1.3 mm",
              "feedback": "That's green."
            },
            {
              "text": "16 mm",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "1.6 mm",
              "correct": true,
              "feedback": "650 × 10⁻⁹ × 1.0/0.4 × 10⁻³ = 1.625 mm."
            },
            {
              "text": "0.16 mm",
              "feedback": "Check the powers of ten."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "youngs-experiment.p-case-two-colours-2",
          "question": "The fringe width for green light is",
          "options": [
            {
              "text": "1.3 mm",
              "correct": true,
              "feedback": "520 × 10⁻⁹/0.4 × 10⁻³."
            },
            {
              "text": "0.52 mm",
              "feedback": "Divide by d = 0.4 mm."
            },
            {
              "text": "2.6 mm",
              "feedback": "Check: 520 × 1/0.4 µm."
            },
            {
              "text": "1.6 mm",
              "feedback": "That's red."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "youngs-experiment.p-case-two-colours-3",
          "question": "The nearest point to the centre where bright fringes of both colours coincide is where",
          "options": [
            {
              "text": "the 5th red meets the 4th green",
              "feedback": "That's 3250 vs 2080."
            },
            {
              "text": "the 1st of each meet",
              "feedback": "650 ≠ 520."
            },
            {
              "text": "the 4th red bright fringe meets the 5th green bright fringe",
              "correct": true,
              "feedback": "4 × 650 = 5 × 520 = 2600 nm."
            },
            {
              "text": "they never coincide",
              "feedback": "They do at n₁λ₁ = n₂λ₂."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "youngs-experiment.p-case-two-colours-4",
          "question": "That point is at a distance of",
          "options": [
            {
              "text": "8.1 mm",
              "feedback": "That's 5 red fringes."
            },
            {
              "text": "5.2 mm",
              "feedback": "That's 4 green fringes."
            },
            {
              "text": "2.9 mm",
              "feedback": "That's one red plus one green width."
            },
            {
              "text": "6.5 mm",
              "correct": true,
              "feedback": "4 × 1.625 mm."
            }
          ]
        }
      ]
    },
    {
      "id": "youngs-experiment.p-coincide",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In Young's experiment, the 3rd bright fringe for an unknown wavelength coincides with the 4th bright fringe for 450 nm. The unknown wavelength is",
      "options": [
        {
          "text": "525 nm",
          "feedback": "3λ = 1800 nm."
        },
        {
          "text": "450 nm",
          "feedback": "Different orders: the wavelength differs."
        },
        {
          "text": "600 nm",
          "correct": true,
          "feedback": "3λ = 4 × 450."
        },
        {
          "text": "338 nm",
          "feedback": "Solve 3λ = 4 × 450."
        }
      ]
    },
    {
      "id": "youngs-experiment.p-narrow-close",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Why must the slits in Young's experiment be narrow and close together?",
      "modelAnswer": "Narrow slits make each act as a point-like source and spread (diffract) light widely, so the light from the two slits overlaps over a large region.\nClose slits (small d) give a fringe width β = λD/d large enough to see."
    },
    {
      "id": "youngs-experiment.p-changes",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What happens to the fringes in Young's experiment if (a) the source slit is made much wider, (b) monochromatic light is replaced by white light, (c) the separation of the two slits is increased?",
      "modelAnswer": "(a) With a much wider source slit, the two slits are no longer lit coherently, so the fringes become less sharp and eventually disappear.\n(b) With white light, the central fringe is white, a few coloured fringes appear on either side, and then the screen looks uniformly white.\n(c) Increasing the slit separation reduces the fringe width (β = λD/d), so the fringes come closer together."
    },
    {
      "id": "youngs-experiment.p-case-intensity-x",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "In Young's experiment each slit alone gives intensity I₀ on the screen. The fringe width is β. Consider points at distances 0, β/4, β/2 and β from the central fringe. The figure shows the intensity across the screen.",
      "parts": [
        {
          "kind": "mcq",
          "id": "youngs-experiment.p-case-intensity-x-1",
          "question": "At x = β/4, the phase difference is",
          "options": [
            {
              "text": "π",
              "feedback": "That's at β/2."
            },
            {
              "text": "2π",
              "feedback": "That's at β."
            },
            {
              "text": "π/2",
              "correct": true,
              "feedback": "x = β/4 gives a path difference of λ/4."
            },
            {
              "text": "π/4",
              "feedback": "Path difference λ/4 gives φ = π/2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "youngs-experiment.p-case-intensity-x-2",
          "question": "The intensity at x = β/4 is",
          "options": [
            {
              "text": "2I₀",
              "correct": true,
              "feedback": "4I₀cos²(π/4)."
            },
            {
              "text": "4I₀",
              "feedback": "That's at the bright fringes."
            },
            {
              "text": "I₀",
              "feedback": "cos²45° = ½: 4I₀ × ½."
            },
            {
              "text": "0",
              "feedback": "That's at β/2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "youngs-experiment.p-case-intensity-x-3",
          "question": "At x = β/2 the intensity is",
          "options": [
            {
              "text": "2I₀",
              "feedback": "Path difference λ/2: cancellation."
            },
            {
              "text": "0",
              "correct": true,
              "feedback": "Half a fringe width from the centre: the first dark fringe."
            },
            {
              "text": "4I₀",
              "feedback": "β/2 is a dark fringe."
            },
            {
              "text": "I₀",
              "feedback": "It's completely dark."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "youngs-experiment.p-case-intensity-x-4",
          "question": "The average intensity over the screen is",
          "options": [
            {
              "text": "I₀",
              "feedback": "Two sources each give I₀."
            },
            {
              "text": "4I₀",
              "feedback": "That's the maximum."
            },
            {
              "text": "0",
              "feedback": "Light isn't destroyed."
            },
            {
              "text": "2I₀",
              "correct": true,
              "feedback": "Energy is conserved: I₀ + I₀."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Graph of intensity (in units of I₀) against x/β from −1 to 1: a cos² pattern with maxima of 4 at x = 0 and x = ±β, and zeros at x = ±β/2.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "x/β",
              "max": 1,
              "ticks": [
                -1,
                -0.5,
                0,
                0.5,
                1
              ],
              "min": -1
            },
            "y": {
              "label": "I/I₀",
              "max": 4.4,
              "ticks": [
                0,
                1,
                2,
                3,
                4
              ]
            },
            "lines": [
              {
                "points": [
                  [
                    -1.0,
                    4.0
                  ],
                  [
                    -0.975,
                    3.975
                  ],
                  [
                    -0.95,
                    3.902
                  ],
                  [
                    -0.925,
                    3.782
                  ],
                  [
                    -0.9,
                    3.618
                  ],
                  [
                    -0.875,
                    3.414
                  ],
                  [
                    -0.85,
                    3.176
                  ],
                  [
                    -0.825,
                    2.908
                  ],
                  [
                    -0.8,
                    2.618
                  ],
                  [
                    -0.775,
                    2.313
                  ],
                  [
                    -0.75,
                    2.0
                  ],
                  [
                    -0.725,
                    1.687
                  ],
                  [
                    -0.7,
                    1.382
                  ],
                  [
                    -0.675,
                    1.092
                  ],
                  [
                    -0.65,
                    0.824
                  ],
                  [
                    -0.625,
                    0.586
                  ],
                  [
                    -0.6,
                    0.382
                  ],
                  [
                    -0.575,
                    0.218
                  ],
                  [
                    -0.55,
                    0.098
                  ],
                  [
                    -0.525,
                    0.025
                  ],
                  [
                    -0.5,
                    0.0
                  ],
                  [
                    -0.475,
                    0.025
                  ],
                  [
                    -0.45,
                    0.098
                  ],
                  [
                    -0.425,
                    0.218
                  ],
                  [
                    -0.4,
                    0.382
                  ],
                  [
                    -0.375,
                    0.586
                  ],
                  [
                    -0.35,
                    0.824
                  ],
                  [
                    -0.325,
                    1.092
                  ],
                  [
                    -0.3,
                    1.382
                  ],
                  [
                    -0.275,
                    1.687
                  ],
                  [
                    -0.25,
                    2.0
                  ],
                  [
                    -0.225,
                    2.313
                  ],
                  [
                    -0.2,
                    2.618
                  ],
                  [
                    -0.175,
                    2.908
                  ],
                  [
                    -0.15,
                    3.176
                  ],
                  [
                    -0.125,
                    3.414
                  ],
                  [
                    -0.1,
                    3.618
                  ],
                  [
                    -0.075,
                    3.782
                  ],
                  [
                    -0.05,
                    3.902
                  ],
                  [
                    -0.025,
                    3.975
                  ],
                  [
                    0.0,
                    4.0
                  ],
                  [
                    0.025,
                    3.975
                  ],
                  [
                    0.05,
                    3.902
                  ],
                  [
                    0.075,
                    3.782
                  ],
                  [
                    0.1,
                    3.618
                  ],
                  [
                    0.125,
                    3.414
                  ],
                  [
                    0.15,
                    3.176
                  ],
                  [
                    0.175,
                    2.908
                  ],
                  [
                    0.2,
                    2.618
                  ],
                  [
                    0.225,
                    2.313
                  ],
                  [
                    0.25,
                    2.0
                  ],
                  [
                    0.275,
                    1.687
                  ],
                  [
                    0.3,
                    1.382
                  ],
                  [
                    0.325,
                    1.092
                  ],
                  [
                    0.35,
                    0.824
                  ],
                  [
                    0.375,
                    0.586
                  ],
                  [
                    0.4,
                    0.382
                  ],
                  [
                    0.425,
                    0.218
                  ],
                  [
                    0.45,
                    0.098
                  ],
                  [
                    0.475,
                    0.025
                  ],
                  [
                    0.5,
                    0.0
                  ],
                  [
                    0.525,
                    0.025
                  ],
                  [
                    0.55,
                    0.098
                  ],
                  [
                    0.575,
                    0.218
                  ],
                  [
                    0.6,
                    0.382
                  ],
                  [
                    0.625,
                    0.586
                  ],
                  [
                    0.65,
                    0.824
                  ],
                  [
                    0.675,
                    1.092
                  ],
                  [
                    0.7,
                    1.382
                  ],
                  [
                    0.725,
                    1.687
                  ],
                  [
                    0.75,
                    2.0
                  ],
                  [
                    0.775,
                    2.313
                  ],
                  [
                    0.8,
                    2.618
                  ],
                  [
                    0.825,
                    2.908
                  ],
                  [
                    0.85,
                    3.176
                  ],
                  [
                    0.875,
                    3.414
                  ],
                  [
                    0.9,
                    3.618
                  ],
                  [
                    0.925,
                    3.782
                  ],
                  [
                    0.95,
                    3.902
                  ],
                  [
                    0.975,
                    3.975
                  ],
                  [
                    1.0,
                    4.0
                  ]
                ],
                "smooth": true
              }
            ]
          }
        ]
      }
    },
    {
      "id": "youngs-experiment.p-young-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Derive the positions of bright and dark fringes in Young's experiment. Light containing 600 nm and 450 nm is used with d = 0.30 mm and D = 1.5 m: find the fringe widths and the least distance from the centre where bright fringes of both coincide.",
      "modelAnswer": "For a point at x from the centre, S₂P² − S₁P² = 2xd and S₂P + S₁P ≈ 2D, so the path difference is xd/D.\nBright fringes are at x = nλD/d and dark fringes at x = (n + ½)λD/d.\nFor 600 nm, β = 600 × 10⁻⁹ × 1.5/(0.30 × 10⁻³) = 3.0 mm; for 450 nm, β = 2.25 mm.\nBright fringes coincide when n₁ × 600 = n₂ × 450, first at n₁ = 3 and n₂ = 4.\nThat point is at 3 × 3.0 mm = 9.0 mm from the centre."
    },
  ],
  // practice-bank:end
};
