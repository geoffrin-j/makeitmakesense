import type { Topic } from "../../schema";
import { ar } from "../shared";

export const dualBehaviour: Topic = {
  id: "dual-behaviour",
  title: "Dual behaviour of matter and the uncertainty principle",
  summary: "A moving cricket ball has a wavelength too. So does an electron, and for the electron it changes everything.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "If light can act like particles, de Broglie asked in 1924, can particles act like waves?",
        "A cricket ball bowled at 40 m s⁻¹ would have a 'wavelength' of about 10⁻³⁴ m.",
      ],
      question: {
        kind: "mcq",
        id: "dual-behaviour.cricket",
        question: "Why do we never notice a cricket ball behaving like a wave?",
        options: [
          {
            text: "Its wavelength is far too tiny to detect",
            correct: true,
            feedback: "Yes. 10⁻³⁴ m is unimaginably smaller than an atom. For an electron, the wavelength is about the size of an atom, so it matters.",
          },
          { text: "Only charged objects have wavelengths", feedback: "Every moving object has a de Broglie wavelength; it just gets tinier as mass grows." },
          { text: "It's moving too slowly", feedback: "Moving faster makes the wavelength even smaller. The real reason is the ball's large mass." },
        ],
      },
    },
    {
      type: "name-it",
      term: "de Broglie relation",
      statement:
        "Every moving particle has wave properties. Its wavelength depends on its momentum $p = mv$. This was confirmed when electrons were shown to diffract like waves, and it's the basis of the electron microscope.",
      formula: "\\lambda = \\dfrac{h}{mv} = \\dfrac{h}{p}",
    },
    {
      type: "predict",
      messages: ["An electron ($m = 9.11 \\times 10^{-31}$ kg) moves at $1.0 \\times 10^6$ m s⁻¹."],
      question: {
        kind: "mcq",
        id: "dual-behaviour.electron",
        question: "What's its de Broglie wavelength?",
        options: [
          { text: "About 727 pm", correct: true, feedback: "Yes. 6.626 × 10⁻³⁴ ÷ (9.11 × 10⁻³¹ × 10⁶) = 7.27 × 10⁻¹⁰ m." },
          { text: "About 10⁻³⁴ m", feedback: "That's the cricket ball. The electron's tiny mass makes its wavelength far larger." },
          { text: "About 6 × 10⁸ m", feedback: "That would be dividing the wrong way. λ = h ÷ (mv)." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Waves are spread out, so you can't pin down exactly where a wave is. Heisenberg (1927) turned this into a principle.",
        "To 'see' an electron, you must hit it with light of very short wavelength, and that photon's energy knocks the electron, changing its velocity. Measuring position disturbs momentum.",
      ],
    },
    {
      type: "trap",
      messages: ["**Heisenberg's uncertainty principle:** $\\Delta x \\times \\Delta p_x \\geq \\dfrac{h}{4\\pi}$. You can't know both the exact position and exact momentum of an electron at the same time."],
      question: {
        kind: "mcq",
        id: "dual-behaviour.instruments",
        question: "Will better instruments one day remove this uncertainty?",
        options: [
          { text: "Yes, it's due to imperfect equipment", feedback: "It's a fundamental limit of nature, not a flaw in instruments." },
          {
            text: "No, it's a fundamental property of matter",
            correct: true,
            feedback: "Yes. Even perfect instruments can't beat it.",
          },
        ],
      },
      after: [
        "So the idea of an electron moving in a fixed orbit (Bohr) has no meaning. We can only talk about the **probability** of finding an electron somewhere. That leads to orbitals.",
        "For everyday objects, the uncertainty is negligibly small; it matters only for microscopic particles.",
      ],
    },
    {
      type: "worked",
      problem: "An electron has a kinetic energy of 1.0 × 10⁻¹⁷ J. Find its de Broglie wavelength. ($m_e$ = 9.11 × 10⁻³¹ kg, $h$ = 6.626 × 10⁻³⁴ J s)",
      steps: [
        "Speed from kinetic energy: $v$ = √(2KE/$m$) = √(2 × 1.0 × 10⁻¹⁷ ÷ 9.11 × 10⁻³¹) = √(2.20 × 10¹³) = 4.69 × 10⁶ m s⁻¹.",
        "Momentum: $p = mv$ = 9.11 × 10⁻³¹ × 4.69 × 10⁶ = 4.27 × 10⁻²⁴ kg m s⁻¹.",
        "λ = $h/p$ = 6.626 × 10⁻³⁴ ÷ 4.27 × 10⁻²⁴ = 1.55 × 10⁻¹⁰ m.",
      ],
      answer: "λ ≈ 1.55 × 10⁻¹⁰ m (155 pm), about the size of an atom. That's why electrons diffract off crystals.",
    },
    {
      type: "worked",
      problem: "Compare the minimum uncertainty in velocity for (a) an electron located to within 1 nm and (b) a 0.15 kg cricket ball located to within 1 mm.",
      steps: [
        "From $\\Delta x \\times m\\Delta v \\geq h/4\\pi$: $\\Delta v \\geq h/(4\\pi m \\Delta x)$.",
        "(a) Electron: Δv ≥ 6.626 × 10⁻³⁴ ÷ (4π × 9.11 × 10⁻³¹ × 1 × 10⁻⁹) = 5.8 × 10⁴ m s⁻¹.",
        "(b) Ball: Δv ≥ 6.626 × 10⁻³⁴ ÷ (4π × 0.15 × 1 × 10⁻³) = 3.5 × 10⁻³¹ m s⁻¹.",
      ],
      answer: "The electron's speed is uncertain by about 58 km/s, which is enormous. The ball's uncertainty is far too small ever to notice.",
    },
    {
      type: "explain-it",
      id: "dual-behaviour.explain-orbits",
      prompt: "How does Heisenberg's uncertainty principle rule out Bohr's idea of fixed orbits?",
      modelAnswer:
        "A fixed orbit means knowing exactly where the electron is and exactly how fast it's moving at every moment. The uncertainty principle says you can't know both position and momentum of an electron precisely at the same time (Δx·Δp ≥ h/4π). So a well-defined path (orbit) can't exist for an electron; we can only describe the probability of finding it in a region.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "dual-behaviour.exam-heisenberg",
          question: "State Heisenberg's uncertainty principle.",
          modelAnswer:
            "It is impossible to determine simultaneously the exact position and exact momentum (or velocity) of an electron: $\\Delta x \\times \\Delta p_x \\geq h/4\\pi$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "dual-behaviour.exam-ar-ball",
          question:
            "**Assertion (A):** The wave nature of a cricket ball cannot be observed.\n**Reason (R):** Because of its large mass, its de Broglie wavelength is extremely small.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true: λ = h/mv.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "dual-behaviour.exam-uncertainty",
          question: "The position of an electron is known to within 0.1 Å (10⁻¹¹ m). Find the minimum uncertainty in its velocity. ($m_e = 9.11 \\times 10^{-31}$ kg)",
          modelAnswer:
            "Δv ≥ h ÷ (4π m Δx) = 6.626 × 10⁻³⁴ ÷ (4 × 3.14 × 9.11 × 10⁻³¹ × 10⁻¹¹)\n≈ 5.79 × 10⁶ m s⁻¹. That's so large that the electron's velocity is essentially unknown.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "dual-behaviour.exam-proton",
          question: "An electron and a proton move at the same speed. Compared with the proton, the electron's de Broglie wavelength is:",
          options: [
            { text: "About 1836 times longer", correct: true, feedback: "Yes. λ ∝ 1/m, and the proton is about 1836 times heavier." },
            { text: "The same", feedback: "Same speed, but different masses. λ = h/mv." },
            { text: "About 1836 times shorter", feedback: "Lighter particles have **longer** wavelengths." },
            { text: "Zero", feedback: "Every moving particle has a wavelength." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Dual behaviour of matter", meaning: "Moving particles like electrons show both particle and wave properties (de Broglie, 1924)." },
        { term: "Heisenberg's uncertainty principle", meaning: "The exact position and exact momentum of an electron cannot both be known at the same time (1927)." },
      ],
      formulas: [
        { tex: "\\lambda = \\dfrac{h}{mv} = \\dfrac{h}{p}", note: "de Broglie wavelength.", units: "m" },
        { tex: "\\Delta x \\cdot \\Delta p_x \\geq \\dfrac{h}{4\\pi}", note: "Uncertainty principle; also $\\Delta x \\cdot \\Delta v_x \\geq h/4\\pi m$.", units: "J s" },
      ],
      points: [
        "Electron diffraction confirmed de Broglie's idea; used in electron microscopes.",
        "Large objects: negligible wavelength and uncertainty.",
        "Uncertainty principle rules out definite orbits; leads to probability (orbitals).",
      ],
      mistakes: [
        "Don't use grams in $\\lambda = h/mv$; use kg.",
        "Don't say wave nature is noticeable for everyday objects.",
      ],
      examTips: [
        "Use SI units throughout: kg, m, m s⁻¹, J s.",
        "In uncertainty numericals, use Δp = mΔv.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "dual-behaviour.p-de-broglie-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) State de Broglie's relation. (b) Find the wavelength of an electron moving at $1.0 \\times 10^6$ m s⁻¹. (c) Why don't we notice the wave nature of everyday objects? ($h = 6.626 \\times 10^{-34}$ J s, $m_e = 9.1 \\times 10^{-31}$ kg)",
      "modelAnswer": "(a) De Broglie proposed that every moving particle has a wave nature, with wavelength $\\lambda = h/mv$.\nThe wavelength is inversely proportional to the momentum of the particle.\n(b) For the electron, $\\lambda = \\dfrac{6.626 \\times 10^{-34}}{9.1 \\times 10^{-31} \\times 1.0 \\times 10^6} \\approx 7.3 \\times 10^{-10}$ m, comparable to atomic sizes.\n(c) Everyday objects have huge momenta compared with electrons, so their wavelengths are far too small to detect.\nSo wave nature matters only for very small particles such as electrons."
    },
    {
      "id": "dual-behaviour.p-electron-lambda",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Find the de Broglie wavelength of an electron moving at $2.0 \\times 10^6$ m s⁻¹. ($h = 6.626 \\times 10^{-34}$ J s, $m_e = 9.1 \\times 10^{-31}$ kg)",
      "modelAnswer": "The de Broglie wavelength is $\\lambda = h/mv$, so it depends on the electron's momentum.\nSubstituting gives $\\lambda = \\dfrac{6.626 \\times 10^{-34}}{9.1 \\times 10^{-31} \\times 2.0 \\times 10^6} \\approx 3.6 \\times 10^{-10}$ m, i.e. 0.36 nm."
    },
    {
      "id": "dual-behaviour.p-uncertainty",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "State Heisenberg's uncertainty principle. Find the least uncertainty in the velocity of an electron whose position is known to within $1 \\times 10^{-10}$ m. ($h = 6.626 \\times 10^{-34}$ J s, $m_e = 9.1 \\times 10^{-31}$ kg)",
      "modelAnswer": "It is impossible to know exactly both the position and the momentum of a particle at the same time: $\\Delta x\\,\\Delta p \\ge h/4\\pi$.\nDividing by the mass, the uncertainty in velocity is $\\Delta v \\ge \\dfrac{h}{4\\pi m\\Delta x} = \\dfrac{6.626 \\times 10^{-34}}{4\\pi \\times 9.1 \\times 10^{-31} \\times 10^{-10}}$.\nThe least uncertainty in velocity is about $5.8 \\times 10^5$ m s⁻¹, so fixed electron orbits make no sense."
    },
    {
      "id": "dual-behaviour.p-ar-electron-wave",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Electrons do not show wave nature.\n**Reason (R):** Electron diffraction has been observed experimentally.",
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
          "feedback": "A is false: electron diffraction proves their wave nature."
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
      "id": "dual-behaviour.p-case-matter-waves",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "De Broglie proposed that moving particles have wavelength $\\lambda = h/mv$. Heisenberg showed that position and momentum can't both be known exactly: $\\Delta x\\,\\Delta p \\ge h/4\\pi$. ($h = 6.626 \\times 10^{-34}$ J s, $m_e = 9.1 \\times 10^{-31}$ kg)",
      "parts": [
        {
          "kind": "mcq",
          "id": "dual-behaviour.p-case-matter-waves-1",
          "question": "An electron moving at $3.0 \\times 10^6$ m s⁻¹ has a wavelength of about",
          "options": [
            {
              "text": "$2.2 \\times 10^{-24}$ m",
              "feedback": "Divide h by mv."
            },
            {
              "text": "$7.3 \\times 10^{-10}$ m",
              "feedback": "That's at 1 × 10⁶ m s⁻¹."
            },
            {
              "text": "$2.4 \\times 10^{-10}$ m",
              "correct": true,
              "feedback": "$6.626 \\times 10^{-34}/(9.1 \\times 10^{-31} \\times 3 \\times 10^6)$."
            },
            {
              "text": "$2.4 \\times 10^{-4}$ m",
              "feedback": "Check the powers of ten."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dual-behaviour.p-case-matter-waves-2",
          "question": "If the electron's speed doubles, its wavelength",
          "options": [
            {
              "text": "becomes a quarter",
              "feedback": "It's 1/v, not 1/v²."
            },
            {
              "text": "doubles",
              "feedback": "Faster means shorter wavelength."
            },
            {
              "text": "halves",
              "correct": true,
              "feedback": "$\\lambda \\propto 1/v$."
            },
            {
              "text": "is unchanged",
              "feedback": "It depends on speed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dual-behaviour.p-case-matter-waves-3",
          "question": "The uncertainty principle means that, for an electron,",
          "options": [
            {
              "text": "its charge is uncertain",
              "feedback": "It's about position and momentum."
            },
            {
              "text": "its mass is uncertain",
              "feedback": "It's about position and momentum."
            },
            {
              "text": "we can't know its exact path (orbit)",
              "correct": true,
              "feedback": "Position and momentum can't both be exact."
            },
            {
              "text": "it has no momentum",
              "feedback": "It's about uncertainty."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dual-behaviour.p-case-matter-waves-4",
          "question": "The uncertainty principle is important for",
          "options": [
            {
              "text": "only photons",
              "feedback": "It applies to all particles."
            },
            {
              "text": "all objects equally",
              "feedback": "It matters only for tiny masses."
            },
            {
              "text": "cars and cricket balls",
              "feedback": "Their uncertainties are tiny."
            },
            {
              "text": "microscopic particles such as electrons",
              "correct": true,
              "feedback": "For large objects the uncertainty is negligible."
            }
          ]
        }
      ]
    },
    {
      "id": "dual-behaviour.p-uncertainty-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) State Heisenberg's uncertainty principle. (b) Find the least uncertainty in velocity for a 25 g ball whose position is known to within $10^{-5}$ m. (c) Find it for an electron known to within $10^{-10}$ m. (d) What do these results show? ($h = 6.626 \\times 10^{-34}$ J s, $m_e = 9.1 \\times 10^{-31}$ kg)",
      "modelAnswer": "(a) It is impossible to determine both the exact position and the exact momentum of a particle at the same time: $\\Delta x\\,\\Delta p \\ge h/4\\pi$.\n(b) For the ball, $\\Delta v \\ge \\dfrac{6.626 \\times 10^{-34}}{4\\pi \\times 0.025 \\times 10^{-5}} \\approx 2.1 \\times 10^{-28}$ m s⁻¹.\n(c) For the electron, $\\Delta v \\ge \\dfrac{6.626 \\times 10^{-34}}{4\\pi \\times 9.1 \\times 10^{-31} \\times 10^{-10}} \\approx 5.8 \\times 10^5$ m s⁻¹.\n(d) For the ball the uncertainty is far too small to matter, but for the electron it is huge.\nSo the electron can't be given a fixed path, and Bohr's idea of definite orbits has to be replaced by orbitals (probabilities)."
    },
  ],
  // practice-bank:end
};
