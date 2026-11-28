import type { Topic } from "../../schema";
import { ar } from "../shared";

export const photon: Topic = {
  id: "photon",
  title: "The photon",
  summary: "A 1 mW laser pointer fires about three million billion photons every second. Each carries energy hν and momentum h/λ.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A red laser pointer (λ = 650 nm) has a power of 1 mW."],
      question: {
        kind: "mcq",
        id: "photon.count",
        question: "Roughly how many photons does it emit each second?",
        options: [
          { text: "About 3 × 10¹⁵", correct: true, feedback: "Yes. Each photon carries hc/λ ≈ 3.1 × 10⁻¹⁹ J; 10⁻³ J/s ÷ 3.1 × 10⁻¹⁹ J ≈ 3.3 × 10¹⁵ per second." },
          { text: "About 1000", feedback: "Each photon carries only about 3 × 10⁻¹⁹ J, so you need an enormous number for 1 mW." },
          { text: "One continuous stream, not countable", feedback: "Light comes in countable photons, though there are very many of them." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Photon",
      statement:
        "In its interaction with matter, radiation behaves as if made of particles called photons. Each photon has **energy** $E = h\\nu$, **momentum** $p = h\\nu/c = h/\\lambda$, and travels at the speed of light c in vacuum. Photons are electrically neutral and aren't deflected by electric or magnetic fields.",
      formula: "E = h\\nu = \\frac{hc}{\\lambda}, \\qquad p = \\frac{h\\nu}{c} = \\frac{h}{\\lambda}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "photon.intensity",
        question: "Increasing the intensity of a beam of light of fixed frequency increases:",
        options: [
          { text: "the number of photons per second, not the energy of each", correct: true, feedback: "Yes. All photons of frequency ν have energy hν, however intense the beam." },
          { text: "the energy of each photon", feedback: "Photon energy depends only on frequency." },
          { text: "the speed of the photons", feedback: "All photons travel at c in vacuum." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Photons are created and destroyed when radiation is emitted and absorbed, but in photon–particle collisions (such as an electron) total energy and momentum are conserved, though the number of photons may not be.",
        "Arthur Compton's experiment (1924) on X-rays scattered by electrons confirmed that photons carry momentum. Einstein won the 1921 Nobel Prize for explaining the photoelectric effect; Millikan the 1923 prize for verifying it.",
      ],
    },
    {
      type: "trap",
      messages: ["A blue photon (450 nm) and a red photon (650 nm)."],
      question: {
        kind: "mcq",
        id: "photon.compare",
        question: "Which has more momentum?",
        options: [
          { text: "The blue photon", correct: true, feedback: "Yes. p = h/λ: shorter wavelength, more momentum (and more energy)." },
          { text: "The red photon", feedback: "p = h/λ: longer wavelength means less momentum." },
          { text: "Neither: photons have no mass, so no momentum", feedback: "Photons have no rest mass but do carry momentum h/λ." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the energy (in J and eV) and momentum of a photon of wavelength 500 nm, and the number of photons emitted per second by a 100 W lamp emitting only this light. ($h = 6.63 \\times 10^{-34}$ J s)",
      steps: [
        "$E = \\frac{hc}{\\lambda} = \\frac{6.63 \\times 10^{-34} \\times 3 \\times 10^8}{500 \\times 10^{-9}}$ $\\approx 3.98 \\times 10^{-19}$ J $\\approx 2.49$ eV.",
        "$p = \\frac{h}{\\lambda} = \\frac{6.63 \\times 10^{-34}}{500 \\times 10^{-9}}$ $\\approx 1.33 \\times 10^{-27}$ kg m/s.",
        "Photons per second $= \\frac{P}{E} = \\frac{100}{3.98 \\times 10^{-19}}$ $\\approx 2.5 \\times 10^{20}$.",
      ],
      answer: "3.98 × 10⁻¹⁹ J (2.49 eV); 1.33 × 10⁻²⁷ kg m/s; about 2.5 × 10²⁰ photons per second.",
    },
    {
      type: "explain-it",
      id: "photon.explain-picture",
      prompt: "Summarise the photon picture of electromagnetic radiation.",
      modelAnswer:
        "In its interaction with matter, radiation behaves as if made of particles called photons. Each photon has energy E = hν and momentum p = h/λ, and travels at speed c. All photons of a given frequency have the same energy and momentum whatever the intensity; a more intense beam simply has more photons crossing unit area per second. Photons are electrically neutral and not deflected by electric or magnetic fields. In collisions with particles, total energy and momentum are conserved, though photons may be created or absorbed.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "photon.exam-momentum",
          question: "Write the expression for the momentum of a photon of wavelength λ.",
          modelAnswer: "p = h/λ (= hν/c).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "photon.exam-ar-field",
          question:
            "**Assertion (A):** Photons are not deflected by a magnetic field.\n**Reason (R):** Photons are electrically neutral.",
          options: ar(0, [
            "Correct. No charge, no magnetic force.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "photon.exam-laser",
          question: "A laser emits 5.0 × 10¹⁵ photons per second of wavelength 663 nm. Find its power. ($h = 6.63 \\times 10^{-34}$ J s)",
          modelAnswer: "Energy of each photon: E = hc/λ = 6.63 × 10⁻³⁴ × 3 × 10⁸/(663 × 10⁻⁹) = 3.0 × 10⁻¹⁹ J.\nPower = 5.0 × 10¹⁵ × 3.0 × 10⁻¹⁹ = 1.5 × 10⁻³ W (1.5 mW).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "photon.exam-ratio",
          question: "Photons A and B have wavelengths 300 nm and 600 nm. The ratio of the energy of A to B is:",
          options: [
            { text: "2", correct: true, feedback: "Yes. E ∝ 1/λ." },
            { text: "1/2", feedback: "Shorter wavelength means more energy." },
            { text: "4", feedback: "E ∝ 1/λ, not 1/λ²." },
            { text: "1", feedback: "Energy depends on wavelength." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Photon", meaning: "A quantum of electromagnetic radiation, with energy hν, momentum h/λ and speed c." }],
      formulas: [
        { tex: "E = h\\nu = \\frac{hc}{\\lambda}", note: "Photon energy." },
        { tex: "p = \\frac{h}{\\lambda}", note: "Photon momentum." },
        { tex: "n = \\frac{P}{h\\nu}", note: "Photons per second from power P." },
      ],
      points: [
        "Same frequency → same E and p, whatever the intensity.",
        "Intensity ∝ number of photons per second per unit area.",
        "Neutral: not deflected by E or B fields.",
        "Compton (1924) confirmed photon momentum.",
      ],
      mistakes: ["Don't say photons have no momentum because they have no rest mass."],
      examTips: ["Number of photons per second = power ÷ energy per photon."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "photon.p-energy",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The energy of a photon depends on",
      "options": [
        {
          "text": "the speed of the photon",
          "feedback": "All photons travel at c."
        },
        {
          "text": "the intensity of the light",
          "feedback": "Intensity sets the number of photons."
        },
        {
          "text": "the metal it falls on",
          "feedback": "Photon energy is a property of the light."
        },
        {
          "text": "its frequency only",
          "correct": true,
          "feedback": "E = hν."
        }
      ]
    },
    {
      "id": "photon.p-600nm",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Find the energy (in eV) and the momentum of a photon of wavelength 600 nm. ($h = 6.63 \\times 10^{-34}$ J s, $hc = 1240$ eV nm)",
      "modelAnswer": "The energy is E = hc/λ = 1240/600 ≈ 2.07 eV.\nThe momentum is p = h/λ = 6.63 × 10⁻³⁴/(600 × 10⁻⁹) ≈ 1.1 × 10⁻²⁷ kg m/s."
    },
    {
      "id": "photon.p-photon-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Summarise the photon picture of light. Find the number of photons emitted per second by a 1.0 mW laser of wavelength 663 nm. ($h = 6.63 \\times 10^{-34}$ J s)",
      "modelAnswer": "In its interaction with matter, light behaves as if made of photons, each with energy E = hν and momentum p = h/λ, travelling at c.\nAll photons of one frequency have the same energy and momentum; a more intense beam has more photons per second.\nPhotons are electrically neutral and are not deflected by electric or magnetic fields.\nEach photon of 663 nm light has energy hc/λ = 6.63 × 10⁻³⁴ × 3 × 10⁸/(663 × 10⁻⁹) = 3.0 × 10⁻¹⁹ J.\nSo the number per second is 1.0 × 10⁻³/(3.0 × 10⁻¹⁹) ≈ 3.3 × 10¹⁵."
    },
    {
      "id": "photon.p-ar-same-energy",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Increasing the intensity of light of a given frequency does not change the energy of each photon.\n**Reason (R):** The energy of a photon depends only on its frequency.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. E = hν."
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
      "id": "photon.p-bulb",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A 60 W lamp emits light of wavelength 550 nm (assume all its power is light of this wavelength). Find the energy of each photon and the number of photons emitted per second. ($h = 6.63 \\times 10^{-34}$ J s)",
      "modelAnswer": "Each photon has energy E = hc/λ = 6.63 × 10⁻³⁴ × 3 × 10⁸/(550 × 10⁻⁹).\nSo E ≈ 3.6 × 10⁻¹⁹ J.\nThe number per second is 60/(3.6 × 10⁻¹⁹) ≈ 1.7 × 10²⁰."
    },
    {
      "id": "photon.p-case-laser",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A laser pointer of power 5.0 mW emits light of wavelength 663 nm. ($h = 6.63 \\times 10^{-34}$ J s)",
      "parts": [
        {
          "kind": "mcq",
          "id": "photon.p-case-laser-1",
          "question": "The energy of each photon is",
          "options": [
            {
              "text": "6.6 × 10⁻³⁴ J",
              "feedback": "That's h. Multiply by c/λ."
            },
            {
              "text": "3.0 × 10⁻²⁸ J",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "1.0 × 10⁻²⁷ J",
              "feedback": "That's h/λ, the momentum in kg m/s."
            },
            {
              "text": "3.0 × 10⁻¹⁹ J",
              "correct": true,
              "feedback": "hc/λ."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "photon.p-case-laser-2",
          "question": "The number of photons emitted per second is about",
          "options": [
            {
              "text": "1.5 × 10⁻²¹",
              "feedback": "Divide power by photon energy."
            },
            {
              "text": "1.7 × 10¹⁶",
              "correct": true,
              "feedback": "5.0 × 10⁻³/3.0 × 10⁻¹⁹."
            },
            {
              "text": "1.7 × 10¹³",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "6.0 × 10¹⁵",
              "feedback": "5 mW = 5 × 10⁻³ W."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "photon.p-case-laser-3",
          "question": "The momentum of each photon is",
          "options": [
            {
              "text": "zero",
              "feedback": "Photons carry momentum."
            },
            {
              "text": "9.0 × 10⁻¹¹ kg m/s",
              "feedback": "p = h/λ."
            },
            {
              "text": "3.0 × 10⁻¹⁹ kg m/s",
              "feedback": "That's the energy in J."
            },
            {
              "text": "1.0 × 10⁻²⁷ kg m/s",
              "correct": true,
              "feedback": "h/λ."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "photon.p-case-laser-4",
          "question": "Doubling the power at the same wavelength doubles",
          "options": [
            {
              "text": "the photon speed",
              "feedback": "Always c."
            },
            {
              "text": "the wavelength",
              "feedback": "Unchanged."
            },
            {
              "text": "the number of photons per second",
              "correct": true,
              "feedback": "Each photon's energy is unchanged."
            },
            {
              "text": "the energy of each photon",
              "feedback": "That depends on wavelength."
            }
          ]
        }
      ]
    },
    {
      "id": "photon.p-p-1ev",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The momentum of a photon of energy 1 eV is about",
      "options": [
        {
          "text": "1.6 × 10⁻¹⁹ kg m/s",
          "feedback": "Divide the energy in joules by c."
        },
        {
          "text": "4.8 × 10⁻¹¹ kg m/s",
          "feedback": "Divide, don't multiply, by c."
        },
        {
          "text": "zero",
          "feedback": "Photons have momentum."
        },
        {
          "text": "5.3 × 10⁻²⁸ kg m/s",
          "correct": true,
          "feedback": "p = E/c = 1.6 × 10⁻¹⁹/3 × 10⁸."
        }
      ]
    },
    {
      "id": "photon.p-same-lambda",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A photon and an electron each have a wavelength of 0.50 nm. Find the energy of the photon and the kinetic energy of the electron. Why are they so different? ($hc = 1240$ eV nm)",
      "modelAnswer": "The photon's energy is E = hc/λ = 1240/0.50 = 2480 eV.\nFor the electron, λ = 1.227/√V nm gives √V = 2.45, so V ≈ 6.0 and K ≈ 6.0 eV.\nBoth have the same momentum h/λ, but a photon's energy is pc while an electron's is p²/2m, which is much smaller for this momentum."
    },
    {
      "id": "photon.p-laser-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A 2.0 mW laser of wavelength 400 nm shines on sodium (work function 2.75 eV). Find the number of photons per second, the maximum kinetic energy of the photoelectrons, the stopping potential, and the maximum possible photocurrent if every photon released an electron. ($h = 6.63 \\times 10^{-34}$ J s)",
      "modelAnswer": "Each photon has energy hc/λ = 6.63 × 10⁻³⁴ × 3 × 10⁸/(400 × 10⁻⁹) ≈ 4.97 × 10⁻¹⁹ J ≈ 3.10 eV.\nThe number of photons per second is 2.0 × 10⁻³/(4.97 × 10⁻¹⁹) ≈ 4.0 × 10¹⁵.\nThe maximum kinetic energy is K_max = 3.10 − 2.75 = 0.35 eV.\nSo the stopping potential is 0.35 V.\nIf every photon released an electron, the current would be 4.0 × 10¹⁵ × 1.6 × 10⁻¹⁹ ≈ 6.4 × 10⁻⁴ A (in practice it is much smaller)."
    },
  ],
  // practice-bank:end
};
