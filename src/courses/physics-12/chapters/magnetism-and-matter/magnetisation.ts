import type { Topic } from "../../schema";
import { ar } from "../shared";

export const magnetisation: Topic = {
  id: "magnetisation",
  title: "Magnetisation and magnetic intensity",
  summary: "Put an iron core in a solenoid and the field jumps hundreds of times. Two new quantities split that field into the part from the current and the part from the material.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["A solenoid gives a field of 2 mT. You slide a soft iron rod into it, and the field inside rises to about 1 T."],
      question: {
        kind: "mcq",
        id: "magnetisation.extra",
        question: "Where does the extra field come from?",
        options: [
          {
            text: "The iron's atomic magnetic moments line up with the field and add their own field",
            correct: true,
            feedback: "Yes. The iron becomes magnetised.",
          },
          { text: "The current in the coil increases", feedback: "The current is unchanged." },
          { text: "Iron conducts the current better", feedback: "The extra field comes from the iron's magnetic dipoles." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Magnetisation",
      statement:
        "The magnetisation M of a material is its net magnetic moment per unit volume. It is a vector, measured in A m⁻¹.",
      formula: "\\vec M = \\frac{\\vec m_{net}}{V}",
    },
    {
      type: "derivation",
      title: "Splitting the field: magnetic intensity",
      steps: [
        "In an empty solenoid, $B_0 = \\mu_0 nI$. With a core, the material adds $B_m = \\mu_0 M$, so $B = B_0 + B_m = \\mu_0 nI + \\mu_0 M$.",
        "Define the **magnetic intensity** $\\vec H = \\frac{\\vec B}{\\mu_0} - \\vec M$ (unit A m⁻¹). In the solenoid, H = nI: it depends only on the current.",
        "So $\\vec B = \\mu_0(\\vec H + \\vec M)$: H is the part due to external currents, M the part due to the material.",
      ],
      result: "\\vec B = \\mu_0(\\vec H + \\vec M)",
    },
    {
      type: "derivation",
      title: "Susceptibility and permeability",
      steps: [
        "For most materials, M is proportional to H: $\\vec M = \\chi\\vec H$, where the **magnetic susceptibility** χ is a dimensionless number.",
        "Then $\\vec B = \\mu_0(1 + \\chi)\\vec H = \\mu_0\\mu_r\\vec H$, where $\\mu_r = 1 + \\chi$ is the **relative permeability**.",
        "The **permeability** of the material is $\\mu = \\mu_0\\mu_r$, so $\\vec B = \\mu\\vec H$.",
      ],
      result: "\\mu_r = 1 + \\chi,\\quad \\vec B = \\mu\\vec H",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "magnetisation.vacuum",
        question: "For vacuum, what are χ and μᵣ?",
        options: [
          { text: "χ = 0 and μᵣ = 1", correct: true, feedback: "Yes. Nothing to magnetise, so M = 0 and B = μ₀H." },
          { text: "χ = 1 and μᵣ = 0", feedback: "μᵣ = 1 + χ." },
          { text: "χ = 1 and μᵣ = 2", feedback: "Vacuum has no magnetisation." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says H and B are just two names for the same thing."],
      question: {
        kind: "mcq",
        id: "magnetisation.h",
        question: "What's the difference?",
        options: [
          {
            text: "H depends only on the free currents (nI in a solenoid); B also includes the material's contribution μ₀M",
            correct: true,
            feedback: "Yes. Insert a core: H stays nI, while B can rise a thousandfold.",
          },
          { text: "There is none: B = H always", feedback: "B = μH; they also have different units (T and A m⁻¹)." },
          { text: "H is the field outside a magnet, B inside", feedback: "Both are defined everywhere." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A solenoid with 1000 turns per metre carries 2 A. Its core has relative permeability 800. Find H, the susceptibility, M and B.",
      steps: [
        "$H = nI = 1000 \\times 2$ $= 2000$ A m⁻¹.",
        "$\\chi = \\mu_r - 1 = 799$, so $M = \\chi H = 799 \\times 2000$ $\\approx 1.6 \\times 10^6$ A m⁻¹.",
        "$B = \\mu_0\\mu_r H = 4\\pi \\times 10^{-7} \\times 800 \\times 2000$ $\\approx 2.0$ T.",
      ],
      answer: "H = 2000 A m⁻¹; χ = 799; M ≈ 1.6 × 10⁶ A m⁻¹; B ≈ 2.0 T.",
    },
    {
      type: "explain-it",
      id: "magnetisation.explain",
      prompt: "Define magnetisation, magnetic intensity and magnetic susceptibility, and derive the relation μᵣ = 1 + χ.",
      modelAnswer:
        "Magnetisation M is the net magnetic moment per unit volume of a material, in A m⁻¹. Inside a solenoid filled with a material, the field is B = μ₀nI + μ₀M, the first part due to the current and the second due to the material. The magnetic intensity is defined as H = B/μ₀ − M, so that B = μ₀(H + M); in the solenoid H = nI depends only on the current. For many materials, M is proportional to H, M = χH, where χ is the magnetic susceptibility. Then B = μ₀(1 + χ)H. Writing B = μ₀μᵣH defines the relative permeability, so μᵣ = 1 + χ.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "magnetisation.exam-unit",
          question: "State the SI unit of magnetisation and of magnetic intensity.",
          modelAnswer: "Both are measured in A m⁻¹.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "magnetisation.exam-ar-dimless",
          question:
            "**Assertion (A):** Magnetic susceptibility is a dimensionless quantity.\n**Reason (R):** Magnetisation and magnetic intensity have the same units.",
          options: ar(0, [
            "Correct. χ = M/H.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "magnetisation.exam-num",
          question: "A material placed in a magnetic intensity of 1500 A m⁻¹ acquires a magnetisation of 3 A m⁻¹. Find its susceptibility and relative permeability.",
          modelAnswer: "χ = M/H = 3/1500 = 2 × 10⁻³.\nμᵣ = 1 + χ = 1.002.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "magnetisation.exam-core",
          question: "Filling a long solenoid with a core of relative permeability μᵣ, with the current unchanged, multiplies:",
          options: [
            { text: "B by μᵣ, leaving H unchanged", correct: true, feedback: "Yes. H = nI; B = μ₀μᵣH." },
            { text: "H by μᵣ, leaving B unchanged", feedback: "H depends only on the current." },
            { text: "both B and H by μᵣ", feedback: "H = nI doesn't change." },
            { text: "neither", feedback: "B rises." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Magnetisation M", meaning: "Net magnetic moment per unit volume (A m⁻¹)." },
        { term: "Magnetic intensity H", meaning: "H = B/μ₀ − M (A m⁻¹); H = nI in a solenoid." },
        { term: "Susceptibility χ", meaning: "M = χH; dimensionless." },
      ],
      formulas: [
        { tex: "\\vec B = \\mu_0(\\vec H + \\vec M)", note: "Field = current part + material part." },
        { tex: "\\mu_r = 1 + \\chi", note: "Relative permeability." },
        { tex: "\\vec B = \\mu_0\\mu_r\\vec H = \\mu\\vec H", note: "Linear materials." },
      ],
      points: ["Vacuum: χ = 0, μᵣ = 1.", "A core leaves H unchanged but multiplies B by μᵣ."],
      mistakes: ["Don't confuse B (tesla) with H (A m⁻¹)."],
      examTips: ["χ = μᵣ − 1: for large μᵣ, χ ≈ μᵣ."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "magnetisation.p-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The SI unit of magnetisation is",
      "options": [
        {
          "text": "A m⁻¹",
          "correct": true,
          "feedback": "Magnetic moment (A m²) per volume (m³)."
        },
        {
          "text": "T",
          "feedback": "That's B."
        },
        {
          "text": "A m²",
          "feedback": "That's magnetic moment."
        },
        {
          "text": "dimensionless",
          "feedback": "That's susceptibility."
        }
      ]
    },
    {
      "id": "magnetisation.p-type-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A material has a susceptibility of 4 × 10⁻⁵. Find its relative permeability and state what kind of material it is.",
      "modelAnswer": "μᵣ = 1 + χ = 1.00004.\nχ is small and positive, so the material is paramagnetic."
    },
    {
      "id": "magnetisation.p-define-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Define magnetisation, magnetic intensity and magnetic susceptibility. Derive the relation between relative permeability and susceptibility.",
      "modelAnswer": "Magnetisation M is the net magnetic moment per unit volume of a material, measured in A m⁻¹.\nMagnetic intensity is H = B/μ₀ − M; inside a solenoid it equals nI, depending only on the current.\nThe susceptibility χ is defined by M = χH; it is dimensionless.\nFrom B = μ₀(H + M) = μ₀(H + χH) = μ₀(1 + χ)H.\nWriting B = μ₀μᵣH, the relative permeability is μᵣ = 1 + χ."
    },
    {
      "id": "magnetisation.p-mur",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A material has susceptibility 499. Its relative permeability is",
      "options": [
        {
          "text": "499",
          "feedback": "μᵣ = 1 + χ."
        },
        {
          "text": "1/499",
          "feedback": "Add, don't invert."
        },
        {
          "text": "500",
          "correct": true,
          "feedback": "μᵣ = 1 + χ."
        },
        {
          "text": "498",
          "feedback": "Add 1."
        }
      ]
    },
    {
      "id": "magnetisation.p-core-m",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A solenoid with 500 turns per metre carries 4 A. Its core has relative permeability 1000. Find H, B and M in the core.",
      "modelAnswer": "H = nI = 500 × 4 = 2000 A m⁻¹.\nB = μ₀μᵣH = 4π × 10⁻⁷ × 1000 × 2000 ≈ 2.5 T.\nM = χH = (μᵣ − 1)H = 999 × 2000 ≈ 2.0 × 10⁶ A m⁻¹."
    },
    {
      "id": "magnetisation.p-salt-m",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A sample of a paramagnetic salt is placed in a magnetic intensity of 2 × 10⁴ A m⁻¹ at room temperature. It acquires a magnetisation of 8 A m⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "magnetisation.p-salt-m-1",
          "question": "Its susceptibility is",
          "options": [
            {
              "text": "2.5 × 10³",
              "feedback": "That's H/M."
            },
            {
              "text": "4 × 10⁻⁴",
              "correct": true,
              "feedback": "χ = M/H."
            },
            {
              "text": "−4 × 10⁻⁴",
              "feedback": "Paramagnets have positive χ."
            },
            {
              "text": "1.6 × 10⁵",
              "feedback": "Divide M by H."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "magnetisation.p-salt-m-2",
          "question": "Its relative permeability is",
          "options": [
            {
              "text": "400",
              "feedback": "χ is small."
            },
            {
              "text": "4 × 10⁻⁴",
              "feedback": "μᵣ = 1 + χ."
            },
            {
              "text": "1.0004",
              "correct": true,
              "feedback": "1 + χ."
            },
            {
              "text": "0.9996",
              "feedback": "χ is positive."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "magnetisation.p-salt-m-3",
          "question": "The field B inside the sample is about",
          "options": [
            {
              "text": "2 × 10⁴ T",
              "feedback": "Multiply by μ₀."
            },
            {
              "text": "2.5 T",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "1 × 10⁻⁵ T",
              "feedback": "That's μ₀M alone."
            },
            {
              "text": "2.5 × 10⁻² T",
              "correct": true,
              "feedback": "μ₀(H + M)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "magnetisation.p-salt-m-4",
          "question": "If the sample is cooled in the same H, its magnetisation",
          "options": [
            {
              "text": "becomes negative",
              "feedback": "It stays paramagnetic."
            },
            {
              "text": "stays the same",
              "feedback": "Paramagnetism depends on temperature."
            },
            {
              "text": "increases",
              "correct": true,
              "feedback": "Less thermal agitation disturbs the alignment."
            },
            {
              "text": "decreases",
              "feedback": "Cooling helps alignment."
            }
          ]
        }
      ]
    },
    {
      "id": "magnetisation.p-core",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A core of relative permeability μᵣ is inserted into a long solenoid, keeping the current the same. The quantity that stays unchanged inside is",
      "options": [
        {
          "text": "M",
          "feedback": "M was zero before."
        },
        {
          "text": "the flux through the coil",
          "feedback": "It rises with B."
        },
        {
          "text": "B",
          "feedback": "B is multiplied by μᵣ."
        },
        {
          "text": "H",
          "correct": true,
          "feedback": "H = nI depends only on the current."
        }
      ]
    },
    {
      "id": "magnetisation.p-find-m-d",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "In an iron rod, B = 1.2 T when H = 1000 A m⁻¹. Find the magnetisation and the susceptibility.",
      "modelAnswer": "M = B/μ₀ − H = 1.2/(4π × 10⁻⁷) − 1000 ≈ 9.54 × 10⁵ A m⁻¹.\nSo the susceptibility is χ = M/H ≈ 954, typical of a ferromagnet."
    },
    {
      "id": "magnetisation.p-core-d",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A long solenoid with 800 turns per metre carries 0.5 A. With a ferromagnetic core inside, the field in the core is measured as 0.5 T.",
      "parts": [
        {
          "kind": "mcq",
          "id": "magnetisation.p-core-d-1",
          "question": "The magnetic intensity H in the core is",
          "options": [
            {
              "text": "0.5 A m⁻¹",
              "feedback": "H = nI = 800 × 0.5."
            },
            {
              "text": "4 × 10⁵ A m⁻¹",
              "feedback": "That's about M."
            },
            {
              "text": "1600 A m⁻¹",
              "feedback": "Multiply n by I."
            },
            {
              "text": "400 A m⁻¹",
              "correct": true,
              "feedback": "nI."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "magnetisation.p-core-d-2",
          "question": "The relative permeability of the core is about",
          "options": [
            {
              "text": "100",
              "feedback": "Check the arithmetic."
            },
            {
              "text": "10⁴",
              "feedback": "0.5/5 × 10⁻⁴ ≈ 1000."
            },
            {
              "text": "1.0",
              "feedback": "That's vacuum."
            },
            {
              "text": "1000",
              "correct": true,
              "feedback": "B/(μ₀H) = 0.5/(5.03 × 10⁻⁴)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "magnetisation.p-core-d-3",
          "question": "The magnetisation of the core is about",
          "options": [
            {
              "text": "4 × 10⁸ A m⁻¹",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "4 × 10⁵ A m⁻¹",
              "correct": true,
              "feedback": "B/μ₀ − H."
            },
            {
              "text": "0.5 A m⁻¹",
              "feedback": "M = B/μ₀ − H."
            },
            {
              "text": "400 A m⁻¹",
              "feedback": "That's H."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "magnetisation.p-core-d-4",
          "question": "If the core is removed, the field inside becomes about",
          "options": [
            {
              "text": "0.5 T",
              "feedback": "The core provided most of it."
            },
            {
              "text": "5 × 10⁻² T",
              "feedback": "μ₀ × 400 ≈ 5 × 10⁻⁴."
            },
            {
              "text": "5 × 10⁻⁴ T",
              "correct": true,
              "feedback": "μ₀nI."
            },
            {
              "text": "zero",
              "feedback": "The current still makes a field."
            }
          ]
        }
      ]
    },
    {
      "id": "magnetisation.p-classify-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Define susceptibility and relative permeability and show how they are related. Using these, classify magnetic materials, giving the typical range of χ and μᵣ for each class.",
      "modelAnswer": "Susceptibility χ is the ratio of magnetisation to magnetic intensity, M = χH, and relative permeability μᵣ is defined by B = μ₀μᵣH.\nSince B = μ₀(H + M) = μ₀(1 + χ)H, the two are related by μᵣ = 1 + χ.\nDiamagnetic materials have small negative χ (about −10⁻⁵), so μᵣ is just below 1; a superconductor is the extreme case with χ = −1 and μᵣ = 0.\nParamagnetic materials have small positive χ (about 10⁻⁵ to 10⁻³), so μᵣ is just above 1.\nFerromagnetic materials have very large positive χ, with μᵣ in the hundreds or thousands."
    },
  ],
  // practice-bank:end
};
