import type { Topic } from "../../schema";
import { ar } from "../shared";

export const quantumTheory: Topic = {
  id: "quantum-theory",
  title: "Planck's quantum theory and the photoelectric effect",
  summary: "Dim ultraviolet light knocks electrons out of a metal. Blazing red light doesn't. Light must come in packets.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: [
        "Shine light on a clean potassium surface. Weak ultraviolet light instantly knocks electrons out.",
        "A blazing bright red lamp, carrying far more total energy, knocks out none at all.",
      ],
      question: {
        kind: "mcq",
        id: "quantum-theory.uv-red",
        question: "What could explain this?",
        options: [
          {
            text: "Light comes in packets, and each packet's energy depends on its frequency",
            correct: true,
            feedback: "Yes. One UV packet has enough energy to free an electron; one red packet doesn't, however many arrive.",
          },
          { text: "Red light is too slow", feedback: "All light travels at the same speed. The difference is energy per packet." },
          { text: "Potassium only absorbs UV", feedback: "It absorbs red too. Each red packet just has too little energy to free an electron." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The packet idea began in 1900. Max Planck was explaining the light given off by hot objects (black bodies): an iron rod glows red, then orange, then white as it heats.",
        "Wave theory couldn't explain how the colour depends on temperature. Planck proposed that energy is emitted or absorbed only in small, discrete amounts: **quanta**.",
      ],
    },
    {
      type: "name-it",
      term: "Planck's quantum theory",
      statement:
        "Atoms and molecules emit or absorb energy only in discrete amounts (quanta). The energy of one quantum (a **photon**, for light) is proportional to its frequency, where $h = 6.626 \\times 10^{-34}$ J s is Planck's constant.",
      formula: "E = h\\nu = \\dfrac{hc}{\\lambda}",
    },
    {
      type: "visual",
      visual: "photoelectric",
      caption:
        "Change the wavelength and brightness. Below the threshold, nothing happens. Above it, electrons fly out; more brightness gives more electrons, but only a shorter wavelength makes them faster.",
    },
    {
      type: "chat",
      messages: [
        "Einstein (1905) explained the **photoelectric effect**: one photon gives all its energy to one electron.",
        "Part frees the electron (the **work function**, $W_0 = h\\nu_0$, where $\\nu_0$ is the **threshold frequency**); the rest becomes the electron's kinetic energy.",
      ],
    },
    {
      type: "predict",
      messages: ["Brighter light means more photons per second, each with the same energy."],
      question: {
        kind: "mcq",
        id: "quantum-theory.brighter",
        question: "Above the threshold, making the light brighter:",
        options: [
          { text: "Ejects more electrons, with the same maximum kinetic energy", correct: true, feedback: "Yes. More photons, more electrons; each photon still has the same energy." },
          { text: "Ejects faster electrons", feedback: "Speed depends on each photon's energy (frequency), not on how many photons arrive." },
          { text: "Has no effect", feedback: "More photons free more electrons: the current increases." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Light of 400 nm. Use $E = hc/\\lambda$ with $h = 6.626 \\times 10^{-34}$ J s and $c = 3.0 \\times 10^8$ m s⁻¹."],
      question: {
        kind: "mcq",
        id: "quantum-theory.photon",
        question: "What is the energy of one photon?",
        options: [
          { text: "4.97 × 10⁻¹⁹ J", correct: true, feedback: "Yes. (6.626 × 10⁻³⁴ × 3.0 × 10⁸) ÷ (400 × 10⁻⁹)." },
          { text: "4.97 × 10⁻²⁸ J", feedback: "Convert nm to m: 400 nm = 400 × 10⁻⁹ m." },
          { text: "7.95 × 10⁻³² J", feedback: "That multiplies by λ. Energy is hc **divided** by λ." },
        ],
      },
      after: [
        "Light shows **dual behaviour**: wave-like in interference and diffraction, particle-like in the photoelectric effect and black body radiation.",
      ],
    },
    {
      type: "worked",
      problem: "Ultraviolet light of wavelength 300 nm falls on potassium, whose work function is 2.25 eV. Find the kinetic energy and speed of the fastest electrons emitted. (1 eV = 1.602 × 10⁻¹⁹ J, $m_e$ = 9.11 × 10⁻³¹ kg)",
      steps: [
        "Photon energy: $E = hc/\\lambda$ = (6.626 × 10⁻³⁴ × 3.0 × 10⁸) ÷ (300 × 10⁻⁹) = 6.63 × 10⁻¹⁹ J.",
        "Work function in joules: $W_0$ = 2.25 × 1.602 × 10⁻¹⁹ = 3.60 × 10⁻¹⁹ J. The photon has more than this, so electrons are emitted.",
        "Kinetic energy = $E - W_0$ = 6.63 × 10⁻¹⁹ − 3.60 × 10⁻¹⁹ = 3.02 × 10⁻¹⁹ J.",
        "Speed: $\\frac{1}{2}m_e v^2$ = 3.02 × 10⁻¹⁹, so $v$ = √(2 × 3.02 × 10⁻¹⁹ ÷ 9.11 × 10⁻³¹) = √(6.63 × 10¹¹) = 8.1 × 10⁵ m s⁻¹.",
      ],
      answer: "Kinetic energy ≈ 3.0 × 10⁻¹⁹ J; speed ≈ 8.1 × 10⁵ m s⁻¹.",
    },
    {
      type: "worked",
      problem: "A red laser pointer emits 5.0 mW of light at 650 nm. How many photons does it give out each second?",
      steps: [
        "Energy of one photon: $E = hc/\\lambda$ = (6.626 × 10⁻³⁴ × 3.0 × 10⁸) ÷ (650 × 10⁻⁹) = 3.06 × 10⁻¹⁹ J.",
        "Power is energy per second: 5.0 mW = 5.0 × 10⁻³ J s⁻¹.",
        "Photons per second = (5.0 × 10⁻³) ÷ (3.06 × 10⁻¹⁹) = 1.6 × 10¹⁶.",
      ],
      answer: "About 1.6 × 10¹⁶ photons per second. Light seems continuous because the packets are so many and so small.",
    },
    {
      type: "explain-it",
      id: "quantum-theory.explain-threshold",
      prompt: "Why does no photoelectric emission happen below the threshold frequency, however intense the light?",
      modelAnswer:
        "Each electron absorbs the energy of one photon, E = hν. Below the threshold frequency, a single photon's energy is less than the work function, the minimum energy needed to free an electron. Increasing intensity only increases the number of photons, not the energy of each one, so no single photon can free an electron.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "quantum-theory.exam-work",
          question: "What is the work function of a metal?",
          modelAnswer: "The minimum energy needed to eject an electron from the metal surface: $W_0 = h\\nu_0$, where $\\nu_0$ is the threshold frequency.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "quantum-theory.exam-ar-threshold",
          question:
            "**Assertion (A):** No electrons are emitted below the threshold frequency, however intense the light.\n**Reason (R):** The energy of a photon depends on its frequency, not on the intensity of the light.",
          options: ar(0, [
            "Correct. Intensity changes the number of photons, not their energy.",
            "R explains A.",
            "R is true: E = hν.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "quantum-theory.exam-ke",
          question: "Light of wavelength 300 nm falls on potassium (work function 2.25 eV). Find the photon energy in eV and the maximum kinetic energy of the ejected electrons. (Use $E$(eV) = 1240 ÷ λ(nm).)",
          modelAnswer: "E = 1240 ÷ 300 = 4.13 eV.\nMaximum KE = E − W₀ = 4.13 − 2.25 = 1.88 eV.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "quantum-theory.exam-mole",
          question: "The energy of one mole of photons of frequency 6.0 × 10¹⁴ s⁻¹ is about:",
          options: [
            { text: "239 kJ mol⁻¹", correct: true, feedback: "Yes. hν = 3.98 × 10⁻¹⁹ J; × 6.022 × 10²³ = 2.39 × 10⁵ J mol⁻¹." },
            { text: "3.98 × 10⁻¹⁹ kJ mol⁻¹", feedback: "That's one photon, in J. Multiply by Avogadro's number." },
            { text: "2.39 kJ mol⁻¹", feedback: "Check the powers of ten: 2.39 × 10⁵ J = 239 kJ." },
            { text: "39.8 kJ mol⁻¹", feedback: "Recalculate: (6.626 × 10⁻³⁴)(6.0 × 10¹⁴)(6.022 × 10²³) ≈ 2.39 × 10⁵ J." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Quantum / photon", meaning: "The smallest discrete amount of energy emitted or absorbed as electromagnetic radiation." },
        { term: "Black body", meaning: "An ideal body that emits and absorbs radiation of all frequencies." },
        { term: "Photoelectric effect", meaning: "Emission of electrons from a metal surface when light of suitable frequency falls on it." },
        { term: "Threshold frequency (ν₀)", meaning: "Minimum frequency of light that can eject electrons from a given metal." },
        { term: "Work function (W₀)", meaning: "Minimum energy required to eject an electron: W₀ = hν₀." },
      ],
      formulas: [
        { tex: "E = h\\nu = \\dfrac{hc}{\\lambda}", note: "$h = 6.626 \\times 10^{-34}$ J s.", units: "J; $h = 6.626 \\times 10^{-34}$ J s" },
        { tex: "h\\nu = h\\nu_0 + \\tfrac{1}{2}m_e v^2", note: "Einstein's photoelectric equation.", units: "J" },
        { tex: "E(\\text{eV}) \\approx \\dfrac{1240}{\\lambda(\\text{nm})}", note: "Handy shortcut; 1 eV = 1.602 × 10⁻¹⁹ J." },
      ],
      points: [
        "Electrons are ejected instantly when ν > ν₀.",
        "Number of electrons ∝ intensity; kinetic energy depends on frequency.",
        "Work functions (eV): Li 2.42, Na 2.3, K 2.25, Mg 3.7, Cu 4.8, Ag 4.3.",
        "Light has dual nature: wave (interference) and particle (photoelectric effect).",
      ],
      mistakes: [
        "Don't think brighter light gives faster photoelectrons; frequency decides.",
        "Don't forget no electrons are emitted below the threshold frequency, however bright the light.",
      ],
      examTips: [
        "Convert λ to metres and keep J and eV separate; convert using 1 eV = 1.602 × 10⁻¹⁹ J.",
        "For 'per mole' answers, multiply the single-photon energy by N_A.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "quantum-theory.p-photon-energy",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "State Planck's relation for the energy of a photon. Find the energy of a photon of frequency $5 \\times 10^{14}$ Hz. ($h = 6.626 \\times 10^{-34}$ J s)",
      "modelAnswer": "Planck's relation says the energy of a photon is proportional to its frequency: $E = h\\nu$.\nSo the energy is $6.626 \\times 10^{-34} \\times 5 \\times 10^{14} \\approx 3.31 \\times 10^{-19}$ J."
    },
    {
      "id": "quantum-theory.p-ar-threshold",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The photoelectric effect occurs only when the light's frequency is above a threshold value.\n**Reason (R):** A photon must have energy $h\\nu$ at least equal to the work function to eject an electron.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct."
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
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "quantum-theory.p-photons-lamp",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A 60 W lamp emits light of wavelength 600 nm. How many photons does it emit per second? ($h = 6.626 \\times 10^{-34}$ J s, $c = 3 \\times 10^8$ m s⁻¹)",
      "modelAnswer": "Each photon has energy $E = hc/\\lambda = 6.626 \\times 10^{-34} \\times 3 \\times 10^8/6 \\times 10^{-7} \\approx 3.31 \\times 10^{-19}$ J.\nThe lamp gives 60 J each second, so it emits $60/3.31 \\times 10^{-19} \\approx 1.8 \\times 10^{20}$ photons per second."
    },
    {
      "id": "quantum-theory.p-photoelectric",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A metal has a threshold frequency of $5.0 \\times 10^{14}$ Hz. Light of frequency $7.5 \\times 10^{14}$ Hz falls on it. Find (a) the threshold wavelength, (b) the maximum kinetic energy of the ejected electrons. ($h = 6.626 \\times 10^{-34}$ J s, $c = 3 \\times 10^8$ m s⁻¹)",
      "modelAnswer": "(a) The threshold wavelength is $c/\\nu_0 = 3 \\times 10^8/5 \\times 10^{14} = 6 \\times 10^{-7}$ m, i.e. 600 nm.\n(b) By Einstein's equation, the maximum kinetic energy is $h(\\nu - \\nu_0)$.\nSo the kinetic energy is $6.626 \\times 10^{-34} \\times 2.5 \\times 10^{14} \\approx 1.66 \\times 10^{-19}$ J."
    },
    {
      "id": "quantum-theory.p-photoelectric-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) State Planck's quantum theory. (b) Write two observations of the photoelectric effect that the wave theory couldn't explain. (c) A metal has a work function of $3.0 \\times 10^{-19}$ J. Light of wavelength 400 nm falls on it. Find the maximum kinetic energy and speed of the ejected electrons. ($h = 6.626 \\times 10^{-34}$ J s, $c = 3 \\times 10^8$ m s⁻¹, $m_e = 9.1 \\times 10^{-31}$ kg)",
      "modelAnswer": "(a) Energy is emitted or absorbed not continuously but in small packets (quanta, or photons), each of energy $E = h\\nu$.\n(b) No electrons are ejected below a threshold frequency, however bright the light; and electrons are ejected instantly, with kinetic energy depending on the frequency, not the intensity.\n(c) Each photon has energy $hc/\\lambda = 1.988 \\times 10^{-25}/4 \\times 10^{-7} \\approx 4.97 \\times 10^{-19}$ J.\nThe maximum kinetic energy is $4.97 \\times 10^{-19} - 3.0 \\times 10^{-19} \\approx 1.97 \\times 10^{-19}$ J.\nSo the speed is $\\sqrt{2 \\times 1.97 \\times 10^{-19}/9.1 \\times 10^{-31}} \\approx 6.6 \\times 10^5$ m s⁻¹."
    },
    {
      "id": "quantum-theory.p-case-photoelectric",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A metal surface has a threshold frequency of $4.5 \\times 10^{14}$ Hz. Light of different frequencies and intensities is shone on it. ($h = 6.626 \\times 10^{-34}$ J s)",
      "parts": [
        {
          "kind": "mcq",
          "id": "quantum-theory.p-case-photoelectric-1",
          "question": "Its work function is about",
          "options": [
            {
              "text": "$4.5 \\times 10^{14}$ J",
              "feedback": "Multiply by h."
            },
            {
              "text": "$3.0 \\times 10^{-19}$ J",
              "correct": true,
              "feedback": "$h\\nu_0$."
            },
            {
              "text": "$6.6 \\times 10^{-34}$ J",
              "feedback": "That's h."
            },
            {
              "text": "$1.5 \\times 10^{-19}$ J",
              "feedback": "$6.626 \\times 10^{-34} \\times 4.5 \\times 10^{14}$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "quantum-theory.p-case-photoelectric-2",
          "question": "With light of $6.0 \\times 10^{14}$ Hz, the maximum kinetic energy of the electrons is about",
          "options": [
            {
              "text": "$3.0 \\times 10^{-19}$ J",
              "feedback": "That's the work function."
            },
            {
              "text": "$1.0 \\times 10^{-19}$ J",
              "correct": true,
              "feedback": "$h(6.0 - 4.5) \\times 10^{14}$."
            },
            {
              "text": "zero",
              "feedback": "The frequency is above threshold."
            },
            {
              "text": "$4.0 \\times 10^{-19}$ J",
              "feedback": "Subtract the work function."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "quantum-theory.p-case-photoelectric-3",
          "question": "Doubling the intensity of this light",
          "options": [
            {
              "text": "ejects more electrons, with the same maximum kinetic energy",
              "correct": true,
              "feedback": "More photons, same energy each."
            },
            {
              "text": "ejects no electrons",
              "feedback": "It's above threshold."
            },
            {
              "text": "doubles the kinetic energy",
              "feedback": "Kinetic energy depends on frequency."
            },
            {
              "text": "halves the kinetic energy",
              "feedback": "Intensity doesn't change energy per photon."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "quantum-theory.p-case-photoelectric-4",
          "question": "Very bright light of $4.0 \\times 10^{14}$ Hz will",
          "options": [
            {
              "text": "eject fast electrons",
              "feedback": "No electrons are ejected."
            },
            {
              "text": "eject many slow electrons",
              "feedback": "Each photon has too little energy."
            },
            {
              "text": "eject no electrons",
              "correct": true,
              "feedback": "It's below threshold."
            },
            {
              "text": "eject electrons after a delay",
              "feedback": "There's no emission at all."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
