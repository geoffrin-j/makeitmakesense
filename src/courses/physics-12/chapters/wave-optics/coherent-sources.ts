import type { Topic } from "../../schema";
import { ar } from "../shared";

export const coherentSources: Topic = {
  id: "coherent-sources",
  title: "Coherent and incoherent addition of waves",
  summary: "Two torches pointed at one wall never make dark stripes. Two slits lit by one lamp do. Coherence is the difference.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Shine two identical torches on the same patch of wall. The patch just gets uniformly brighter: no dark and bright stripes."],
      question: {
        kind: "mcq",
        id: "coherent-sources.torches",
        question: "Why don't the two beams interfere visibly?",
        options: [
          {
            text: "Their phase difference keeps changing randomly, so any pattern shifts too fast to see",
            correct: true,
            feedback: "Yes. Light from ordinary sources changes phase abruptly about every 10⁻¹⁰ s. The sources are incoherent, so their intensities simply add.",
          },
          { text: "Light waves can't interfere", feedback: "They can, if the sources keep a fixed phase relationship: Young showed it." },
          { text: "The beams are too bright", feedback: "Brightness isn't the issue; the phase relationship is." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "By the **superposition principle**, the resultant displacement at a point is the sum of the displacements of the separate waves.",
        "Two sources are **coherent** if the phase difference between their waves at any point stays constant with time. Then at some points crests always meet crests (bright), and at others crests always meet troughs (dark).",
      ],
    },
    {
      type: "name-it",
      term: "Constructive and destructive interference",
      statement:
        "For two coherent sources in phase, at a point P with **path difference** $S_2P - S_1P$: constructive interference (maximum intensity) when it equals $n\\lambda$; destructive interference (minimum) when it equals $(n + \\tfrac12)\\lambda$, $n = 0, 1, 2, \\dots$",
      formula: "S_2P - S_1P = n\\lambda \\ (\\text{bright}), \\qquad (n + \\tfrac{1}{2})\\lambda \\ (\\text{dark})",
    },
    {
      type: "predict",
      messages: ["Each wave alone gives intensity $I_0$ at P. At a point of constructive interference, the amplitudes add: $2a$."],
      question: {
        kind: "mcq",
        id: "coherent-sources.4i0",
        question: "What is the intensity there?",
        options: [
          { text: "$4I_0$", correct: true, feedback: "Yes. Intensity ∝ amplitude²: $(2a)^2 = 4a^2$. The energy isn't created: dark points get zero, so the average stays $2I_0$." },
          { text: "$2I_0$", feedback: "That's the average, or what incoherent sources give. Coherent amplitudes add first: $(2a)^2$." },
          { text: "$I_0$", feedback: "The amplitude doubles, so the intensity quadruples." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Resultant intensity",
      statement:
        "For two coherent waves of equal intensity $I_0$ with phase difference φ at a point, the resultant intensity is below. φ = 0, ±2π, … gives $4I_0$; φ = ±π, ±3π, … gives 0. For **incoherent** sources φ varies randomly, the average of $\\cos^2$ is ½, and $I = 2I_0$ everywhere: the intensities just add.",
      formula: "I = 4I_0\\cos^2\\frac{\\phi}{2}",
    },
    {
      type: "derivation",
      title: "Intensity for two coherent waves",
      steps: [
        "Let the displacements at P be $y_1 = a\\cos\\omega t$ and $y_2 = a\\cos(\\omega t + \\phi)$.",
        "Resultant: $y = y_1 + y_2 = 2a\\cos\\frac{\\phi}{2}\\cos\\left(\\omega t + \\frac{\\phi}{2}\\right)$, an oscillation of amplitude $2a\\cos\\frac{\\phi}{2}$.",
        "Intensity ∝ amplitude²: $I = 4a^2\\cos^2\\frac{\\phi}{2} = 4I_0\\cos^2\\frac{\\phi}{2}$, where $I_0 \\propto a^2$.",
        "Path difference Δ corresponds to phase difference $\\phi = \\frac{2\\pi}{\\lambda}\\Delta$: so Δ = nλ gives φ = 2nπ (maximum) and Δ = (n + ½)λ gives φ = (2n + 1)π (zero).",
        "Incoherent sources: φ changes rapidly and randomly, $\\langle\\cos^2\\frac{\\phi}{2}\\rangle = \\frac12$, so $\\langle I \\rangle = 2I_0$.",
      ],
      result: "I = 4I_0\\cos^2\\frac{\\phi}{2}",
    },
    {
      type: "trap",
      messages: ["At point P, the path difference from two coherent in-phase sources is 3λ/2."],
      question: {
        kind: "mcq",
        id: "coherent-sources.three-halves",
        question: "What is the intensity at P?",
        options: [
          { text: "Zero", correct: true, feedback: "Yes. 3λ/2 = (1 + ½)λ, so φ = 3π: destructive." },
          { text: "$4I_0$", feedback: "3λ/2 isn't a whole number of wavelengths: it's half-odd." },
          { text: "$2I_0$", feedback: "That's for incoherent sources. Here $\\cos^2(3\\pi/2) = 0$." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Two coherent sources each give intensity $I_0$ at a point P on a screen. Find the intensity at P when the path difference is (a) λ/3 and (b) 1.5λ.",
      steps: [
        "Phase difference $\\phi = \\frac{2\\pi}{\\lambda} \\times$ path difference.",
        "(a) $\\phi = \\frac{2\\pi}{3}$, so $\\frac{\\phi}{2} = 60°$.",
        "$I = 4I_0\\cos^2 60°$ $= 4I_0 \\times \\frac14$ $= I_0$.",
        "(b) 1.5λ is $(n + \\tfrac12)\\lambda$ with n = 1: $\\phi = 3\\pi$, $\\cos\\frac{3\\pi}{2} = 0$, so $I = 0$, a dark fringe.",
      ],
      answer: "(a) I₀; (b) zero (dark).",
    },
    {
      type: "explain-it",
      id: "coherent-sources.explain-lamps",
      prompt: "Why can't two independent sodium lamps produce a steady interference pattern?",
      modelAnswer:
        "Light from an ordinary source such as a sodium lamp is emitted by atoms in short bursts, so its phase changes abruptly and randomly in times of about 10⁻¹⁰ s. The waves from two independent lamps therefore have no fixed phase relationship: they are incoherent. The positions of bright and dark points change so rapidly that the eye sees only the average intensity, I₁ + I₂, with no stable fringes.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "coherent-sources.exam-define",
          question: "What are coherent sources?",
          modelAnswer: "Sources that emit waves with a constant (time-independent) phase difference, usually of the same frequency.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "coherent-sources.exam-ar-energy",
          question:
            "**Assertion (A):** In interference, the intensity at bright fringes is four times that of one wave, yet energy is conserved.\n**Reason (R):** Energy is redistributed: dark fringes receive no energy, so the average intensity is 2I₀.",
          options: ar(0, [
            "Correct. Energy moves from dark to bright regions.",
            "R is the reason.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "coherent-sources.exam-ratio",
          question: "Two coherent waves have intensities in the ratio 9 : 1. Find the ratio of maximum to minimum intensity in their interference pattern.",
          modelAnswer:
            "Amplitudes are in the ratio √9 : √1 = 3 : 1.\nI_max/I_min = (3 + 1)²/(3 − 1)² = 16/4 = 4 : 1.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "coherent-sources.exam-phase",
          question: "Two coherent waves of intensity I₀ each meet with a phase difference of π/2. The resultant intensity is:",
          options: [
            { text: "$2I_0$", correct: true, feedback: "Yes. $4I_0\\cos^2(\\pi/4) = 4I_0 \\times \\frac12$." },
            { text: "$4I_0$", feedback: "That's for zero phase difference." },
            { text: "0", feedback: "That's for φ = π." },
            { text: "$I_0$", feedback: "$\\cos^2(45°) = 1/2$, so $4I_0/2$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Coherent sources", meaning: "Sources whose waves keep a constant phase difference." },
        { term: "Interference", meaning: "The redistribution of intensity when coherent waves superpose, giving maxima and minima." },
      ],
      formulas: [
        { tex: "I = 4I_0\\cos^2\\frac{\\phi}{2}", note: "Two coherent waves of intensity $I_0$." },
        { tex: "\\phi = \\frac{2\\pi}{\\lambda}\\Delta", note: "Phase difference from path difference." },
        { tex: "\\frac{I_{max}}{I_{min}} = \\frac{(a_1 + a_2)^2}{(a_1 - a_2)^2}", note: "Unequal amplitudes." },
      ],
      points: [
        "Bright: Δ = nλ (φ = 2nπ); dark: Δ = (n + ½)λ (φ = (2n + 1)π).",
        "Incoherent sources: I = I₁ + I₂ (2I₀ for equal sources), no fringes.",
        "Ordinary sources change phase every ~10⁻¹⁰ s.",
      ],
      mistakes: ["Don't add intensities for coherent waves: add amplitudes."],
      examTips: ["Convert path difference to phase difference with 2π/λ."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "coherent-sources.p-ar-bulbs",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Two independent bulbs do not produce a sustained interference pattern.\n**Reason (R):** Two independent bulbs are coherent sources.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: independent bulbs are incoherent."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false: their phase difference changes randomly."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "coherent-sources.p-three-phases",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Two coherent waves, each of intensity I₀, meet at a point. Find the resultant intensity if their phase difference there is (a) 0, (b) π/2, (c) π.",
      "modelAnswer": "The resultant intensity is I = 4I₀cos²(φ/2).\n(a) For φ = 0, I = 4I₀, and (b) for φ = π/2, I = 4I₀cos²45° = 2I₀.\n(c) For φ = π, I = 4I₀cos²90° = 0."
    },
    {
      "id": "coherent-sources.p-coherent-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Distinguish between coherent and incoherent sources. Derive the resultant intensity when two coherent waves of intensity I₀ meet with phase difference φ, and show that energy is conserved.",
      "modelAnswer": "Coherent sources keep a constant phase difference; incoherent sources have a phase difference that changes randomly and rapidly.\nWith y₁ = a cos ωt and y₂ = a cos(ωt + φ), the resultant is y = 2a cos(φ/2) cos(ωt + φ/2), of amplitude 2a cos(φ/2).\nSo the intensity is I = 4I₀cos²(φ/2), ranging from 4I₀ (φ = 0) to 0 (φ = π).\nFor incoherent sources the average of cos²(φ/2) is ½, so I = 2I₀ everywhere: the intensities simply add.\nIn interference the average intensity is also 2I₀; energy is only redistributed from dark to bright regions, so it is conserved."
    },
    {
      "id": "coherent-sources.p-two-half",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "At a point, the path difference between two coherent in-phase waves is 2.5λ. The point is",
      "options": [
        {
          "text": "of intensity I₀",
          "feedback": "Destructive: 0."
        },
        {
          "text": "bright",
          "feedback": "A whole number of λ is needed for bright."
        },
        {
          "text": "dark",
          "correct": true,
          "feedback": "2.5λ = (2 + ½)λ."
        },
        {
          "text": "of intensity 2I₀",
          "feedback": "Coherent waves give 0 here."
        }
      ]
    },
    {
      "id": "coherent-sources.p-ratio-4",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Two coherent sources have intensities in the ratio 4 : 1. Find the ratio of maximum to minimum intensity in the interference pattern.",
      "modelAnswer": "Amplitudes are in the ratio √4 : √1 = 2 : 1.\nI_max/I_min = (2 + 1)²/(2 − 1)² = 9 : 1."
    },
    {
      "id": "coherent-sources.p-case-intensity",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Two coherent sources, each producing intensity I₀ at a point on their own, are used together. At point A the waves arrive in phase; at point B the path difference is λ/4; at point C it is λ/2.",
      "parts": [
        {
          "kind": "mcq",
          "id": "coherent-sources.p-case-intensity-1",
          "question": "The intensity at A is",
          "options": [
            {
              "text": "0",
              "feedback": "In phase: maximum."
            },
            {
              "text": "I₀",
              "feedback": "Both waves contribute."
            },
            {
              "text": "2I₀",
              "feedback": "Amplitudes add before squaring."
            },
            {
              "text": "4I₀",
              "correct": true,
              "feedback": "φ = 0: (2a)²."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "coherent-sources.p-case-intensity-2",
          "question": "The phase difference at B is",
          "options": [
            {
              "text": "2π",
              "feedback": "That's for λ."
            },
            {
              "text": "π",
              "feedback": "That's for λ/2."
            },
            {
              "text": "π/4",
              "feedback": "φ = 2π × Δ/λ."
            },
            {
              "text": "π/2",
              "correct": true,
              "feedback": "(2π/λ) × λ/4."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "coherent-sources.p-case-intensity-3",
          "question": "The intensity at B is",
          "options": [
            {
              "text": "0",
              "feedback": "That's for φ = π."
            },
            {
              "text": "I₀",
              "feedback": "cos²45° = ½."
            },
            {
              "text": "2I₀",
              "correct": true,
              "feedback": "4I₀cos²(π/4)."
            },
            {
              "text": "4I₀",
              "feedback": "That's for φ = 0."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "coherent-sources.p-case-intensity-4",
          "question": "The intensity at C is",
          "options": [
            {
              "text": "2I₀",
              "feedback": "Path difference λ/2 gives complete cancellation."
            },
            {
              "text": "0",
              "correct": true,
              "feedback": "φ = π: destructive."
            },
            {
              "text": "I₀",
              "feedback": "Equal amplitudes cancel fully."
            },
            {
              "text": "4I₀",
              "feedback": "That's constructive."
            }
          ]
        }
      ]
    },
    {
      "id": "coherent-sources.p-unequal-max",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Two coherent waves of intensities I and 4I interfere. The maximum intensity is",
      "options": [
        {
          "text": "4I",
          "feedback": "Add amplitudes, then square."
        },
        {
          "text": "5I",
          "feedback": "That's for incoherent addition."
        },
        {
          "text": "16I",
          "feedback": "(1 + 2)² = 9."
        },
        {
          "text": "9I",
          "correct": true,
          "feedback": "(√I + √4I)² = (1 + 2)²I."
        }
      ]
    },
    {
      "id": "coherent-sources.p-ar-transverse",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Energy is conserved in the interference of light.\n**Reason (R):** Light is a transverse wave.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but transverse nature doesn't explain energy conservation (energy is redistributed between fringes)."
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
      "id": "coherent-sources.p-lambda-third",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Two coherent waves, each of intensity I₀, reach a point with a path difference of λ/3. Find the phase difference and the resultant intensity.",
      "modelAnswer": "The phase difference is φ = (2π/λ) × (λ/3) = 2π/3.\nThe intensity is I = 4I₀cos²(φ/2) = 4I₀cos²(π/3).\nSince cos(π/3) = 1/2, I = 4I₀ × 1/4 = I₀."
    },
    {
      "id": "coherent-sources.p-cs-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Derive the maximum and minimum intensities when two coherent waves of amplitudes a₁ and a₂ interfere. Two sources give intensities in the ratio 25 : 9: find I_max/I_min. Why are equal amplitudes preferred?",
      "modelAnswer": "With y₁ = a₁cos ωt and y₂ = a₂cos(ωt + φ), the resultant amplitude A satisfies A² = a₁² + a₂² + 2a₁a₂cos φ.\nThe maximum (φ = 0, 2π, …) is I_max ∝ (a₁ + a₂)², and the minimum (φ = π, 3π, …) is I_min ∝ (a₁ − a₂)².\nFor intensities 25 : 9 the amplitudes are 5 : 3, so I_max/I_min = (5 + 3)²/(5 − 3)² = 64/4 = 16.\nIf the amplitudes are equal, I_min = 0, so the dark fringes are completely dark.\nThis gives the best contrast, which is why equal amplitudes are preferred."
    },
  ],
  // practice-bank:end
};
