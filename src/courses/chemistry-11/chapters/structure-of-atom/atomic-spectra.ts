import type { Topic } from "../../schema";
import { ar } from "../shared";

export const atomicSpectra: Topic = {
  id: "atomic-spectra",
  title: "Atomic spectra and the hydrogen spectrum",
  summary: "Neon glows red and sodium street lamps glow yellow. Every element gives off its own barcode of colours.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Neon signs glow red-orange. Sodium street lamps glow yellow. Mercury lamps look bluish.",
        "Pass each light through a prism, and instead of a full rainbow you see a few sharp, bright lines.",
      ],
      question: {
        kind: "mcq",
        id: "atomic-spectra.lines",
        question: "Why does each element give its own set of lines?",
        options: [
          {
            text: "Its atoms can only emit certain specific energies",
            correct: true,
            feedback: "Yes. The lines are like a fingerprint for each element.",
          },
          { text: "The glass tubes are coloured", feedback: "Clear tubes give the same lines. The colours come from the atoms inside." },
          { text: "Each gas is at a different temperature", feedback: "Temperature changes brightness, not which lines appear." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "White light through a prism gives a **continuous spectrum**: every colour blending into the next, like a rainbow.",
        "Excited atoms give a **line (emission) spectrum**: bright lines on a dark background. Atoms absorbing white light give an **absorption spectrum**: dark lines at exactly the same places.",
        "Line spectra identify elements. Rubidium, caesium and helium were discovered this way; helium was first seen in sunlight.",
      ],
    },
    {
      type: "name-it",
      intro: "Hydrogen has the simplest spectrum. Johannes Rydberg found one formula for all its lines.",
      term: "Rydberg formula",
      statement:
        "All lines in the hydrogen spectrum fit this formula, where $n_1 = 1, 2, 3, \\ldots$ and $n_2 = n_1 + 1, n_1 + 2, \\ldots$ The value 109,677 cm⁻¹ is the Rydberg constant for hydrogen. Series: **Lyman** ($n_1 = 1$, ultraviolet), **Balmer** ($n_1 = 2$, visible), **Paschen** (3), **Brackett** (4), **Pfund** (5) (all infrared).",
      formula: "\\bar{\\nu} = 109{,}677 \\left(\\dfrac{1}{n_1^2} - \\dfrac{1}{n_2^2}\\right)\\ \\text{cm}^{-1}",
    },
    {
      type: "visual",
      visual: "hydrogen-levels",
      caption: "Pick the starting and ending level. The colour bar shows the line's colour (muted shades for invisible UV and infrared).",
    },
    {
      type: "predict",
      messages: ["The first Balmer line: $n_2 = 3 \\to n_1 = 2$."],
      question: {
        kind: "mcq",
        id: "atomic-spectra.balmer",
        question: "What colour is it?",
        options: [
          { text: "Red (656 nm)", correct: true, feedback: "Yes. $\\bar{\\nu}$ = 109,677 × (1/4 − 1/9) ≈ 15,233 cm⁻¹ → 656 nm." },
          { text: "Violet (410 nm)", feedback: "That's the 6 → 2 Balmer line. The smallest jump gives the longest wavelength: red." },
          { text: "Invisible ultraviolet", feedback: "Lyman lines are UV. Balmer lines are visible." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["The Lyman series ends on n = 1, the lowest level, so its jumps are the biggest."],
      question: {
        kind: "mcq",
        id: "atomic-spectra.lyman",
        question: "Which region is the Lyman series in?",
        options: [
          { text: "Visible", feedback: "That's the Balmer series. Lyman jumps are bigger, so higher energy: ultraviolet." },
          { text: "Ultraviolet", correct: true, feedback: "Yes. Bigger energy gaps, shorter wavelengths." },
          { text: "Infrared", feedback: "Infrared is for the series ending on n = 3, 4 and 5, with smaller gaps." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the wavenumber and wavelength of the line produced when hydrogen's electron falls from $n_2 = 4$ to $n_1 = 2$. Which series is it in, and what colour?",
      steps: [
        "Rydberg formula: $\\bar{\\nu}$ = 109677 × (1/$n_1^2$ − 1/$n_2^2$) cm⁻¹.",
        "1/2² − 1/4² = 0.25 − 0.0625 = 0.1875.",
        "$\\bar{\\nu}$ = 109677 × 0.1875 = 20564 cm⁻¹.",
        "λ = 1/$\\bar{\\nu}$ = 1 ÷ 20564 cm = 4.863 × 10⁻⁵ cm = 486 nm.",
      ],
      answer: "$\\bar{\\nu}$ ≈ 2.06 × 10⁴ cm⁻¹, λ ≈ 486 nm: a blue-green line in the Balmer series (it ends on $n$ = 2).",
    },
    {
      type: "explain-it",
      id: "atomic-spectra.explain-line",
      prompt: "Why do atoms give line spectra instead of continuous spectra?",
      modelAnswer:
        "Electrons in an atom can only have certain fixed energies. When an excited electron drops from a higher level to a lower one, it emits a photon whose energy equals the difference between the two levels. Since only certain energy differences are possible, only certain frequencies of light are emitted, appearing as separate lines.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "atomic-spectra.exam-visible",
          question: "Which series of the hydrogen spectrum lies in the visible region? What is its $n_1$?",
          modelAnswer: "The Balmer series, $n_1 = 2$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "atomic-spectra.exam-ar-line",
          question:
            "**Assertion (A):** Atomic spectra are line spectra.\n**Reason (R):** Electrons in an atom can have only certain definite energies.",
          options: ar(0, [
            "Correct. Fixed energy levels give fixed lines.",
            "R is the reason for A.",
            "R is true: energy is quantised.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "atomic-spectra.exam-486",
          question: "Calculate the wavenumber and wavelength of the line for the transition $n = 4 \\to n = 2$ in hydrogen.",
          modelAnswer:
            "$\\bar{\\nu}$ = 109,677 × (1/2² − 1/4²) = 109,677 × 0.1875 = 20,564 cm⁻¹.\nλ = 1/$\\bar{\\nu}$ = 4.863 × 10⁻⁵ cm = 486 nm (blue-green, Balmer series).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "atomic-spectra.exam-shortest",
          question: "The shortest wavelength in the Lyman series ($n_2 = \\infty \\to n_1 = 1$) is about:",
          options: [
            { text: "91.2 nm", correct: true, feedback: "Yes. $\\bar{\\nu}$ = 109,677 cm⁻¹, so λ = 1/109,677 cm ≈ 91.2 nm." },
            { text: "121.6 nm", feedback: "That's the **longest** Lyman line (2 → 1)." },
            { text: "656 nm", feedback: "That's the first Balmer line." },
            { text: "365 nm", feedback: "That's the limit of the Balmer series (∞ → 2)." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Continuous spectrum", meaning: "A spectrum in which all wavelengths are present, blending into each other." },
        { term: "Emission spectrum", meaning: "Bright lines from radiation emitted by excited atoms." },
        { term: "Absorption spectrum", meaning: "Dark lines in a continuous spectrum where atoms absorbed specific wavelengths." },
      ],
      formulas: [
        { tex: "\\bar{\\nu} = 109{,}677 \\left(\\dfrac{1}{n_1^2} - \\dfrac{1}{n_2^2}\\right)\\ \\text{cm}^{-1}", note: "Rydberg formula for hydrogen; $n_2 > n_1$.", units: "cm⁻¹" },
      ],
      points: [
        "Lyman n₁ = 1 (UV); Balmer n₁ = 2 (visible); Paschen 3, Brackett 4, Pfund 5 (IR).",
        "Balmer lines: 656 nm (red, 3→2), 486 (4→2), 434 (5→2), 410 (6→2).",
        "Lyman: 121.6 nm (longest) to 91.2 nm (series limit).",
        "Line spectra are fingerprints of elements (He discovered in the Sun).",
      ],
      mistakes: [
        "Don't mix up series: Lyman ends on $n = 1$, Balmer on $n = 2$.",
        "Don't say an atom emits a continuous spectrum; it's a line spectrum.",
      ],
      examTips: [
        "Longest wavelength in a series: smallest jump (n₂ = n₁ + 1). Shortest: n₂ = ∞.",
        "Convert cm⁻¹ to wavelength: λ (cm) = 1/ν̄; multiply by 10⁷ for nm.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "atomic-spectra.p-lyman",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The lines of the Lyman series of hydrogen lie in the",
      "options": [
        {
          "text": "microwave region",
          "feedback": "Much too low in energy."
        },
        {
          "text": "infrared region",
          "feedback": "Paschen and beyond."
        },
        {
          "text": "ultraviolet region",
          "correct": true,
          "feedback": "Jumps to n = 1 release large energies."
        },
        {
          "text": "visible region",
          "feedback": "That's the Balmer series."
        }
      ]
    },
    {
      "id": "atomic-spectra.p-balmer-first",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Find the wavenumber and wavelength of the first line of the Balmer series of hydrogen ($n = 3 \\to 2$). ($R_H = 1.097 \\times 10^7$ m⁻¹)",
      "modelAnswer": "The wavenumber is $\\bar\\nu = R_H\\left(\\tfrac{1}{2^2} - \\tfrac{1}{3^2}\\right) = 1.097 \\times 10^7 \\times \\tfrac{5}{36} \\approx 1.52 \\times 10^6$ m⁻¹.\nThe wavelength is $1/\\bar\\nu \\approx 6.56 \\times 10^{-7}$ m, i.e. 656 nm, red light."
    },
    {
      "id": "atomic-spectra.p-case-h-spectrum",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "When hydrogen atoms are excited, they emit light only at certain wavelengths: a line spectrum. The lines form series according to the lower level $n_1$ of the jump: Lyman ($n_1 = 1$), Balmer ($n_1 = 2$), Paschen ($n_1 = 3$). The wavenumber is $\\bar\\nu = R_H(1/n_1^2 - 1/n_2^2)$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "atomic-spectra.p-case-h-spectrum-1",
          "question": "The Balmer series lies in the",
          "options": [
            {
              "text": "ultraviolet region",
              "feedback": "That's Lyman."
            },
            {
              "text": "visible region",
              "correct": true,
              "feedback": "Jumps down to n = 2."
            },
            {
              "text": "infrared region",
              "feedback": "That's Paschen."
            },
            {
              "text": "X-ray region",
              "feedback": "Hydrogen lines aren't X-rays."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "atomic-spectra.p-case-h-spectrum-2",
          "question": "Lines of the Lyman series come from jumps",
          "options": [
            {
              "text": "down to $n = 2$",
              "feedback": "That's Balmer."
            },
            {
              "text": "down to $n = 3$",
              "feedback": "That's Paschen."
            },
            {
              "text": "down to $n = 1$",
              "correct": true,
              "feedback": "n₁ = 1."
            },
            {
              "text": "up to $n = 1$",
              "feedback": "Emission is a jump down."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "atomic-spectra.p-case-h-spectrum-3",
          "question": "A line spectrum shows that the electron's energy is",
          "options": [
            {
              "text": "zero",
              "feedback": "It has definite energies."
            },
            {
              "text": "continuous",
              "feedback": "Then the spectrum would be continuous."
            },
            {
              "text": "increasing with time",
              "feedback": "It shows fixed levels."
            },
            {
              "text": "quantised",
              "correct": true,
              "feedback": "Only certain energy levels exist."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "atomic-spectra.p-case-h-spectrum-4",
          "question": "Compared with $n = 3 \\to 2$, the jump $n = 4 \\to 2$ gives light of",
          "options": [
            {
              "text": "shorter wavelength",
              "correct": true,
              "feedback": "More energy, higher frequency."
            },
            {
              "text": "no light",
              "feedback": "It's a Balmer line too."
            },
            {
              "text": "longer wavelength",
              "feedback": "Bigger jump, more energy."
            },
            {
              "text": "the same wavelength",
              "feedback": "The energies differ."
            }
          ]
        }
      ]
    },
    {
      "id": "atomic-spectra.p-spectrum-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Explain why hydrogen gives a line spectrum. (b) Write the Rydberg formula. (c) Name the series and their regions. (d) Find the wavelength of the first line of the Lyman series. ($R_H = 1.097 \\times 10^7$ m⁻¹)",
      "modelAnswer": "(a) The electron in hydrogen can only have certain energies; when it falls from a higher level to a lower one it emits a photon of energy $\\Delta E = h\\nu$, so only certain wavelengths appear.\n(b) The wavenumber of a line is $\\bar\\nu = R_H\\left(\\dfrac{1}{n_1^2} - \\dfrac{1}{n_2^2}\\right)$, with $n_2 > n_1$.\n(c) Lyman ($n_1 = 1$) is in the ultraviolet, Balmer ($n_1 = 2$) in the visible, and Paschen, Brackett and Pfund ($n_1 = 3, 4, 5$) in the infrared.\n(d) For the first Lyman line the jump is $n = 2 \\to 1$, so the wavenumber is $\\bar\\nu = 1.097 \\times 10^7 \\times \\tfrac34 \\approx 8.23 \\times 10^6$ m⁻¹.\nSo the first Lyman line has a wavelength of about $1.22 \\times 10^{-7}$ m, i.e. 122 nm, in the ultraviolet."
    },
    {
      "id": "atomic-spectra.p-lines-from-5",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Electrons in hydrogen atoms fall from $n = 5$ to the ground state by all possible routes. The number of different spectral lines is",
      "options": [
        {
          "text": "15",
          "feedback": "Use n(n − 1)/2."
        },
        {
          "text": "5",
          "feedback": "Count every pair of levels."
        },
        {
          "text": "4",
          "feedback": "That's only the direct jumps to lower levels from n = 5."
        },
        {
          "text": "10",
          "correct": true,
          "feedback": "$n(n - 1)/2 = 5 \\times 4/2$."
        }
      ]
    },
    {
      "id": "atomic-spectra.p-paschen",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Find the wavelength of the line emitted when an electron in hydrogen falls from $n = 5$ to $n = 3$. To which series and region does it belong? ($R_H = 1.097 \\times 10^7$ m⁻¹)",
      "modelAnswer": "The wavenumber is $\\bar\\nu = R_H\\left(\\tfrac{1}{9} - \\tfrac{1}{25}\\right) = 1.097 \\times 10^7 \\times \\tfrac{16}{225} \\approx 7.80 \\times 10^5$ m⁻¹.\nSo the wavelength is $1/\\bar\\nu \\approx 1.28 \\times 10^{-6}$ m, i.e. about 1282 nm.\nA jump down to $n = 3$ belongs to the Paschen series, in the infrared region."
    },
  ],
  // practice-bank:end
};
