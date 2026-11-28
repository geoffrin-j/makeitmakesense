import type { Topic } from "../../schema";
import { ar } from "../shared";

export const mutualInductance: Topic = {
  id: "mutual-inductance",
  title: "Mutual inductance",
  summary: "Change the current in one coil and an emf appears in its neighbour. How strongly they're coupled is measured by their mutual inductance.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A phone lies on a wireless charging pad. There's no wire between them."],
      question: {
        kind: "mcq",
        id: "mutual-inductance.charger",
        question: "How does energy get into the phone?",
        options: [
          {
            text: "A changing current in a coil in the pad induces an emf in a coil in the phone",
            correct: true,
            feedback: "Yes. That's mutual induction.",
          },
          { text: "Static electricity jumps the gap", feedback: "It's a changing magnetic flux, not sparks." },
          { text: "The pad's magnet attracts electrons into the phone", feedback: "A steady magnet would induce nothing." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Mutual inductance",
      statement:
        "When a current I₂ flows in coil 2, the flux linkage of coil 1 is proportional to it: N₁Φ₁ = M₁₂I₂. The constant M₁₂ is the **mutual inductance** of coil 1 with respect to coil 2. If I₂ changes, the emf induced in coil 1 is ε₁ = −M₁₂ dI₂/dt. The SI unit is the **henry** (H).",
      formula: "\\varepsilon_1 = -M\\frac{dI_2}{dt}",
    },
    {
      type: "derivation",
      title: "Two long coaxial solenoids",
      steps: [
        "An inner solenoid S₁ (radius r₁, n₁ turns per unit length) sits inside an outer solenoid S₂ (n₂ turns per unit length); both have length l.",
        "A current I₂ in S₂ gives a field $B_2 = \\mu_0 n_2 I_2$ inside it, which passes through every turn of S₁.",
        "Flux linkage of S₁: $N_1\\Phi_1 = (n_1 l)(\\pi r_1^2)(\\mu_0 n_2 I_2)$, so $M_{12} = \\mu_0 n_1 n_2 \\pi r_1^2 l$.",
        "Working the other way (current in S₁, flux in S₂) gives the same answer: $M_{12} = M_{21} = M$.",
      ],
      result: "M = \\mu_0 n_1 n_2 \\pi r_1^2 l",
    },
    {
      type: "chat",
      messages: [
        "M depends only on the geometry: the numbers of turns, the sizes, the separation and relative orientation of the coils, and the material between them.",
        "With an iron core of relative permeability μᵣ, M becomes μᵣ times larger. That's why transformers use iron cores.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "mutual-inductance.apart",
        question: "Two coils are moved further apart. Their mutual inductance:",
        options: [
          { text: "decreases, as less of one coil's flux links the other", correct: true, feedback: "Yes. M depends on their separation." },
          { text: "increases", feedback: "Less coupling, less M." },
          { text: "stays the same, as M depends only on the turns", feedback: "Separation and orientation matter too." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A steady current of 5 A flows in one of two coils with M = 0.1 H."],
      question: {
        kind: "mcq",
        id: "mutual-inductance.steady",
        question: "What emf is induced in the other coil?",
        options: [
          { text: "Zero: the current isn't changing", correct: true, feedback: "Yes. ε = −M dI/dt = 0." },
          { text: "0.5 V", feedback: "That's M × I; the emf needs dI/dt." },
          { text: "50 V", feedback: "No change, no emf." },
        ],
      },
    },
    {
      type: "worked",
      problem: "An inner solenoid of radius 2 cm, with 1000 turns per metre, sits inside an outer solenoid with 500 turns per metre. Both are 0.5 m long. Find M, and the emf in the inner coil when the outer current changes by 2 A in 0.01 s.",
      steps: [
        "$M = \\mu_0 n_1 n_2 \\pi r_1^2 l = 4\\pi \\times 10^{-7} \\times 1000 \\times 500 \\times \\pi \\times 0.02^2 \\times 0.5$.",
        "$M \\approx 3.9 \\times 10^{-4}$ H.",
        "$|\\varepsilon| = M\\frac{\\Delta I}{\\Delta t} = 3.9 \\times 10^{-4} \\times \\frac{2}{0.01}$ $\\approx 0.079$ V.",
      ],
      answer: "About 0.39 mH; about 79 mV.",
    },
    {
      type: "explain-it",
      id: "mutual-inductance.explain",
      prompt: "Define mutual inductance and derive it for two long coaxial solenoids. On what factors does it depend?",
      modelAnswer:
        "Mutual inductance M is the flux linkage of one coil per unit current in the other: N₁Φ₁ = MI₂, so that a changing current induces an emf ε₁ = −M dI₂/dt; its unit is the henry. For an inner solenoid of radius r₁ and n₁ turns per unit length inside an outer solenoid with n₂ turns per unit length, both of length l, a current I₂ in the outer coil gives a field μ₀n₂I₂ through each of the n₁l turns of the inner coil, each of area πr₁². So N₁Φ₁ = μ₀n₁n₂πr₁²lI₂, giving M = μ₀n₁n₂πr₁²l. M depends on the numbers of turns, the sizes of the coils, their separation and relative orientation, and the permeability of the material inside.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "mutual-inductance.exam-unit",
          question: "Define one henry of mutual inductance.",
          modelAnswer: "Two coils have M = 1 H if a current changing at 1 A s⁻¹ in one induces an emf of 1 V in the other.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "mutual-inductance.exam-ar-core",
          question:
            "**Assertion (A):** Placing an iron core through two coils increases their mutual inductance.\n**Reason (R):** The flux linking the coils is multiplied by the relative permeability of the core.",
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
          id: "mutual-inductance.exam-find",
          question: "A current changing at 50 A s⁻¹ in one coil induces an emf of 20 mV in a nearby coil. Find M, and the flux linkage of the second coil when the first carries 3 A.",
          modelAnswer: "M = |ε|/(dI/dt) = 0.02/50 = 4 × 10⁻⁴ H.\nThe flux linkage is MI = 4 × 10⁻⁴ × 3 = 1.2 × 10⁻³ Wb."  ,
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "mutual-inductance.exam-perp",
          question: "Two coils are placed close together with their axes at right angles. Their mutual inductance is:",
          options: [
            { text: "very small, ideally zero", correct: true, feedback: "Yes. One coil's field lies in the other's plane, so little flux links it." },
            { text: "largest possible", feedback: "Coaxial coils couple best." },
            { text: "unchanged by orientation", feedback: "Orientation matters." },
            { text: "negative and large", feedback: "The coupling is weak." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "N_1\\Phi_1 = MI_2", note: "Definition; unit henry (H)." },
        { tex: "\\varepsilon_1 = -M\\frac{dI_2}{dt}", note: "Induced emf." },
        { tex: "M = \\mu_0 n_1 n_2 \\pi r_1^2 l", note: "Coaxial solenoids (×μᵣ with a core)." },
      ],
      points: [
        "M₁₂ = M₂₁.",
        "Depends on turns, size, separation, orientation and core material.",
        "Steady current: no induced emf.",
      ],
      mistakes: ["Use the inner (smaller) radius in M."],
      examTips: ["ε = M × (rate of change of current), not M × I."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "mutual-inductance.p-ar-iron",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** An iron core through two coils increases their mutual inductance.\n**Reason (R):** The SI unit of inductance is the henry.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but the unit doesn't explain A (the core's large permeability does)."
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
      "id": "mutual-inductance.p-find-m",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A current changing at 30 A s⁻¹ in one coil induces an emf of 0.15 V in another. Find their mutual inductance, and the flux linkage of the second coil when the first carries 2 A.",
      "modelAnswer": "M = |ε|/(dI/dt) = 0.15/30 = 5 × 10⁻³ H.\nThe flux linkage is MI = 5 × 10⁻³ × 2 = 0.01 Wb."
    },
    {
      "id": "mutual-inductance.p-coaxial-m",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "An inner solenoid of radius 1 cm with 2000 turns per metre lies inside an outer solenoid with 1000 turns per metre; both are 40 cm long. Find M, and the emf in the inner coil when the outer current rises by 5 A in 0.02 s.",
      "modelAnswer": "M = μ₀n₁n₂πr₁²l = 4π × 10⁻⁷ × 2000 × 1000 × π × 10⁻⁴ × 0.4.\nSo the mutual inductance is M ≈ 3.2 × 10⁻⁴ H.\nThe induced emf is |ε| = M ΔI/Δt = 3.2 × 10⁻⁴ × 5/0.02 ≈ 0.079 V."
    },
    {
      "id": "mutual-inductance.p-wireless-m",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A wireless phone charger has a flat coil in its base and another in the phone. An alternating current in the base coil induces an emf in the phone's coil. Take their mutual inductance as 2 μH.",
      "parts": [
        {
          "kind": "mcq",
          "id": "mutual-inductance.p-wireless-m-1",
          "question": "The charger works by",
          "options": [
            {
              "text": "self-induction",
              "feedback": "That's the emf in the same coil."
            },
            {
              "text": "mutual induction",
              "correct": true,
              "feedback": "A changing current in one coil induces an emf in the other."
            },
            {
              "text": "motional emf",
              "feedback": "Nothing is moving."
            },
            {
              "text": "static electricity",
              "feedback": "It's magnetic induction."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mutual-inductance.p-wireless-m-2",
          "question": "If the base current changes by 1 A in 0.5 μs, the average emf in the phone coil is",
          "options": [
            {
              "text": "1 μV",
              "feedback": "Divide by the time."
            },
            {
              "text": "0.5 V",
              "feedback": "M × ΔI/Δt."
            },
            {
              "text": "2 V",
              "feedback": "dI/dt = 2 × 10⁶ A s⁻¹."
            },
            {
              "text": "4 V",
              "correct": true,
              "feedback": "M dI/dt = 2 × 10⁻⁶ × 2 × 10⁶."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mutual-inductance.p-wireless-m-3",
          "question": "Lifting the phone a few centimetres off the base",
          "options": [
            {
              "text": "reverses the emf",
              "feedback": "It weakens it."
            },
            {
              "text": "reduces M, and the charging becomes much weaker",
              "correct": true,
              "feedback": "Less flux links the phone's coil."
            },
            {
              "text": "doesn't change M",
              "feedback": "M depends on separation."
            },
            {
              "text": "increases M",
              "feedback": "Separation reduces coupling."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "mutual-inductance.p-wireless-m-4",
          "question": "A steady direct current in the base coil would",
          "options": [
            {
              "text": "damage the phone",
              "feedback": "It would simply do nothing."
            },
            {
              "text": "induce no emf in the phone",
              "correct": true,
              "feedback": "No change in flux."
            },
            {
              "text": "charge the phone faster",
              "feedback": "Induction needs a change."
            },
            {
              "text": "induce a steady emf",
              "feedback": "Constant current, constant flux, no emf."
            }
          ]
        }
      ]
    },
    {
      "id": "mutual-inductance.p-full-m",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Define mutual inductance. Derive the mutual inductance of two long coaxial solenoids, and show that M₁₂ = M₂₁ in this case. List the factors on which M depends.",
      "modelAnswer": "The mutual inductance M of two coils is the flux linkage of one per unit current in the other, N₁Φ₁ = M₁₂I₂, so that ε₁ = −M dI₂/dt.\nFor an inner solenoid (radius r₁, n₁ turns per metre) inside an outer one (n₂ turns per metre), both of length l, a current I₂ in the outer gives B = μ₀n₂I₂ through each of the n₁l inner turns of area πr₁², so M₁₂ = μ₀n₁n₂πr₁²l.\nA current I₁ in the inner solenoid gives a field μ₀n₁I₁ only within radius r₁, so the flux through each of the n₂l outer turns is μ₀n₁I₁πr₁², giving M₂₁ = μ₀n₁n₂πr₁²l.\nSo the two mutual inductances are equal: M₁₂ = M₂₁ = M.\nM depends on the numbers of turns, the sizes of the coils, their separation and relative orientation, and the permeability of the core."
    },
  ],
  // practice-bank:end
};
