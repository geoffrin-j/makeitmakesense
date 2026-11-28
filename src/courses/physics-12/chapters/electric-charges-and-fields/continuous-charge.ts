import type { Topic } from "../../schema";
import { ar } from "../shared";

export const continuousCharge: Topic = {
  id: "continuous-charge",
  title: "Continuous charge distributions",
  summary: "A charged rod holds trillions of electrons. Rather than count them, we describe how much charge sits on each metre, square metre or cubic metre.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["A charged metal sphere carries 1 μC, about 6 × 10¹² extra electrons."],
      question: {
        kind: "mcq",
        id: "continuous-charge.why",
        question: "Why do we treat its charge as smoothly spread rather than as separate electrons?",
        options: [
          {
            text: "There are so many that the graininess is invisible at everyday scales",
            correct: true,
            feedback: "Yes. Just as we treat water as continuous though it's made of molecules, we describe charge with densities.",
          },
          { text: "Electrons merge on a metal surface", feedback: "They stay separate; there are simply too many to track." },
          { text: "Charge isn't quantised on metals", feedback: "It is; the steps are just far too small to notice." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Charge densities",
      statement:
        "**Linear** charge density λ: charge per unit length, ΔQ/Δl (C m⁻¹), for wires and rods. **Surface** charge density σ: charge per unit area, ΔQ/ΔS (C m⁻²), for sheets and conductor surfaces. **Volume** charge density ρ: charge per unit volume, ΔQ/ΔV (C m⁻³), for charged volumes. Each Δ is small on a large scale but contains very many charges.",
      formula: "\\lambda = \\frac{\\Delta Q}{\\Delta l},\\quad \\sigma = \\frac{\\Delta Q}{\\Delta S},\\quad \\rho = \\frac{\\Delta Q}{\\Delta V}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "continuous-charge.sphere",
        question: "A conducting sphere of radius 10 cm carries 4π × 10⁻⁸ C, spread over its surface. Its surface charge density is:",
        options: [
          { text: "1 × 10⁻⁶ C m⁻²", correct: true, feedback: "Yes. σ = Q/4πR² = 4π × 10⁻⁸/(4π × 0.01)." },
          { text: "4π × 10⁻⁶ C m⁻²", feedback: "Divide by the area 4πR²." },
          { text: "1 × 10⁻⁴ C m⁻²", feedback: "R² = 0.01 m²." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "To find the field of a continuous distribution, divide it into small elements, each with charge such as ρΔV, treat each as a point charge, and add their fields vectorially (superposition). In the limit this sum becomes an integral: $\\vec E = \\frac{1}{4\\pi\\varepsilon_0}\\int \\frac{\\rho\\,dV}{r^2}\\hat r$.",
        "Such integrals are often hard. For symmetric distributions, Gauss's law (next lessons) gives the field much more easily.",
      ],
    },
    {
      type: "trap",
      messages: ["A rod 2 m long has charge 6 μC spread uniformly along it. A student says λ = 12 μC m⁻¹."],
      question: {
        kind: "mcq",
        id: "continuous-charge.rod",
        question: "What is λ really?",
        options: [
          { text: "3 μC m⁻¹", correct: true, feedback: "Yes. λ = Q/L = 6/2." },
          { text: "12 μC m⁻¹", feedback: "Divide by the length, don't multiply." },
          { text: "6 μC m⁻¹", feedback: "Charge per metre: 6 μC ÷ 2 m." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the charge density in each case: (a) 2.0 μC spread evenly along a 50 cm rod; (b) 1.0 μC spread evenly over a 0.20 m² plate; (c) 3.0 μC spread evenly through a sphere of radius 10 cm.",
      steps: [
        "(a) $\\lambda = \\frac{Q}{l} = \\frac{2.0 \\times 10^{-6}}{0.50}$ $= 4.0 \\times 10^{-6}$ C m⁻¹.",
        "(b) $\\sigma = \\frac{Q}{S} = \\frac{1.0 \\times 10^{-6}}{0.20}$ $= 5.0 \\times 10^{-6}$ C m⁻².",
        "(c) Volume $= \\frac43\\pi(0.10)^3$ $= 4.19 \\times 10^{-3}$ m³.",
        "$\\rho = \\frac{3.0 \\times 10^{-6}}{4.19 \\times 10^{-3}}$ $= 7.2 \\times 10^{-4}$ C m⁻³.",
      ],
      answer: "λ = 4.0 × 10⁻⁶ C m⁻¹, σ = 5.0 × 10⁻⁶ C m⁻², ρ = 7.2 × 10⁻⁴ C m⁻³.",
    },
    {
      type: "explain-it",
      id: "continuous-charge.explain",
      prompt: "Define linear, surface and volume charge density, giving the SI unit and one example of where each is used.",
      modelAnswer:
        "Linear charge density λ is the charge per unit length (C/m), used for a long charged wire or rod. Surface charge density σ is the charge per unit area (C/m²), used for a charged sheet or the surface of a conductor. Volume charge density ρ is the charge per unit volume (C/m³), used for charge spread through a volume such as a charged insulating sphere. In each case the small element chosen is tiny on a large scale but still contains a very large number of charges.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "continuous-charge.exam-sigma",
          question: "Write the SI unit of surface charge density.",
          modelAnswer: "C m⁻² (coulomb per square metre).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "continuous-charge.exam-ar",
          question:
            "**Assertion (A):** Charge on a macroscopic body can be treated as continuously distributed.\n**Reason (R):** Charge is quantised.",
          options: ar(1, [
            "Both are true, but quantisation doesn't explain why we can treat charge as continuous (the huge numbers do).",
            "Correct. Both are true, but R doesn't explain A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "continuous-charge.exam-volume",
          question: "A sphere of radius 3 cm has a charge of 3.6π nC spread uniformly through its volume. Find ρ.",
          modelAnswer: "V = (4/3)πR³ = (4/3)π(0.03)³ = 3.6π × 10⁻⁵ m³.\nρ = Q/V = 3.6π × 10⁻⁹/(3.6π × 10⁻⁵) = 1 × 10⁻⁴ C m⁻³.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "continuous-charge.exam-ring",
          question: "A ring of radius R carries charge Q uniformly. Its linear charge density is:",
          options: [
            { text: "Q/2πR", correct: true, feedback: "Yes: charge over circumference." },
            { text: "Q/πR²", feedback: "That's per unit area of a disc." },
            { text: "Q/R", feedback: "Divide by the circumference 2πR." },
            { text: "Q/4πR²", feedback: "That's a spherical surface." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Linear charge density (λ)", meaning: "Charge per unit length, C m⁻¹." },
        { term: "Surface charge density (σ)", meaning: "Charge per unit area, C m⁻²." },
        { term: "Volume charge density (ρ)", meaning: "Charge per unit volume, C m⁻³." },
      ],
      formulas: [{ tex: "\\vec E = \\frac{1}{4\\pi\\varepsilon_0}\\int\\frac{dq}{r^2}\\hat r", note: "Field of a continuous distribution (superposition)." }],
      points: ["Treat small elements as point charges and add.", "Symmetric distributions: use Gauss's law instead."],
      mistakes: ["Don't mix up per length, per area and per volume."],
      examTips: ["Write the geometry (length, area, volume) before dividing."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "continuous-charge.p-ar-lambda",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Linear charge density is measured in C m⁻¹.\n**Reason (R):** Volume charge density is the charge per unit area.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: that's surface charge density."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "continuous-charge.p-sphere-sigma",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A conducting sphere of radius 5 cm carries a charge of 0.25 μC on its surface. Find its surface charge density.",
      "modelAnswer": "σ = Q/(4πR²) = 0.25 × 10⁻⁶/(4π × 0.05²).\nSo σ ≈ 8.0 × 10⁻⁶ C m⁻²."
    },
    {
      "id": "continuous-charge.p-rod-field",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Why is Gauss's law easy to use for an infinitely long wire but not for a short charged rod?",
      "modelAnswer": "For an infinitely long wire, symmetry means E is radial and constant on a coaxial cylinder, so the flux integral is simply E × 2πrl.\nFor a short rod, the field varies in size and direction over any simple surface, so E can't be taken out of the flux integral."
    },
    {
      "id": "continuous-charge.p-case-rod",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A thin rod 50 cm long has 5 μC spread uniformly along it. A thin square plate of side 10 cm has 2 μC spread uniformly over one face, and a solid insulating sphere of radius 3 cm has 1.13 μC spread through its volume.",
      "parts": [
        {
          "kind": "mcq",
          "id": "continuous-charge.p-case-rod-1",
          "question": "The rod's linear charge density is",
          "options": [
            {
              "text": "2.5 μC m⁻¹",
              "feedback": "Divide by 0.5, not multiply."
            },
            {
              "text": "5 μC m⁻¹",
              "feedback": "The rod is 0.5 m long."
            },
            {
              "text": "10 μC m⁻¹",
              "correct": true,
              "feedback": "5 μC/0.5 m."
            },
            {
              "text": "100 μC m⁻¹",
              "feedback": "Check: 5/0.5."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "continuous-charge.p-case-rod-2",
          "question": "The plate's surface charge density is",
          "options": [
            {
              "text": "20 μC m⁻²",
              "feedback": "Area = 0.01 m²."
            },
            {
              "text": "200 μC m⁻²",
              "correct": true,
              "feedback": "2 μC/0.01 m²."
            },
            {
              "text": "2 μC m⁻²",
              "feedback": "Divide by the area."
            },
            {
              "text": "2000 μC m⁻²",
              "feedback": "0.1 × 0.1 = 0.01."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "continuous-charge.p-case-rod-3",
          "question": "The sphere's volume charge density is about",
          "options": [
            {
              "text": "10⁻⁴ C m⁻³",
              "feedback": "Divide charge by volume."
            },
            {
              "text": "1.13 C m⁻³",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "1 C m⁻³",
              "feedback": "Check the volume: about 1.13 × 10⁻⁴ m³."
            },
            {
              "text": "0.01 C m⁻³",
              "correct": true,
              "feedback": "1.13 × 10⁻⁶/(4/3 π × 2.7 × 10⁻⁵) ≈ 1.13 × 10⁻⁶/1.13 × 10⁻⁴."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "continuous-charge.p-case-rod-4",
          "question": "To find the field of the short rod at a nearby point, you would",
          "options": [
            {
              "text": "use σ/2ε₀",
              "feedback": "That's a sheet."
            },
            {
              "text": "add the fields of small charge elements (integrate)",
              "correct": true,
              "feedback": "No symmetry for Gauss's law."
            },
            {
              "text": "use Gauss's law with a cylinder",
              "feedback": "A short rod lacks the needed symmetry."
            },
            {
              "text": "treat it as a point charge always",
              "feedback": "Only far away."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
