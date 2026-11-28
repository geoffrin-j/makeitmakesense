import type { Topic } from "../../schema";
import { ar } from "../shared";

export const deBroglie: Topic = {
  id: "de-broglie",
  title: "Matter waves: the de Broglie wavelength",
  summary: "If light can act like particles, can particles act like waves? De Broglie said yes, and electron microscopes prove him right.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A cricket ball (0.16 kg) is bowled at 40 m/s. An electron in a TV tube moves at about 10⁷ m/s."],
      question: {
        kind: "mcq",
        id: "de-broglie.ball",
        question: "If both have a wavelength λ = h/(mv), why do we never see the ball diffract?",
        options: [
          {
            text: "The ball's wavelength (about 10⁻³⁴ m) is far too small to detect",
            correct: true,
            feedback: "Yes. h is tiny, so for everyday masses λ is unimaginably small. For an electron, it's about 10⁻¹⁰ m, the size of atoms: easy to show.",
          },
          { text: "Only particles smaller than atoms have wavelengths", feedback: "Every moving particle has one; for big objects it's just too tiny to matter." },
          { text: "The ball is moving too slowly to have a wavelength", feedback: "Slower means longer λ, but the huge mass still makes it tiny." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Light shows wave properties (interference, diffraction, polarisation) and particle properties (photoelectric effect). In 1924 Louis de Broglie argued that nature is symmetrical: if radiation is dual, matter should be too.",
      ],
    },
    {
      type: "name-it",
      term: "de Broglie relation",
      statement:
        "A particle of momentum $p$ has an associated **matter wave** of wavelength λ. The left side (λ) is a wave property; the right side ($p$) is a particle property; Planck's constant links them. For a photon, $p = h/\\lambda$ gives back its ordinary wavelength.",
      formula: "\\lambda = \\frac{h}{p} = \\frac{h}{mv}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "de-broglie.compare",
        question: "An electron and a proton move with the same speed. Which has the longer de Broglie wavelength?",
        options: [
          { text: "The electron", correct: true, feedback: "Yes. Same v, smaller mass, smaller momentum, longer λ = h/mv." },
          { text: "The proton", feedback: "The proton is about 1836 times heavier: more momentum, shorter λ." },
          { text: "Equal", feedback: "Same speed but different masses: different momenta." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Wavelength of an electron accelerated through a potential V",
      steps: [
        "An electron (charge e, mass m) starting from rest and accelerated through potential difference V gains kinetic energy $K = eV$.",
        "$K = \\frac{p^2}{2m}$, so $p = \\sqrt{2mK} = \\sqrt{2meV}$.",
        "de Broglie: $\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2meV}}$.",
        "Substituting $h = 6.63 \\times 10^{-34}$ J s, $m = 9.11 \\times 10^{-31}$ kg, $e = 1.60 \\times 10^{-19}$ C: $\\lambda = \\frac{1.227}{\\sqrt V}$ nm, with V in volts.",
      ],
      result: "\\lambda = \\frac{h}{\\sqrt{2meV}} = \\frac{1.227}{\\sqrt{V}}\\ \\text{nm}",
    },
    {
      type: "trap",
      messages: ["An electron is accelerated through 100 V; another through 400 V."],
      question: {
        kind: "mcq",
        id: "de-broglie.ratio",
        question: "How do their de Broglie wavelengths compare?",
        options: [
          { text: "The 400 V electron's is half as long", correct: true, feedback: "Yes. λ ∝ 1/√V: four times the voltage halves λ." },
          { text: "The 400 V electron's is a quarter as long", feedback: "λ ∝ 1/√V, not 1/V." },
          { text: "The 400 V electron's is twice as long", feedback: "Faster electrons have shorter wavelengths." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the de Broglie wavelength of (a) an electron accelerated through 150 V and (b) a 0.15 kg ball moving at 30 m/s. ($h = 6.63 \\times 10^{-34}$ J s)",
      steps: [
        "(a) $\\lambda = \\frac{1.227}{\\sqrt{150}}$ nm $\\approx \\frac{1.227}{12.25}$ $\\approx 0.100$ nm $= 1.0 \\times 10^{-10}$ m: about the size of an atom.",
        "(b) $\\lambda = \\frac{h}{mv} = \\frac{6.63 \\times 10^{-34}}{0.15 \\times 30}$ $\\approx 1.5 \\times 10^{-34}$ m.",
      ],
      answer: "(a) about 0.1 nm, measurable by diffraction from crystals; (b) about 10⁻³⁴ m, far too small to observe.",
    },
    {
      type: "explain-it",
      id: "de-broglie.explain",
      prompt: "Why are wave effects observable for electrons but not for everyday objects?",
      modelAnswer:
        "The de Broglie wavelength is λ = h/mv, and Planck's constant is very small (6.63 × 10⁻³⁴ J s). For everyday objects with large mass, λ is extremely small (around 10⁻³⁴ m), much smaller than any opening or obstacle, so no diffraction or interference can be seen. An electron has a tiny mass, so even at high speed its wavelength is about 10⁻¹⁰ m, comparable to the spacing of atoms in crystals, which can diffract electrons and reveal their wave nature.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "de-broglie.exam-define",
          question: "Write the de Broglie relation.",
          modelAnswer: "λ = h/p = h/mv, where p is the momentum of the particle.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "de-broglie.exam-ar-heavier",
          question:
            "**Assertion (A):** A heavier particle has a shorter de Broglie wavelength than a lighter one moving at the same speed.\n**Reason (R):** The de Broglie wavelength is inversely proportional to momentum.",
          options: ar(0, [
            "Correct. More mass at the same speed means more momentum.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "de-broglie.exam-derive",
          question: "Show that the de Broglie wavelength of an electron accelerated through V volts is $h/\\sqrt{2meV}$.",
          modelAnswer:
            "The electron gains kinetic energy K = eV from rest.\nSince K = p²/2m, its momentum is p = √(2mK) = √(2meV).\nSo λ = h/p = h/√(2meV).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "de-broglie.exam-same-k",
          question: "An electron and a proton have the same kinetic energy. The ratio λ_e/λ_p is about:",
          options: [
            { text: "43", correct: true, feedback: "Yes. λ = h/√(2mK), so λ_e/λ_p = √(m_p/m_e) = √1836 ≈ 43." },
            { text: "1836", feedback: "λ depends on √m at fixed K." },
            { text: "1", feedback: "Same K but different masses gives different momenta." },
            { text: "1/43", feedback: "The lighter electron has the longer wavelength." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "de Broglie wavelength", meaning: "The wavelength λ = h/p associated with a moving particle of momentum p." }],
      formulas: [
        { tex: "\\lambda = \\frac{h}{p} = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}}", note: "Any particle." },
        { tex: "\\lambda = \\frac{h}{\\sqrt{2meV}} = \\frac{1.227}{\\sqrt V}\\ \\text{nm}", note: "Electron accelerated through V volts." },
      ],
      points: [
        "Wave nature of light: interference, diffraction, polarisation. Particle nature: photoelectric effect, Compton effect.",
        "Heavier or faster → shorter λ; everyday objects: λ ~ 10⁻³⁴ m, unobservable.",
        "Electron at ~100 V: λ ~ 0.1 nm, comparable to atomic spacing.",
      ],
      mistakes: ["Don't use λ ∝ 1/V: it's 1/√V for accelerated electrons."],
      examTips: ["Use 1.227/√V nm for electrons to save time."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "de-broglie.p-ar-ball",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The de Broglie wavelength of a moving cricket ball is easily observed.\n**Reason (R):** The de Broglie wavelength is directly proportional to mass.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: it's about 10⁻³⁴ m."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: λ = h/mv is inversely proportional to mass, and far too small to observe for a ball."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "de-broglie.p-electron-100",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Find the de Broglie wavelength of an electron accelerated through 100 V, and its momentum. ($h = 6.63 \\times 10^{-34}$ J s)",
      "modelAnswer": "For an electron, λ = 1.227/√V nm.\nSo λ = 1.227/√100 = 0.123 nm = 1.23 × 10⁻¹⁰ m.\nIts momentum is p = h/λ = 6.63 × 10⁻³⁴/(1.23 × 10⁻¹⁰) ≈ 5.4 × 10⁻²⁴ kg m/s."
    },
    {
      "id": "de-broglie.p-case-microscope",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "An electron microscope accelerates electrons through 10 kV. Their short de Broglie wavelength lets it show details far smaller than an ordinary light microscope can.",
      "parts": [
        {
          "kind": "mcq",
          "id": "de-broglie.p-case-microscope-1",
          "question": "The de Broglie wavelength is about",
          "options": [
            {
              "text": "1.23 nm",
              "feedback": "√10 000 = 100."
            },
            {
              "text": "0.0123 nm",
              "correct": true,
              "feedback": "1.227/√10000 nm."
            },
            {
              "text": "12.3 nm",
              "feedback": "Divide 1.227 by 100."
            },
            {
              "text": "0.123 nm",
              "feedback": "That's for 100 V."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "de-broglie.p-case-microscope-2",
          "question": "Compared with visible light (about 500 nm), this wavelength is",
          "options": [
            {
              "text": "about 40 000 times shorter",
              "correct": true,
              "feedback": "500/0.0123 ≈ 40 000."
            },
            {
              "text": "10 times shorter",
              "feedback": "Far more than 10."
            },
            {
              "text": "longer",
              "feedback": "It's much shorter."
            },
            {
              "text": "about the same",
              "feedback": "It's far shorter."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "de-broglie.p-case-microscope-3",
          "question": "A shorter wavelength lets the microscope",
          "options": [
            {
              "text": "see colours",
              "feedback": "Electrons don't show colour."
            },
            {
              "text": "magnify less",
              "feedback": "It's about resolving detail."
            },
            {
              "text": "work without lenses",
              "feedback": "It uses magnetic lenses."
            },
            {
              "text": "resolve finer detail",
              "correct": true,
              "feedback": "Diffraction limits resolution to about the wavelength."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "de-broglie.p-case-microscope-4",
          "question": "If the voltage is increased, the wavelength",
          "options": [
            {
              "text": "becomes zero",
              "feedback": "It shrinks but never vanishes."
            },
            {
              "text": "stays the same",
              "feedback": "It depends on V."
            },
            {
              "text": "increases",
              "feedback": "Faster electrons have shorter λ."
            },
            {
              "text": "decreases",
              "correct": true,
              "feedback": "λ ∝ 1/√V."
            }
          ]
        }
      ]
    },
    {
      "id": "de-broglie.p-four-v",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "If the accelerating voltage for an electron is made four times as large, its de Broglie wavelength becomes",
      "options": [
        {
          "text": "four times",
          "feedback": "It decreases."
        },
        {
          "text": "a quarter",
          "feedback": "λ ∝ 1/√V, not 1/V."
        },
        {
          "text": "double",
          "feedback": "Faster electrons have shorter λ."
        },
        {
          "text": "half",
          "correct": true,
          "feedback": "λ ∝ 1/√V."
        }
      ]
    },
    {
      "id": "de-broglie.p-proton",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Find the de Broglie wavelength of a proton moving at 1.0 × 10⁵ m/s. ($h = 6.63 \\times 10^{-34}$ J s, $m_p = 1.67 \\times 10^{-27}$ kg)",
      "modelAnswer": "λ = h/(m_p v) = 6.63 × 10⁻³⁴/(1.67 × 10⁻²⁷ × 1.0 × 10⁵).\nSo λ ≈ 4.0 × 10⁻¹² m."
    },
    {
      "id": "de-broglie.p-derive-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Derive the de Broglie wavelength of an electron accelerated from rest through a potential difference V. An electron and a proton are each accelerated through 100 V: find the ratio of their wavelengths.",
      "modelAnswer": "The electron gains kinetic energy K = eV from rest.\nSince K = p²/2m, its momentum is p = √(2mK) = √(2meV).\nSo its de Broglie wavelength is λ = h/p = h/√(2meV) ≈ 1.227/√V nm.\nThe proton has the same charge, so it gains the same kinetic energy eV; then λ ∝ 1/√m.\nSo λ_e/λ_p = √(m_p/m_e) = √1836 ≈ 43."
    },
    {
      "id": "de-broglie.p-photon-electron",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A photon and an electron both have a wavelength of 1 nm. Which has more energy?",
      "options": [
        {
          "text": "They are equal",
          "feedback": "Same λ means same momentum, but E = pc for photons and p²/2m for electrons."
        },
        {
          "text": "Neither has energy",
          "feedback": "Both carry energy."
        },
        {
          "text": "The photon (about 1240 eV against about 1.5 eV)",
          "correct": true,
          "feedback": "Photon E = hc/λ; electron K = (1.227/1)² eV ≈ 1.5 eV."
        },
        {
          "text": "The electron",
          "feedback": "Compare: 1240 eV vs 1.5 eV."
        }
      ]
    },
    {
      "id": "de-broglie.p-ar-crystal",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Electrons can be diffracted by crystals.\n**Reason (R):** De Broglie put forward his hypothesis in 1924.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but the date doesn't explain diffraction (it's because λ is comparable to atomic spacing)."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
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
      "id": "de-broglie.p-find-v",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Through what potential difference must an electron be accelerated from rest to have a de Broglie wavelength of 0.10 nm?",
      "modelAnswer": "For an electron, λ = 1.227/√V nm, so √V = 1.227/0.10 = 12.27.\nSquaring gives the accelerating potential difference: V = 12.27² ≈ 151 V."
    },
    {
      "id": "de-broglie.p-case-diffraction",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Electrons accelerated through 54 V are fired at a nickel crystal, whose atomic planes are about 0.2 nm apart. A strong reflected beam appears at a particular angle, just as X-rays of similar wavelength would give.",
      "parts": [
        {
          "kind": "mcq",
          "id": "de-broglie.p-case-diffraction-1",
          "question": "The de Broglie wavelength of the electrons is about",
          "options": [
            {
              "text": "0.0167 nm",
              "feedback": "1.227/7.35 ≈ 0.167."
            },
            {
              "text": "0.167 nm",
              "correct": true,
              "feedback": "1.227/√54."
            },
            {
              "text": "22.7 nm",
              "feedback": "Divide 1.227 by √54."
            },
            {
              "text": "1.67 nm",
              "feedback": "Check: √54 ≈ 7.35."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "de-broglie.p-case-diffraction-2",
          "question": "This wavelength is",
          "options": [
            {
              "text": "much larger than the spacing",
              "feedback": "It's about the same size."
            },
            {
              "text": "zero",
              "feedback": "Moving electrons have a wavelength."
            },
            {
              "text": "comparable to the spacing of atoms in the crystal",
              "correct": true,
              "feedback": "So the crystal acts like a grating."
            },
            {
              "text": "the same as visible light",
              "feedback": "Visible light is about 400–700 nm."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "de-broglie.p-case-diffraction-3",
          "question": "The observation shows that electrons",
          "options": [
            {
              "text": "are photons",
              "feedback": "They're particles with wave behaviour."
            },
            {
              "text": "are positively charged",
              "feedback": "They're negative."
            },
            {
              "text": "have no mass",
              "feedback": "They have mass."
            },
            {
              "text": "have wave properties",
              "correct": true,
              "feedback": "Diffraction is a wave effect."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "de-broglie.p-case-diffraction-4",
          "question": "If the voltage were raised to 216 V (4 × 54), the wavelength would be about",
          "options": [
            {
              "text": "0.334 nm",
              "feedback": "It decreases."
            },
            {
              "text": "0.167 nm",
              "feedback": "It depends on V."
            },
            {
              "text": "0.083 nm",
              "correct": true,
              "feedback": "Halved: λ ∝ 1/√V."
            },
            {
              "text": "0.042 nm",
              "feedback": "λ ∝ 1/√V, not 1/V."
            }
          ]
        }
      ]
    },
    {
      "id": "de-broglie.p-dual-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "What is meant by the dual nature of matter? State de Broglie's hypothesis. Compare the de Broglie wavelengths of a 0.15 kg ball at 30 m/s and an electron accelerated through 150 V, and explain why only one shows wave effects. ($h = 6.63 \\times 10^{-34}$ J s)",
      "modelAnswer": "Radiation shows both wave properties (interference, diffraction) and particle properties (photoelectric effect); de Broglie proposed that matter, too, has both.\nDe Broglie's hypothesis: a moving particle of momentum p has an associated wave of wavelength λ = h/p = h/mv.\nFor the ball, λ = 6.63 × 10⁻³⁴/(0.15 × 30) ≈ 1.5 × 10⁻³⁴ m.\nFor the electron, λ = 1.227/√150 nm ≈ 0.10 nm = 1.0 × 10⁻¹⁰ m.\nThe ball's wavelength is far smaller than anything it could pass through, so no wave effects appear, whereas the electron's is comparable to atomic spacings, so crystals diffract electrons."
    },
  ],
  // practice-bank:end
};
