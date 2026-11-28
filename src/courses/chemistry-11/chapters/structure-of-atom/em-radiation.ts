import type { Topic } from "../../schema";
import { ar } from "../shared";

export const emRadiation: Topic = {
  id: "em-radiation",
  title: "Electromagnetic radiation",
  summary: "FM radio, microwaves, sunlight and X-rays are all the same kind of wave, just with different wavelengths.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Your FM radio, a microwave oven, the light from a tubelight and a hospital X-ray machine."],
      question: {
        kind: "mcq",
        id: "em-radiation.same",
        question: "What do they have in common?",
        options: [
          {
            text: "They're all electromagnetic waves, differing only in wavelength",
            correct: true,
            feedback: "Yes. All travel at the speed of light in a vacuum; only the wavelength (and frequency) differs.",
          },
          { text: "Nothing: they're completely different things", feedback: "They're the same kind of radiation, spread across a wide range of wavelengths." },
          { text: "They all need air to travel", feedback: "Electromagnetic waves travel through a vacuum too: sunlight crosses empty space." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Maxwell (1870) described light as **electromagnetic radiation**: oscillating electric and magnetic fields, perpendicular to each other and to the direction of travel.",
        "These waves need no medium, and in a vacuum they all travel at $c = 3.0 \\times 10^8$ m s⁻¹.",
      ],
    },
    {
      type: "name-it",
      term: "Wave characteristics",
      statement:
        "**Wavelength** λ: distance between two crests. **Frequency** ν: number of waves passing a point per second (hertz, s⁻¹). **Wavenumber** $\\bar{\\nu}$: number of wavelengths per unit length ($1/\\lambda$, m⁻¹ or cm⁻¹). They're linked by:",
      formula: "c = \\nu\\lambda, \\qquad \\bar{\\nu} = \\dfrac{1}{\\lambda}",
    },
    {
      type: "predict",
      messages: ["An FM station broadcasts at 91.1 MHz (91.1 × 10⁶ s⁻¹)."],
      question: {
        kind: "mcq",
        id: "em-radiation.fm",
        question: "What's the wavelength?",
        options: [
          { text: "About 3.3 m", correct: true, feedback: "Yes. λ = c/ν = 3.0 × 10⁸ ÷ 91.1 × 10⁶ ≈ 3.29 m." },
          { text: "About 3.3 nm", feedback: "Radio waves are long, not nanometres. Recheck the powers of ten." },
          { text: "About 2.7 × 10¹⁶ m", feedback: "That's c × ν. Wavelength is c ÷ ν." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In order of **decreasing wavelength** (increasing frequency): radio waves → microwaves → infrared → **visible** → ultraviolet → X-rays → γ-rays.",
        "Visible light is a tiny slice, about 400 nm (violet) to 750 nm (red).",
      ],
    },
    {
      type: "trap",
      messages: ["Red light ~700 nm, violet light ~400 nm."],
      question: {
        kind: "mcq",
        id: "em-radiation.violet",
        question: "Which has the higher frequency?",
        options: [
          { text: "Red, because its wavelength is bigger", feedback: "Frequency and wavelength are inversely related: ν = c/λ. Bigger λ means **lower** ν." },
          { text: "Violet", correct: true, feedback: "Yes. Shorter wavelength, higher frequency." },
          { text: "Both the same, since light travels at one speed", feedback: "Same speed, but ν = c/λ differs for different wavelengths." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The wave picture explains diffraction and interference beautifully. But two puzzles defeated it.",
        "It couldn't explain how the colour of a glowing hot object depends on its temperature, or why light knocks electrons out of metals only above a certain frequency. Both need light to come in packets, which is the next topic.",
      ],
    },
    {
      type: "worked",
      problem: "Green light has a wavelength of 500 nm. Find its frequency and its wavenumber.",
      steps: [
        "Convert the wavelength to metres: 500 nm = 500 × 10⁻⁹ m = 5.00 × 10⁻⁷ m.",
        "Frequency: ν = $c/\\lambda$ = (3.0 × 10⁸ m s⁻¹) ÷ (5.00 × 10⁻⁷ m) = 6.0 × 10¹⁴ s⁻¹ (Hz).",
        "Wavenumber: $\\bar{\\nu}$ = 1/λ = 1 ÷ (5.00 × 10⁻⁷ m) = 2.0 × 10⁶ m⁻¹.",
        "Spectroscopists usually quote cm⁻¹: 1 m⁻¹ = 10⁻² cm⁻¹, so 2.0 × 10⁶ m⁻¹ = 2.0 × 10⁴ cm⁻¹.",
      ],
      answer: "ν = 6.0 × 10¹⁴ Hz; $\\bar{\\nu}$ = 2.0 × 10⁶ m⁻¹ = 2.0 × 10⁴ cm⁻¹.",
    },
    {
      type: "explain-it",
      id: "em-radiation.explain-relation",
      prompt: "Explain how wavelength, frequency and wavenumber are related for electromagnetic radiation.",
      modelAnswer:
        "All electromagnetic radiation travels at speed c in a vacuum, so c = νλ: frequency and wavelength are inversely proportional; a shorter wavelength means a higher frequency. Wavenumber is the reciprocal of wavelength (ν̄ = 1/λ), so it is directly proportional to frequency.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "em-radiation.exam-relation",
          question: "Write the relation between the speed of light, frequency and wavelength.",
          modelAnswer: "$c = \\nu\\lambda$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "em-radiation.exam-ar-violet",
          question:
            "**Assertion (A):** Violet light has a higher frequency than red light.\n**Reason (R):** Violet light has a shorter wavelength, and $\\nu = c/\\lambda$.",
          options: ar(0, [
            "Correct.",
            "R is the explanation of A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "em-radiation.exam-500",
          question: "Calculate the frequency and wavenumber of light of wavelength 500 nm.",
          modelAnswer:
            "ν = c/λ = 3.0 × 10⁸ ÷ 500 × 10⁻⁹ = 6.0 × 10¹⁴ s⁻¹.\nν̄ = 1/λ = 1 ÷ 500 × 10⁻⁹ m = 2.0 × 10⁶ m⁻¹ (= 2.0 × 10⁴ cm⁻¹).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "em-radiation.exam-order",
          question: "Which is the correct order of **increasing** frequency?",
          options: [
            { text: "Radio < microwave < visible < X-ray", correct: true, feedback: "Yes. Frequency rises as wavelength falls." },
            { text: "X-ray < visible < microwave < radio", feedback: "That's increasing wavelength. Frequency goes the other way." },
            { text: "Microwave < radio < visible < X-ray", feedback: "Radio waves have the lowest frequency of these." },
            { text: "Visible < radio < X-ray < microwave", feedback: "Follow the spectrum: radio, microwave, IR, visible, UV, X-ray." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Wavelength (λ)", meaning: "Distance between two successive crests or troughs." },
        { term: "Frequency (ν)", meaning: "Number of waves passing a point per second (Hz = s⁻¹)." },
        { term: "Wavenumber ($\\bar{\\nu}$)", meaning: "Number of wavelengths per unit length; $\\bar{\\nu} = 1/\\lambda$ (m⁻¹ or cm⁻¹)." },
      ],
      formulas: [
        { tex: "c = \\nu\\lambda", note: "$c = 3.0 \\times 10^8$ m s⁻¹ in a vacuum.", units: "$c$: m s⁻¹; $\\nu$: Hz; $\\lambda$: m" },
        { tex: "\\bar{\\nu} = \\dfrac{1}{\\lambda} = \\dfrac{\\nu}{c}", note: "Wavenumber.", units: "cm⁻¹ or m⁻¹" },
      ],
      points: [
        "EM radiation: oscillating electric and magnetic fields, perpendicular to each other and to travel; needs no medium.",
        "Increasing wavelength: γ < X-ray < UV < visible < IR < microwave < radio.",
        "Visible: about 400 nm (violet) to 750 nm (red).",
      ],
      mistakes: [
        "Don't forget to convert nm to m.",
        "Don't think higher frequency means longer wavelength.",
      ],
      examTips: [
        "Convert nm to m (× 10⁻⁹) before using c = νλ.",
        "Wavenumber in cm⁻¹ = 1/λ(cm). 1 m⁻¹ = 10⁻² cm⁻¹.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "em-radiation.p-ar-speed",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Radio waves travel faster than visible light in a vacuum.\n**Reason (R):** All electromagnetic waves travel at the same speed in a vacuum.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: they all travel at $3 \\times 10^8$ m s⁻¹."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false, but R is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "em-radiation.p-nu-wavenumber",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Light of wavelength 600 nm falls on a surface. Find its frequency and wavenumber. ($c = 3 \\times 10^8$ m s⁻¹)",
      "modelAnswer": "The frequency is $\\nu = c/\\lambda = 3 \\times 10^8/6 \\times 10^{-7} = 5 \\times 10^{14}$ Hz.\nThe wavenumber is $1/\\lambda = 1/6 \\times 10^{-7} \\approx 1.67 \\times 10^6$ m⁻¹."
    },
    {
      "id": "em-radiation.p-case-em",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Electromagnetic radiation consists of oscillating electric and magnetic fields travelling at $c = 3 \\times 10^8$ m s⁻¹ in a vacuum. Its frequency $\\nu$, wavelength $\\lambda$ and wavenumber $\\bar\\nu = 1/\\lambda$ are related by $c = \\nu\\lambda$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "em-radiation.p-case-em-1",
          "question": "In a vacuum, all electromagnetic waves have the same",
          "options": [
            {
              "text": "speed",
              "correct": true,
              "feedback": "c."
            },
            {
              "text": "energy",
              "feedback": "Energy depends on frequency."
            },
            {
              "text": "wavelength",
              "feedback": "Wavelengths differ."
            },
            {
              "text": "frequency",
              "feedback": "Frequencies differ."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "em-radiation.p-case-em-2",
          "question": "Which radiation has the highest energy per photon?",
          "options": [
            {
              "text": "Radio waves",
              "feedback": "Lowest frequency."
            },
            {
              "text": "Visible light",
              "feedback": "Lower than X-rays and gamma rays."
            },
            {
              "text": "Gamma rays",
              "correct": true,
              "feedback": "Highest frequency."
            },
            {
              "text": "Microwaves",
              "feedback": "Low frequency."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "em-radiation.p-case-em-3",
          "question": "If the wavelength doubles, the frequency",
          "options": [
            {
              "text": "becomes four times",
              "feedback": "It halves."
            },
            {
              "text": "doubles",
              "feedback": "They're inversely related."
            },
            {
              "text": "stays the same",
              "feedback": "It changes."
            },
            {
              "text": "halves",
              "correct": true,
              "feedback": "$\\nu = c/\\lambda$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "em-radiation.p-case-em-4",
          "question": "The SI unit of wavenumber is",
          "options": [
            {
              "text": "m",
              "feedback": "That's wavelength."
            },
            {
              "text": "Hz",
              "feedback": "That's frequency."
            },
            {
              "text": "m⁻¹",
              "correct": true,
              "feedback": "It's 1/λ."
            },
            {
              "text": "m s⁻¹",
              "feedback": "That's speed."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
