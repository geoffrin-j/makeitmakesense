import type { Topic } from "../../schema";
import { ar } from "../shared";

export const parallelPlate: Topic = {
  id: "parallel-plate",
  title: "The parallel plate capacitor",
  summary: "Two flat plates close together: bigger plates and a smaller gap mean more capacitance. One short formula says exactly how much.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["You want a capacitor with twice the capacitance, using the same kind of plates."],
      question: {
        kind: "mcq",
        id: "parallel-plate.double",
        question: "Which change works?",
        options: [
          { text: "Halve the gap between the plates", correct: true, feedback: "Yes. C ∝ A/d: halving d doubles C. Doubling the area works too." },
          { text: "Double the gap", feedback: "That halves C." },
          { text: "Double the charge", feedback: "C doesn't depend on the charge." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Capacitance of a parallel plate capacitor",
      steps: [
        "Two large plates, each of area A, are a small distance d apart, carrying charges +Q and −Q, so surface charge densities ±σ = ±Q/A.",
        "Between the plates the two sheets' fields add: $E = \\frac{\\sigma}{2\\varepsilon_0} + \\frac{\\sigma}{2\\varepsilon_0} = \\frac{\\sigma}{\\varepsilon_0} = \\frac{Q}{\\varepsilon_0 A}$; outside they cancel. (Edge effects are neglected for d much smaller than the plate size.)",
        "The field is uniform, so the potential difference is $V = Ed = \\frac{Qd}{\\varepsilon_0 A}$.",
        "$C = \\frac{Q}{V} = \\frac{\\varepsilon_0 A}{d}$.",
      ],
      result: "C = \\frac{\\varepsilon_0 A}{d}",
    },
    {
      type: "visual",
      visual: "capacitor",
      caption: "Change the plate area, the gap and the material between the plates. Watch C, Q, the stored energy and the field.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "parallel-plate.size",
        question: "With a gap of 1 mm, roughly how large must square plates be for C = 1 F in air?",
        options: [
          { text: "About 10 km on a side", correct: true, feedback: "Yes. A = Cd/ε₀ = 10⁻³/8.85 × 10⁻¹² ≈ 1.1 × 10⁸ m²." },
          { text: "About 1 m on a side", feedback: "That gives only about 9 nF." },
          { text: "About 1 cm on a side", feedback: "Far too small: picofarads." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A parallel plate capacitor is charged and disconnected from the battery. The plates are then pulled further apart."],
      question: {
        kind: "mcq",
        id: "parallel-plate.pull",
        question: "What happens to the charge Q and the voltage V?",
        options: [
          {
            text: "Q stays the same (isolated); C falls, so V = Q/C rises",
            correct: true,
            feedback: "Yes. The field σ/ε₀ is unchanged, but it extends over a larger d, so V = Ed increases.",
          },
          { text: "Q falls, V stays the same", feedback: "That's if it stays connected to the battery." },
          { text: "Both stay the same", feedback: "C changes, so V must change." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A parallel plate capacitor has square plates of side 20 cm, 1.0 mm apart in air. Find its capacitance and the charge on it at 200 V.",
      steps: [
        "$A = 0.20^2 = 0.04$ m².",
        "$C = \\frac{\\varepsilon_0 A}{d} = \\frac{8.85 \\times 10^{-12} \\times 0.04}{1.0 \\times 10^{-3}}$ $= 3.54 \\times 10^{-10}$ F = 354 pF.",
        "$Q = CV = 3.54 \\times 10^{-10} \\times 200$ $\\approx 7.1 \\times 10^{-8}$ C.",
      ],
      answer: "354 pF; about 71 nC.",
    },
    {
      type: "explain-it",
      id: "parallel-plate.explain",
      prompt: "Derive the capacitance of a parallel plate capacitor and state the assumption made.",
      modelAnswer:
        "Let the plates have area A, separation d and charges ±Q, so the surface charge density is σ = Q/A. Between the plates, the fields of the two charged sheets add to give a uniform field E = σ/ε₀ = Q/(ε₀A), while outside they cancel. The potential difference is V = Ed = Qd/(ε₀A), so C = Q/V = ε₀A/d. The assumption is that d is small compared with the size of the plates, so the field is uniform and edge (fringing) effects can be neglected.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "parallel-plate.exam-formula",
          question: "Write the capacitance of a parallel plate capacitor with air between the plates.",
          modelAnswer: "C = ε₀A/d.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "parallel-plate.exam-ar-field",
          question:
            "**Assertion (A):** The field between the plates of a parallel plate capacitor is uniform.\n**Reason (R):** The field of each infinite plate is independent of distance, and the two add between the plates.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "parallel-plate.exam-change",
          question: "How does the capacitance of a parallel plate capacitor change if (a) the plate area is tripled, (b) the separation is halved?",
          modelAnswer: "(a) C ∝ A, so tripling A triples C.\n(b) C ∝ 1/d, so halving d doubles C.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "parallel-plate.exam-connected",
          question: "A capacitor stays connected to a battery while its plate separation is doubled. The charge on it:",
          options: [
            { text: "halves", correct: true, feedback: "Yes. V is fixed by the battery; C halves, so Q = CV halves." },
            { text: "doubles", feedback: "C falls, V is fixed: Q falls." },
            { text: "stays the same", feedback: "That's for an isolated capacitor." },
            { text: "becomes zero", feedback: "It halves." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "C = \\frac{\\varepsilon_0 A}{d}", note: "Parallel plates in vacuum/air." },
        { tex: "E = \\frac{\\sigma}{\\varepsilon_0} = \\frac{V}{d}", note: "Uniform field between the plates." },
      ],
      points: [
        "C ∝ A, C ∝ 1/d.",
        "Isolated (Q fixed): changing d changes V. Connected (V fixed): changing d changes Q.",
        "Edge effects neglected when d ≪ plate size.",
      ],
      mistakes: ["Don't use σ/2ε₀ between the plates."],
      examTips: ["Say whether the battery stays connected before reasoning about Q and V."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "parallel-plate.p-plates-e",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "A parallel plate capacitor has plates 10 cm × 10 cm, 2 mm apart in air. Find its capacitance, the charge on it at 100 V and the field between the plates. (ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻²)",
      "modelAnswer": "The capacitance is C = ε₀A/d = 8.85 × 10⁻¹² × 0.01/0.002 = 4.4 × 10⁻¹¹ F (about 44 pF).\nThe charge at 100 V is Q = CV = 4.4 × 10⁻¹¹ × 100 = 4.4 × 10⁻⁹ C.\nThe field between the plates is E = V/d = 100/0.002 = 5 × 10⁴ V m⁻¹."
    },
    {
      "id": "parallel-plate.p-derive-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Derive an expression for the capacitance of a parallel plate capacitor. How does it change when a dielectric of constant K fills the gap?",
      "modelAnswer": "Let each plate have area A and the separation be d, with charges +Q and −Q, so the surface charge density is σ = Q/A.\nBetween the plates, the fields of the two sheets add to give a uniform field E = σ/ε₀ = Q/(ε₀A); outside, they cancel.\nThe potential difference is V = Ed = Qd/(ε₀A).\nSo the capacitance is C = Q/V = ε₀A/d, assuming d is small compared with the plate size.\nWith a dielectric of constant K filling the gap, the field is reduced by K for the same charge, so C = Kε₀A/d."
    },
    {
      "id": "parallel-plate.p-apart-d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "An isolated charged parallel plate capacitor has its plate separation doubled. What happens to (a) the field between the plates, (b) the potential difference?",
      "modelAnswer": "The charge, and hence σ, stays the same, so the field between the plates E = σ/ε₀ does not change.\nThe potential difference V = Ed doubles, because the same field now extends over twice the distance."
    },
  ],
  // practice-bank:end
};
