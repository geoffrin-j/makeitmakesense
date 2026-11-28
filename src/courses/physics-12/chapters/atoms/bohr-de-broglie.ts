import type { Topic } from "../../schema";
import { ar } from "../shared";

export const bohrDeBroglie: Topic = {
  id: "bohr-de-broglie",
  title: "De Broglie's explanation of Bohr's postulate",
  summary: "Why should angular momentum come in steps of h/2π? Because the electron's wave must fit round the orbit a whole number of times.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Pluck a sitar string: it vibrates only at certain frequencies, because a whole number of half-wavelengths must fit between its fixed ends."],
      question: {
        kind: "mcq",
        id: "bohr-de-broglie.string",
        question: "If an electron's wave runs round a circular orbit, what condition might make it 'fit'?",
        options: [
          {
            text: "A whole number of wavelengths must fit round the circumference",
            correct: true,
            feedback: "Yes. Otherwise the wave would interfere with itself and die out. Only orbits that fit a whole number of wavelengths survive as standing waves.",
          },
          { text: "Half a wavelength must fit across the diameter", feedback: "The wave goes round the circle, so the circumference is what matters." },
          { text: "Any orbit works", feedback: "Only orbits that fit a whole number of wavelengths give a stable standing wave." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Bohr's second postulate, $mvr = nh/2\\pi$, was a bold guess with no explanation. In 1923, ten years later, de Broglie supplied one.",
        "If the electron is a wave of wavelength $\\lambda = h/mv$, then in a stable orbit its wave must close on itself: a **standing wave** round the orbit.",
      ],
    },
    {
      type: "derivation",
      title: "Bohr's quantisation from de Broglie waves",
      steps: [
        "For a standing wave round an orbit of radius $r_n$, the circumference must hold a whole number of wavelengths: $2\\pi r_n = n\\lambda$, n = 1, 2, 3…",
        "de Broglie wavelength of the electron: $\\lambda = \\frac{h}{mv_n}$.",
        "So $2\\pi r_n = \\frac{nh}{mv_n}$.",
        "Rearrange: $mv_n r_n = \\frac{nh}{2\\pi}$, which is exactly Bohr's quantisation condition.",
      ],
      result: "2\\pi r_n = n\\lambda \\Rightarrow mv_nr_n = \\frac{nh}{2\\pi}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "bohr-de-broglie.n3",
        question: "How many de Broglie wavelengths fit round the n = 3 orbit?",
        options: [
          { text: "3", correct: true, feedback: "Yes. 2πr₃ = 3λ." },
          { text: "9", feedback: "The radius grows as n², but the number of wavelengths is n." },
          { text: "1", feedback: "One wavelength fits the n = 1 orbit." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says: 'de Broglie's idea means the electron really moves in a wavy path round the nucleus.'"],
      question: {
        kind: "mcq",
        id: "bohr-de-broglie.wavy",
        question: "Is that right?",
        options: [
          {
            text: "No: the wave isn't a wiggly path; it describes the electron's wave nature, with a standing wave pattern round the orbit",
            correct: true,
            feedback: "Yes. The picture is of a standing wave, not a particle zigzagging. Modern quantum mechanics replaces orbits with probability clouds.",
          },
          { text: "Yes: the electron zigzags round its orbit", feedback: "The wave isn't a path. It's the matter wave associated with the electron." },
          { text: "No: electrons have no wave nature", feedback: "They do: λ = h/mv." },
        ],
      },
    },
    {
      type: "visual",
      visual: "bohr-waves",
      caption: "Change the number of wavelengths round the orbit. Which values give a wave that joins up with itself?",
    },
    {
      type: "worked",
      problem: "In the n = 3 orbit of hydrogen, the radius is 9 × 0.529 Å. Use de Broglie's idea that the orbit holds exactly n wavelengths to find the electron's wavelength and speed. (h = 6.63 × 10⁻³⁴ J s, m = 9.11 × 10⁻³¹ kg)",
      steps: [
        "$r_3 = 9 \\times 0.529$ $= 4.76$ Å $= 4.76 \\times 10^{-10}$ m.",
        "Circumference: $2\\pi r_3$ $= 2.99 \\times 10^{-9}$ m.",
        "Three wavelengths fit: $\\lambda = \\frac{2.99 \\times 10^{-9}}{3}$ $\\approx 1.0 \\times 10^{-9}$ m.",
        "$v = \\frac{h}{m\\lambda} = \\frac{6.63 \\times 10^{-34}}{9.11 \\times 10^{-31} \\times 1.0 \\times 10^{-9}}$ $\\approx 7.3 \\times 10^5$ m s⁻¹, one-third of the n = 1 speed, as Bohr's model predicts.",
      ],
      answer: "λ ≈ 1.0 nm, v ≈ 7.3 × 10⁵ m s⁻¹.",
    },
    {
      type: "explain-it",
      id: "bohr-de-broglie.explain",
      prompt: "Use de Broglie's hypothesis to explain Bohr's second postulate of quantisation of angular momentum.",
      modelAnswer:
        "De Broglie said the electron has a wave of wavelength λ = h/mv. In a stable orbit, this wave must form a standing wave round the circumference, which is only possible if a whole number of wavelengths fits round it: 2πr = nλ. Substituting λ = h/mv gives 2πr = nh/mv, which rearranges to mvr = nh/2π. This is exactly Bohr's condition that the angular momentum is an integral multiple of h/2π.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "bohr-de-broglie.exam-condition",
          question: "Write the condition for a stable orbit in terms of the de Broglie wavelength.",
          modelAnswer: "2πr = nλ: the circumference of the orbit is a whole number of de Broglie wavelengths.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "bohr-de-broglie.exam-ar",
          question:
            "**Assertion (A):** Angular momentum of the electron in a Bohr orbit is quantised.\n**Reason (R):** A whole number of de Broglie wavelengths must fit round the orbit.",
          options: ar(0, [
            "Correct. 2πr = nλ with λ = h/mv gives mvr = nh/2π.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "bohr-de-broglie.exam-lambda",
          question: "Find the de Broglie wavelength of the electron in the first Bohr orbit of hydrogen (radius 5.3 × 10⁻¹¹ m).",
          modelAnswer: "For n = 1 the circumference holds one wavelength: λ = 2πr₁.\nλ = 2π × 5.3 × 10⁻¹¹ ≈ 3.3 × 10⁻¹⁰ m (0.33 nm).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "bohr-de-broglie.exam-ratio",
          question: "The de Broglie wavelength of the electron in the nth Bohr orbit is proportional to:",
          options: [
            { text: "n", correct: true, feedback: "Yes. λ = 2πr_n/n ∝ n²/n = n (or λ = h/mv ∝ 1/v ∝ n)." },
            { text: "n²", feedback: "Divide the circumference (∝ n²) by n." },
            { text: "1/n", feedback: "Slower electrons in outer orbits have longer λ." },
            { text: "independent of n", feedback: "It grows as n." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "2\\pi r_n = n\\lambda", note: "Standing-wave condition." },
        { tex: "\\lambda = \\frac{h}{mv} \\Rightarrow mvr = \\frac{nh}{2\\pi}", note: "Recovers Bohr's postulate." },
      ],
      points: [
        "de Broglie (1923) explained Bohr's quantisation as standing matter waves.",
        "n wavelengths fit round the nth orbit; λ_n ∝ n.",
        "First orbit: λ = 2πa₀ ≈ 0.33 nm.",
      ],
      mistakes: ["Don't picture the electron moving in a wiggly path."],
      examTips: ["Two lines: 2πr = nλ and λ = h/mv, then rearrange."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "bohr-de-broglie.p-fit",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In de Broglie's explanation, the circumference of the nth Bohr orbit contains",
      "options": [
        {
          "text": "half a wavelength",
          "feedback": "A whole number must fit."
        },
        {
          "text": "one wavelength always",
          "feedback": "Only for n = 1."
        },
        {
          "text": "n de Broglie wavelengths",
          "correct": true,
          "feedback": "2πr = nλ."
        },
        {
          "text": "n² wavelengths",
          "feedback": "The radius grows as n², but the count is n."
        }
      ]
    },
    {
      "id": "bohr-de-broglie.p-explain",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Use de Broglie's hypothesis to derive Bohr's quantisation condition.",
      "modelAnswer": "An electron of momentum mv has a de Broglie wavelength λ = h/mv.\nIn a stable orbit its wave must form a standing wave, so a whole number of wavelengths fits round the circumference: 2πr = nλ.\nSo 2πr = nh/mv, which gives mvr = nh/2π, Bohr's condition."
    },
    {
      "id": "bohr-de-broglie.p-standing",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain de Broglie's interpretation of Bohr's orbits as standing waves. Show that it gives Bohr's quantisation condition. Find the de Broglie wavelength of the electron in the second orbit (r₂ = 2.12 × 10⁻¹⁰ m).",
      "modelAnswer": "De Broglie proposed that the electron has a wave of wavelength λ = h/mv.\nIn a stable orbit the wave must close on itself as a standing wave, so the circumference holds a whole number of wavelengths: 2πr_n = nλ.\nSubstituting λ = h/mv gives 2πr_n = nh/mv, i.e. mvr_n = nh/2π, which is Bohr's condition.\nIn the second orbit two wavelengths fit round the circumference: λ = 2πr₂/2 = πr₂.\nSo λ = π × 2.12 × 10⁻¹⁰ ≈ 6.7 × 10⁻¹⁰ m."
    },
    {
      "id": "bohr-de-broglie.p-lambda-n",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The de Broglie wavelength of the electron in the nth Bohr orbit is proportional to",
      "options": [
        {
          "text": "1/n",
          "feedback": "Slower electrons have longer λ."
        },
        {
          "text": "n²",
          "feedback": "Divide the circumference by n."
        },
        {
          "text": "independent of n",
          "feedback": "It grows with n."
        },
        {
          "text": "n",
          "correct": true,
          "feedback": "λ = 2πr_n/n ∝ n."
        }
      ]
    },
    {
      "id": "bohr-de-broglie.p-ar-path",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** In a Bohr orbit, an integral number of de Broglie wavelengths fits round the circumference.\n**Reason (R):** The electron moves along a wavy path round the nucleus.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: the wave is not a path."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false: the standing wave describes the electron's wave nature, not a wiggly track."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
  ],
  // practice-bank:end
};
