import type { Topic } from "../../schema";
import { ar } from "../shared";

export const dielectrics: Topic = {
  id: "dielectrics",
  title: "Dielectrics and polarisation",
  summary: "Put glass in an electric field: it doesn't conduct, but its molecules stretch and twist. The field inside it is weakened.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A slab of glass is placed in a uniform electric field. Glass is an insulator, so no current flows."],
      question: {
        kind: "mcq",
        id: "dielectrics.glass",
        question: "Is the field inside the glass the same as outside?",
        options: [
          {
            text: "No: it is reduced, because the glass becomes polarised",
            correct: true,
            feedback: "Yes. Charges in the molecules shift slightly, creating surface charges that oppose the applied field.",
          },
          { text: "Yes: insulators don't affect fields", feedback: "They don't conduct, but their charges shift and weaken the field inside." },
          { text: "It becomes zero, like in a conductor", feedback: "Only conductors cancel it completely; a dielectric only reduces it." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **dielectric** is an insulator. Its charges can't flow, but they can be displaced slightly within atoms and molecules.",
        "In **non-polar** molecules (like O₂, H₂), the centres of positive and negative charge coincide; an external field pulls them apart slightly, inducing a dipole. In **polar** molecules (like H₂O, HCl), permanent dipoles point randomly; a field tends to line them up.",
      ],
    },
    {
      type: "name-it",
      term: "Polarisation",
      statement:
        "In an external field, a dielectric develops a net dipole moment. The **polarisation** P is the dipole moment per unit volume. For linear materials it is proportional to the field, $\\vec P = \\chi_e\\vec E$, where $\\chi_e$ is the electric susceptibility. The result is equivalent to induced surface charges, $-\\sigma_p$ and $+\\sigma_p$, on the two faces, which produce a field **opposing** the external one.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "dielectrics.inside-net",
        question: "In the bulk of a uniformly polarised slab, is there any net charge?",
        options: [
          {
            text: "No: positive and negative charges of neighbouring dipoles cancel inside; only the surfaces carry net charge",
            correct: true,
            feedback: "Yes. Uncancelled charges appear only at the faces.",
          },
          { text: "Yes, positive throughout", feedback: "Inside, the dipoles' charges cancel." },
          { text: "Yes, negative throughout", feedback: "The interior is neutral." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Dielectric constant",
      statement:
        "The **dielectric constant** (relative permittivity) K of a material is the factor by which it reduces the field (and the force between charges) compared with vacuum: $K = \\varepsilon/\\varepsilon_0 = 1 + \\chi_e/\\varepsilon_0$. For vacuum K = 1; air ≈ 1.0006; paper ≈ 3.5; glass 5–10; water ≈ 80. The **dielectric strength** is the maximum field a dielectric can withstand without breaking down (air about 3 × 10⁶ V m⁻¹).",
    },
    {
      type: "trap",
      messages: ["A metal plate and a glass plate of the same thickness are put in the same uniform field."],
      question: {
        kind: "mcq",
        id: "dielectrics.metal-vs-glass",
        question: "Compare the fields inside them.",
        options: [
          { text: "Zero in the metal, reduced (but not zero) in the glass", correct: true, feedback: "Yes. A conductor's free charges cancel the field completely; a dielectric's bound charges only partly." },
          { text: "Zero in both", feedback: "A dielectric only reduces the field." },
          { text: "Unchanged in both", feedback: "Both affect the field inside them." },
        ],
      },
    },
    {
      type: "worked",
      problem: "The field between two charged plates in vacuum is 3.0 × 10⁵ V m⁻¹. A slab of dielectric constant K = 4 now fills the gap, with the charge on the plates unchanged. Find the new field, the susceptibility $\\chi_e$ and the polarisation P. ($\\varepsilon_0$ = 8.85 × 10⁻¹² C² N⁻¹ m⁻²)",
      steps: [
        "The induced surface charges oppose the field, which falls by the factor K: $E = \\frac{3.0 \\times 10^5}{4}$ $= 7.5 \\times 10^4$ V m⁻¹.",
        "$K = 1 + \\frac{\\chi_e}{\\varepsilon_0}$, so $\\chi_e = (K - 1)\\varepsilon_0$ $= 3 \\times 8.85 \\times 10^{-12}$ $= 2.66 \\times 10^{-11}$ C² N⁻¹ m⁻².",
        "$P = \\chi_e E$ $= 2.66 \\times 10^{-11} \\times 7.5 \\times 10^4$ $\\approx 2.0 \\times 10^{-6}$ C m⁻², which equals the induced surface charge density $\\sigma_p$.",
      ],
      answer: "E = 7.5 × 10⁴ V m⁻¹, χₑ = 2.66 × 10⁻¹¹ C² N⁻¹ m⁻², P ≈ 2.0 × 10⁻⁶ C m⁻².",
    },
    {
      type: "explain-it",
      id: "dielectrics.explain",
      prompt: "Distinguish between polar and non-polar dielectrics, and explain how each becomes polarised in an external field.",
      modelAnswer:
        "In a non-polar molecule the centres of positive and negative charge coincide, so it has no permanent dipole moment; an external field displaces them in opposite directions, inducing a dipole along the field. In a polar molecule the centres don't coincide, so it has a permanent dipole moment, but in the absence of a field the dipoles point randomly and cancel. An external field exerts a torque that tends to align them with the field, against thermal agitation. In both cases the dielectric acquires a net dipole moment per unit volume (polarisation), with induced surface charges that reduce the field inside it.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "dielectrics.exam-polar",
          question: "Give one example each of a polar and a non-polar molecule.",
          modelAnswer: "Polar: H₂O (or HCl); non-polar: O₂ (or H₂, CO₂).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "dielectrics.exam-ar-reduce",
          question:
            "**Assertion (A):** The field inside a dielectric placed in an external field is less than the external field.\n**Reason (R):** Induced surface charges on the dielectric produce a field opposing the external field.",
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
          id: "dielectrics.exam-define",
          question: "Define polarisation and dielectric constant.",
          modelAnswer: "Polarisation is the net dipole moment per unit volume of a dielectric in an electric field.\nThe dielectric constant K is the ratio of the permittivity of the medium to that of vacuum (ε/ε₀), equal to the factor by which the medium reduces the field or the force between charges.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "dielectrics.exam-force",
          question: "Two charges repel with 0.80 N in air. In a liquid of dielectric constant 4 at the same separation the force is:",
          options: [
            { text: "0.20 N", correct: true, feedback: "Yes. F/K." },
            { text: "3.2 N", feedback: "A dielectric reduces the force." },
            { text: "0.40 N", feedback: "Divide by K = 4." },
            { text: "0.80 N", feedback: "The medium reduces it." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Dielectric", meaning: "An insulator in which an electric field can induce polarisation." },
        { term: "Polarisation (P)", meaning: "Net induced dipole moment per unit volume; P = χₑE for linear dielectrics." },
        { term: "Dielectric constant (K)", meaning: "ε/ε₀; the factor by which the medium reduces the field and the force between charges." },
        { term: "Dielectric strength", meaning: "The maximum field a dielectric can withstand without breakdown (air ≈ 3 × 10⁶ V/m)." },
      ],
      points: [
        "Non-polar molecules: induced dipoles. Polar molecules: permanent dipoles aligned by the field.",
        "Polarisation ⇒ surface charges ±σₚ opposing the external field.",
        "Conductor: field inside 0; dielectric: field inside reduced by K.",
        "K: vacuum 1, air ≈ 1, paper ≈ 3.5, glass 5–10, water ≈ 80.",
      ],
      mistakes: ["Don't say a dielectric makes the field zero."],
      examTips: ["Contrast conductors and dielectrics in a field."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "dielectrics.p-polar-e",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Distinguish between polar and non-polar molecules. What happens to each in an external electric field?",
      "modelAnswer": "A non-polar molecule has the centres of its positive and negative charges together, so it has no permanent dipole moment.\nIn a field, the charges of a non-polar molecule are pulled apart slightly, so it gets an induced dipole moment along the field.\nA polar molecule already has a permanent dipole moment; a field tends to line these dipoles up, against the disorder caused by thermal motion."
    },
    {
      "id": "dielectrics.p-ar-reduce",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The field inside a dielectric placed in an external field is less than the external field.\n**Reason (R):** Induced surface charges on the dielectric produce a field opposing the external field.",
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
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
  ],
  // practice-bank:end
};
