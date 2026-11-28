import type { Topic } from "../../schema";
import { ar } from "../shared";

export const singleSlit: Topic = {
  id: "single-slit",
  title: "Diffraction at a single slit",
  summary: "Squint at a street light through two razor blades held close together: it spreads into bright and dark bands. One slit is enough.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Hold two razor blades edge to edge with a hair-thin gap and look through it at a distant bulb. You see a bright centre with fainter bands on either side."],
      question: {
        kind: "mcq",
        id: "single-slit.blades",
        question: "Why do bands appear with only one slit?",
        options: [
          {
            text: "Different parts of the slit act as sources whose waves interfere with each other",
            correct: true,
            feedback: "Yes. Every point of the wavefront in the slit is a secondary source. Adding their wavelets with their path differences gives the pattern: diffraction.",
          },
          { text: "The blades reflect light", feedback: "Reflection from the edges isn't the cause. It's the spreading and interference of waves from the gap." },
          { text: "It's an illusion of the eye", feedback: "The bands are real and can be photographed." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Diffraction** is the bending of waves round obstacles and the spreading of waves through openings. It's noticeable when the opening is comparable to the wavelength. Light's wavelength is tiny, so we rarely notice it, but it limits the sharpness of every microscope and telescope, and makes the colours on a CD.",
        "Let a parallel beam fall normally on a slit of width $a$. Consider light leaving at angle θ. The path difference between the two edges of the slit is $a\\sin\\theta \\approx a\\theta$.",
      ],
    },
    {
      type: "derivation",
      title: "Minima of single-slit diffraction",
      steps: [
        "At θ = 0 all parts of the slit are in phase: the central maximum.",
        "Suppose $a\\theta = \\lambda$. Divide the slit into two equal halves. Each point in the upper half has a partner in the lower half at distance $a/2$, with path difference $\\lambda/2$.",
        "Each pair cancels, so the whole slit gives zero intensity: a minimum at $\\theta = \\lambda/a$.",
        "For $a\\theta = n\\lambda$, divide the slit into $2n$ strips; neighbouring strips cancel in pairs, giving minima at $\\theta = \\frac{n\\lambda}{a}$, $n = \\pm1, \\pm2, \\dots$",
        "For $a\\theta = \\frac{3}{2}\\lambda$, divide into three thirds: two cancel, one third is left, giving a weak secondary maximum. Secondary maxima lie near $\\theta = \\left(n + \\frac12\\right)\\frac{\\lambda}{a}$ and get weaker with $n$.",
      ],
      result: "\\theta_{min} = \\frac{n\\lambda}{a}, \\quad n = \\pm1, \\pm2, \\dots",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "single-slit.narrower",
        question: "The slit is made narrower. The central bright band becomes:",
        options: [
          { text: "wider", correct: true, feedback: "Yes. The first minima are at θ = ±λ/a: smaller a, larger angle. The central maximum spans 2λ/a." },
          { text: "narrower", feedback: "θ = λ/a increases when a decreases." },
          { text: "unchanged", feedback: "The width depends on a." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Width of the central maximum",
      statement:
        "The central maximum lies between the first minima at $\\theta = \\pm\\lambda/a$, so its angular width is $2\\lambda/a$. On a screen at distance D its linear width is $2\\lambda D/a$, twice the width of the other (secondary) bands.",
      formula: "\\text{angular width} = \\frac{2\\lambda}{a}, \\quad \\text{linear width} = \\frac{2\\lambda D}{a}",
    },
    {
      type: "chat",
      messages: [
        "How does this differ from double-slit interference? In Young's pattern the fringes are **equally wide and equally bright** (ideally), and the centre has neighbours as bright as itself. In single-slit diffraction the **central maximum is twice as wide** and much brighter, and the secondary maxima get rapidly weaker.",
        "In fact the double-slit pattern on a real screen is the double-slit interference pattern inside the single-slit diffraction envelope of each slit.",
      ],
    },
    {
      type: "trap",
      messages: ["In Young's experiment, bright fringes are at θ = nλ/d. In single-slit diffraction, θ = nλ/a gives…"],
      question: {
        kind: "mcq",
        id: "single-slit.minima",
        question: "What does θ = nλ/a mark for a single slit?",
        options: [
          { text: "Dark points (minima)", correct: true, feedback: "Yes. Same-looking formula, opposite meaning: for a single slit, aθ = nλ makes the slit's halves (or strips) cancel." },
          { text: "Bright points (maxima)", feedback: "That's double-slit interference. For a single slit, nλ path difference across the slit gives zero intensity." },
          { text: "The edges of the slit", feedback: "It gives the directions of the minima." },
        ],
      },
    },
    {
      type: "visual",
      visual: "single-slit",
      caption: "Make the slit narrower. What happens to the central maximum? Try a different colour.",
    },
    {
      type: "worked",
      problem: "Light of wavelength 600 nm falls on a slit 0.20 mm wide. Find the width of the central maximum on a screen 2.0 m away.",
      steps: [
        "First minima at $\\theta = \\pm\\frac{\\lambda}{a} = \\pm\\frac{600 \\times 10^{-9}}{0.20 \\times 10^{-3}}$ $= \\pm 3.0 \\times 10^{-3}$ rad.",
        "Width on the screen: $2\\theta D = 2 \\times 3.0 \\times 10^{-3} \\times 2.0$ $= 1.2 \\times 10^{-2}$ m.",
      ],
      answer: "1.2 cm.",
    },
    {
      type: "explain-it",
      id: "single-slit.explain-difference",
      prompt: "Give two differences between the interference pattern of Young's double slit and the diffraction pattern of a single slit.",
      modelAnswer:
        "In Young's double-slit pattern, all the bright fringes have (ideally) equal width and equal intensity, while in single-slit diffraction the central maximum is twice as wide as the other bands. In the double-slit pattern the bright fringes are equally bright, while in single-slit diffraction the intensity of the secondary maxima falls off rapidly away from the very bright central maximum. Also, the double-slit pattern comes from two coherent sources, whereas diffraction comes from wavelets from all points of a single wavefront.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "single-slit.exam-condition",
          question: "Write the condition for the first minimum in single-slit diffraction.",
          modelAnswer: "a sin θ = λ (θ ≈ λ/a), where a is the slit width.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "single-slit.exam-ar-everyday",
          question:
            "**Assertion (A):** Diffraction of light is not commonly noticed in everyday life.\n**Reason (R):** The wavelength of light is much smaller than the size of most everyday obstacles and openings.",
          options: ar(0, [
            "Correct. Diffraction is marked only when openings are comparable to λ.",
            "R is the reason.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "single-slit.exam-explain",
          question: "Explain why the intensity is zero at θ = λ/a in single-slit diffraction.",
          modelAnswer:
            "At θ = λ/a, the path difference between the two edges of the slit is λ.\nDivide the slit into two halves: each point in one half has a partner in the other half a/2 away, with path difference λ/2.\nTheir wavelets arrive out of phase and cancel in pairs, so the total intensity is zero.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "single-slit.exam-a",
          question: "The first minimum of a single-slit pattern for light of 500 nm is at 30°. The slit width is:",
          options: [
            { text: "1.0 µm", correct: true, feedback: "Yes. a sin 30° = λ, so a = 500 nm/0.5." },
            { text: "0.25 µm", feedback: "Divide by sin 30° = 0.5, don't multiply." },
            { text: "500 nm", feedback: "That would put the first minimum at 90°." },
            { text: "2.0 µm", feedback: "a = λ/sin θ = 500/0.5 nm." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Diffraction", meaning: "The bending of waves round obstacles and their spreading through openings, noticeable when the size is comparable to the wavelength." }],
      formulas: [
        { tex: "a\\sin\\theta = n\\lambda", note: "Minima, n = ±1, ±2…" },
        { tex: "\\theta \\approx \\left(n + \\tfrac12\\right)\\frac{\\lambda}{a}", note: "Secondary maxima (approximately)." },
        { tex: "\\frac{2\\lambda D}{a}", note: "Linear width of the central maximum." },
      ],
      points: [
        "Central maximum: twice as wide as others, and brightest.",
        "Narrower slit → wider pattern.",
        "Diffraction limits the resolution of the eye, microscopes and telescopes; CD colours are from diffraction.",
        "A real double-slit pattern = interference fringes inside a single-slit diffraction envelope.",
      ],
      mistakes: ["Don't use nλ/a for bright fringes in single-slit diffraction: it gives minima."],
      examTips: ["Explain minima by pairing points from the two halves (or 2n strips)."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "single-slit.p-ar-sound",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The central maximum in single-slit diffraction is the brightest.\n**Reason (R):** Diffraction is also shown by sound waves.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but sound waves have nothing to do with the brightness of the central maximum."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R does not explain A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "single-slit.p-central",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Light of wavelength 500 nm falls normally on a slit 0.10 mm wide. A screen is 1.0 m away. Find the distance of the first minimum from the centre and the width of the central maximum.",
      "modelAnswer": "The first minimum is at θ = λ/a = 500 × 10⁻⁹/(0.10 × 10⁻³) = 5.0 × 10⁻³ rad.\nOn the screen this is Dθ = 1.0 × 5.0 × 10⁻³ = 5.0 mm from the centre.\nThe central maximum spans both first minima, so its width is 2 × 5.0 = 10 mm (1.0 cm)."
    },
    {
      "id": "single-slit.p-case-blades",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A student holds two razor blades edge to edge with a very narrow gap and looks through it at a distant bulb with a red filter. She sees a bright central band with fainter bands on both sides. Then she narrows the gap.",
      "parts": [
        {
          "kind": "mcq",
          "id": "single-slit.p-case-blades-1",
          "question": "The bands are due to",
          "options": [
            {
              "text": "dispersion",
              "feedback": "With a red filter, it's diffraction."
            },
            {
              "text": "reflection from the blades",
              "feedback": "It's diffraction through the gap."
            },
            {
              "text": "double-slit interference",
              "feedback": "There's only one slit."
            },
            {
              "text": "diffraction at the single slit",
              "correct": true,
              "feedback": "Wavelets from different parts of the slit interfere."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "single-slit.p-case-blades-2",
          "question": "The central band compared with the others is",
          "options": [
            {
              "text": "dark",
              "feedback": "The centre is bright."
            },
            {
              "text": "narrower and dimmer",
              "feedback": "It's the widest and brightest."
            },
            {
              "text": "the same width",
              "feedback": "It's twice as wide."
            },
            {
              "text": "about twice as wide and much brighter",
              "correct": true,
              "feedback": "Central maximum between ±λ/a."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "single-slit.p-case-blades-3",
          "question": "Narrowing the gap makes the pattern",
          "options": [
            {
              "text": "shrink",
              "feedback": "Smaller a, larger θ."
            },
            {
              "text": "change colour",
              "feedback": "Only the size changes."
            },
            {
              "text": "spread out more",
              "correct": true,
              "feedback": "θ = λ/a increases."
            },
            {
              "text": "disappear",
              "feedback": "It spreads out."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "single-slit.p-case-blades-4",
          "question": "With a blue filter instead of red, the bands would be",
          "options": [
            {
              "text": "further apart",
              "feedback": "Blue has a shorter wavelength."
            },
            {
              "text": "the same",
              "feedback": "θ depends on λ."
            },
            {
              "text": "gone",
              "feedback": "They'd still be seen."
            },
            {
              "text": "closer together",
              "correct": true,
              "feedback": "Shorter λ, smaller θ."
            }
          ]
        }
      ]
    },
    {
      "id": "single-slit.p-narrower",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When the width of the slit in single-slit diffraction is decreased, the central maximum",
      "options": [
        {
          "text": "becomes brighter",
          "feedback": "Less light passes: it becomes dimmer and wider."
        },
        {
          "text": "is unchanged",
          "feedback": "It depends on a."
        },
        {
          "text": "becomes wider",
          "correct": true,
          "feedback": "Width 2λD/a."
        },
        {
          "text": "becomes narrower",
          "feedback": "a is in the denominator."
        }
      ]
    },
    {
      "id": "single-slit.p-slit-width",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "The first minimum of a single-slit diffraction pattern for light of 600 nm is at 30°. Find the width of the slit.",
      "modelAnswer": "For the first minimum, a sin θ = λ, so a = λ/sin θ.\na = 600 × 10⁻⁹/0.5 = 1.2 × 10⁻⁶ m = 1.2 µm."
    },
    {
      "id": "single-slit.p-compare",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Give three differences between the interference pattern in Young's experiment and the diffraction pattern of a single slit.",
      "modelAnswer": "Interference results from waves from two coherent sources, while diffraction results from wavelets from different parts of the same wavefront.\nIn interference all fringes have (nearly) equal width, while in single-slit diffraction the central maximum is twice as wide as the others.\nIn interference the bright fringes have (nearly) equal intensity, while in diffraction the intensity of the secondary maxima falls off rapidly."
    },
    {
      "id": "single-slit.p-slit-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain, by dividing the slit into parts, why minima occur at θ = nλ/a in single-slit diffraction. Why are the secondary maxima much weaker than the central one? Find the angular width of the central maximum for λ = 600 nm and a = 0.30 mm.",
      "modelAnswer": "At θ = λ/a the path difference between the slit's edges is λ; pairing each point in one half with the point a/2 away in the other half gives path difference λ/2, so the pairs cancel and the intensity is zero.\nFor aθ = nλ the slit can be divided into 2n strips that cancel in pairs, giving minima at θ = nλ/a.\nAt a secondary maximum, such as aθ ≈ 3λ/2, the slit divides into three parts, two of which cancel, leaving only one third contributing; higher maxima leave smaller fractions, so they are much weaker.\nThe central maximum lies between θ = ±λ/a, so its angular width is 2λ/a.\nHere 2λ/a = 2 × 600 × 10⁻⁹/(0.30 × 10⁻³) = 4.0 × 10⁻³ rad."
    },
    {
      "id": "single-slit.p-thirty",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Light of 550 nm falls on a slit 1.1 µm wide. The first minimum is at",
      "options": [
        {
          "text": "0.5°",
          "feedback": "That's sin θ, not θ."
        },
        {
          "text": "90°",
          "feedback": "That would need a = λ."
        },
        {
          "text": "60°",
          "feedback": "sin θ = 0.5 gives 30°."
        },
        {
          "text": "30°",
          "correct": true,
          "feedback": "sin θ = 550/1100 = 0.5."
        }
      ]
    },
    {
      "id": "single-slit.p-ar-sound-diff",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Diffraction of sound is noticed more often in daily life than diffraction of light.\n**Reason (R):** The wavelength of sound is comparable to the size of everyday openings and obstacles.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Sound bends round doors; light's tiny wavelength makes its diffraction hard to notice."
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
      "id": "single-slit.p-ten-fringes",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "In a double-slit experiment the slits are 1.0 mm apart. What should the width of each slit be so that 10 interference fringes fit within the central maximum of the single-slit pattern?",
      "modelAnswer": "The central maximum's width is 2λD/a and each fringe is λD/d wide, so 2λD/a = 10λD/d.\nSo a = d/5 = 0.20 mm."
    },
    {
      "id": "single-slit.p-case-diffraction",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A laser of wavelength 630 nm shines on a slit of width 0.21 mm. The diffraction pattern falls on a wall 3.0 m away. The figure shows the intensity on the wall.",
      "parts": [
        {
          "kind": "mcq",
          "id": "single-slit.p-case-diffraction-1",
          "question": "The first minimum is at an angle of",
          "options": [
            {
              "text": "0.30 rad",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "1.5 × 10⁻³ rad",
              "feedback": "That's half of λ/a."
            },
            {
              "text": "3.0 × 10⁻³ rad",
              "correct": true,
              "feedback": "λ/a = 630 × 10⁻⁹/0.21 × 10⁻³."
            },
            {
              "text": "3.0 × 10⁻⁶ rad",
              "feedback": "Check the powers of ten."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "single-slit.p-case-diffraction-2",
          "question": "The width of the central maximum on the wall is",
          "options": [
            {
              "text": "9 mm",
              "feedback": "That's from the centre to one minimum."
            },
            {
              "text": "36 mm",
              "feedback": "2λD/a = 18 mm."
            },
            {
              "text": "6 mm",
              "feedback": "Multiply by D = 3 m."
            },
            {
              "text": "18 mm",
              "correct": true,
              "feedback": "2 × 3.0 × 10⁻³ × 3.0 m."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "single-slit.p-case-diffraction-3",
          "question": "The second minimum is from the centre at",
          "options": [
            {
              "text": "9 mm",
              "feedback": "That's the first."
            },
            {
              "text": "27 mm",
              "feedback": "n = 2: 2 × 9 mm."
            },
            {
              "text": "18 mm",
              "correct": true,
              "feedback": "2λD/a = 2 × 9 mm."
            },
            {
              "text": "36 mm",
              "feedback": "n = 2 gives 18 mm."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "single-slit.p-case-diffraction-4",
          "question": "If the slit were twice as wide, the central maximum would be",
          "options": [
            {
              "text": "36 mm wide",
              "feedback": "Wider slit, narrower pattern."
            },
            {
              "text": "9 mm wide",
              "correct": true,
              "feedback": "Width ∝ 1/a."
            },
            {
              "text": "18 mm wide",
              "feedback": "It depends on a."
            },
            {
              "text": "4.5 mm wide",
              "feedback": "Halving, not quartering."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Graph of intensity on the wall against distance from the centre (mm), −27 to +27 mm: a tall central maximum with its first minima at ±9 mm, and much weaker side maxima between 9 and 18 mm on each side.",
        "panels": [
          {
            "type": "graph",
            "x": {
              "label": "y (mm)",
              "max": 27,
              "ticks": [
                -18,
                -9,
                0,
                9,
                18
              ],
              "min": -27
            },
            "y": {
              "label": "I",
              "max": 1.1
            },
            "lines": [
              {
                "points": [
                  [
                    -27.0,
                    0.0
                  ],
                  [
                    -26.5,
                    0.0
                  ],
                  [
                    -26.0,
                    0.001
                  ],
                  [
                    -25.5,
                    0.003
                  ],
                  [
                    -25.0,
                    0.005
                  ],
                  [
                    -24.5,
                    0.008
                  ],
                  [
                    -24.0,
                    0.011
                  ],
                  [
                    -23.5,
                    0.013
                  ],
                  [
                    -23.0,
                    0.015
                  ],
                  [
                    -22.5,
                    0.016
                  ],
                  [
                    -22.0,
                    0.016
                  ],
                  [
                    -21.5,
                    0.016
                  ],
                  [
                    -21.0,
                    0.014
                  ],
                  [
                    -20.5,
                    0.011
                  ],
                  [
                    -20.0,
                    0.008
                  ],
                  [
                    -19.5,
                    0.005
                  ],
                  [
                    -19.0,
                    0.003
                  ],
                  [
                    -18.5,
                    0.001
                  ],
                  [
                    -18.0,
                    0.0
                  ],
                  [
                    -17.5,
                    0.001
                  ],
                  [
                    -17.0,
                    0.003
                  ],
                  [
                    -16.5,
                    0.008
                  ],
                  [
                    -16.0,
                    0.013
                  ],
                  [
                    -15.5,
                    0.02
                  ],
                  [
                    -15.0,
                    0.027
                  ],
                  [
                    -14.5,
                    0.034
                  ],
                  [
                    -14.0,
                    0.041
                  ],
                  [
                    -13.5,
                    0.045
                  ],
                  [
                    -13.0,
                    0.047
                  ],
                  [
                    -12.5,
                    0.046
                  ],
                  [
                    -12.0,
                    0.043
                  ],
                  [
                    -11.5,
                    0.036
                  ],
                  [
                    -11.0,
                    0.028
                  ],
                  [
                    -10.5,
                    0.019
                  ],
                  [
                    -10.0,
                    0.01
                  ],
                  [
                    -9.5,
                    0.003
                  ],
                  [
                    -9.0,
                    0.0
                  ],
                  [
                    -8.5,
                    0.003
                  ],
                  [
                    -8.0,
                    0.015
                  ],
                  [
                    -7.5,
                    0.036
                  ],
                  [
                    -7.0,
                    0.069
                  ],
                  [
                    -6.5,
                    0.114
                  ],
                  [
                    -6.0,
                    0.171
                  ],
                  [
                    -5.5,
                    0.24
                  ],
                  [
                    -5.0,
                    0.318
                  ],
                  [
                    -4.5,
                    0.405
                  ],
                  [
                    -4.0,
                    0.497
                  ],
                  [
                    -3.5,
                    0.592
                  ],
                  [
                    -3.0,
                    0.684
                  ],
                  [
                    -2.5,
                    0.771
                  ],
                  [
                    -2.0,
                    0.848
                  ],
                  [
                    -1.5,
                    0.912
                  ],
                  [
                    -1.0,
                    0.96
                  ],
                  [
                    -0.5,
                    0.99
                  ],
                  [
                    0.0,
                    1.0
                  ],
                  [
                    0.5,
                    0.99
                  ],
                  [
                    1.0,
                    0.96
                  ],
                  [
                    1.5,
                    0.912
                  ],
                  [
                    2.0,
                    0.848
                  ],
                  [
                    2.5,
                    0.771
                  ],
                  [
                    3.0,
                    0.684
                  ],
                  [
                    3.5,
                    0.592
                  ],
                  [
                    4.0,
                    0.497
                  ],
                  [
                    4.5,
                    0.405
                  ],
                  [
                    5.0,
                    0.318
                  ],
                  [
                    5.5,
                    0.24
                  ],
                  [
                    6.0,
                    0.171
                  ],
                  [
                    6.5,
                    0.114
                  ],
                  [
                    7.0,
                    0.069
                  ],
                  [
                    7.5,
                    0.036
                  ],
                  [
                    8.0,
                    0.015
                  ],
                  [
                    8.5,
                    0.003
                  ],
                  [
                    9.0,
                    0.0
                  ],
                  [
                    9.5,
                    0.003
                  ],
                  [
                    10.0,
                    0.01
                  ],
                  [
                    10.5,
                    0.019
                  ],
                  [
                    11.0,
                    0.028
                  ],
                  [
                    11.5,
                    0.036
                  ],
                  [
                    12.0,
                    0.043
                  ],
                  [
                    12.5,
                    0.046
                  ],
                  [
                    13.0,
                    0.047
                  ],
                  [
                    13.5,
                    0.045
                  ],
                  [
                    14.0,
                    0.041
                  ],
                  [
                    14.5,
                    0.034
                  ],
                  [
                    15.0,
                    0.027
                  ],
                  [
                    15.5,
                    0.02
                  ],
                  [
                    16.0,
                    0.013
                  ],
                  [
                    16.5,
                    0.008
                  ],
                  [
                    17.0,
                    0.003
                  ],
                  [
                    17.5,
                    0.001
                  ],
                  [
                    18.0,
                    0.0
                  ],
                  [
                    18.5,
                    0.001
                  ],
                  [
                    19.0,
                    0.003
                  ],
                  [
                    19.5,
                    0.005
                  ],
                  [
                    20.0,
                    0.008
                  ],
                  [
                    20.5,
                    0.011
                  ],
                  [
                    21.0,
                    0.014
                  ],
                  [
                    21.5,
                    0.016
                  ],
                  [
                    22.0,
                    0.016
                  ],
                  [
                    22.5,
                    0.016
                  ],
                  [
                    23.0,
                    0.015
                  ],
                  [
                    23.5,
                    0.013
                  ],
                  [
                    24.0,
                    0.011
                  ],
                  [
                    24.5,
                    0.008
                  ],
                  [
                    25.0,
                    0.005
                  ],
                  [
                    25.5,
                    0.003
                  ],
                  [
                    26.0,
                    0.001
                  ],
                  [
                    26.5,
                    0.0
                  ],
                  [
                    27.0,
                    0.0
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
      "id": "single-slit.p-slit-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Describe the single-slit diffraction pattern and explain its main features. For λ = 500 nm and a slit 0.25 mm wide with a screen 2.0 m away, find the width of the central maximum and the position of the second minimum.",
      "modelAnswer": "The pattern has a bright central maximum with weaker secondary maxima and minima on either side.\nMinima occur at aθ = nλ, where the slit can be divided into 2n strips that cancel in pairs; the central maximum lies between θ = ±λ/a, so it is twice as wide as the others.\nSecondary maxima, near θ = (n + ½)λ/a, are weak because only a fraction of the slit is left uncancelled.\nThe width of the central maximum is 2λD/a = 2 × 500 × 10⁻⁹ × 2.0/(0.25 × 10⁻³) = 8.0 mm.\nThe second minimum is at x = 2λD/a = 8.0 mm from the centre."
    },
  ],
  // practice-bank:end
};
