import type { Topic } from "../../schema";
import { ar } from "../shared";

export const complexMagnetism: Topic = {
  id: "complex-magnetism",
  title: "Magnetic properties of complexes",
  summary: "Weigh a complex in a magnetic field and you can count its unpaired electrons, and often guess its shape.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A sample of a complex is hung from a balance between the poles of a magnet. When the magnet is switched on, the sample seems to get heavier."],
      question: {
        kind: "mcq",
        id: "complex-magnetism.balance",
        question: "What does that tell you?",
        options: [
          {
            text: "It is pulled into the field, so it has unpaired electrons (paramagnetic)",
            correct: true,
            feedback: "Yes. Unpaired electrons act like tiny magnets. The bigger the pull, the more unpaired electrons: that's magnetic susceptibility.",
          },
          { text: "It is diamagnetic", feedback: "Diamagnetic samples are weakly pushed out of the field, so they'd seem slightly lighter." },
          { text: "It contains iron", feedback: "Many metal complexes are paramagnetic, not only iron ones. It's about unpaired electrons." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Spin-only magnetic moment",
      statement:
        "The magnetic moment of a complex is measured from magnetic susceptibility. Counting only the spin of $n$ unpaired electrons, it is given in **Bohr magnetons (BM)** by:",
      formula: "\\mu = \\sqrt{n(n+2)}\\ \\text{BM}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "complex-magnetism.mu-to-n",
        question: "A complex has a magnetic moment of 5.92 BM. How many unpaired electrons?",
        options: [
          { text: "5", correct: true, feedback: "Yes. $\\sqrt{5 \\times 7} = \\sqrt{35} \\approx 5.92$." },
          { text: "6", feedback: "$\\sqrt{6 \\times 8} \\approx 6.93$. Try 5: $\\sqrt{35} \\approx 5.92$." },
          { text: "4", feedback: "$\\sqrt{4 \\times 6} \\approx 4.90$." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "For Ti³⁺ (d¹), V³⁺ (d²) and Cr³⁺ (d³), two 3d orbitals are already empty for d²sp³ bonding, so the complexes have the same number of unpaired electrons as the free ions.",
        "From d⁴ to d⁶, the ion must pair electrons to empty two 3d orbitals, and here the magnetic data split. $\\ce{[Mn(CN)6]^3-}$ has 2 unpaired electrons but $\\ce{[MnCl6]^3-}$ has 4; $\\ce{[Fe(CN)6]^3-}$ has 1 but $\\ce{[FeF6]^3-}$ has 5; $\\ce{[Co(C2O4)3]^3-}$ has none but $\\ce{[CoF6]^3-}$ has 4.",
        "VBT explains this with inner orbital (d²sp³) and outer orbital (sp³d²) complexes, but it can't say *which* ligand will force pairing.",
      ],
    },
    {
      type: "trap",
      messages: ["$\\ce{[MnBr4]^2-}$ has a measured magnetic moment of about 5.9 BM. Mn²⁺ is 3d⁵, and with CN = 4 it could be tetrahedral (sp³) or square planar (dsp²)."],
      question: {
        kind: "mcq",
        id: "complex-magnetism.mnbr4",
        question: "Which shape fits?",
        options: [
          {
            text: "Tetrahedral: 5.9 BM means 5 unpaired electrons, so no 3d orbital was emptied for dsp²",
            correct: true,
            feedback: "Yes. dsp² would need pairing to free a 3d orbital, leaving only 3 unpaired electrons (about 3.9 BM).",
          },
          { text: "Square planar: four ligands are usually square planar", feedback: "Four ligands can be either. The magnetic moment decides: 5 unpaired electrons rule out dsp²." },
          { text: "Can't tell from magnetic data", feedback: "That's exactly what magnetic data are good for here." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the spin-only magnetic moment of (a) $\\ce{[Fe(CN)6]^3-}$ (1 unpaired electron) and (b) $\\ce{[MnCl6]^3-}$ (4 unpaired).",
      steps: [
        "(a) $\\mu = \\sqrt{1 \\times 3} = \\sqrt 3$ $\\approx 1.73$ BM.",
        "(b) $\\mu = \\sqrt{4 \\times 6} = \\sqrt{24}$ $\\approx 4.90$ BM.",
      ],
      answer: "(a) 1.73 BM; (b) 4.90 BM.",
    },
    {
      type: "explain-it",
      id: "complex-magnetism.explain-fe",
      prompt: "[Fe(H₂O)₆]³⁺ is strongly paramagnetic whereas [Fe(CN)₆]³⁻ is weakly paramagnetic. Explain.",
      modelAnswer:
        "Both contain Fe³⁺, which is 3d⁵. With the weak ligand H₂O no pairing occurs, so all five d electrons stay unpaired (outer orbital, sp³d²), giving a large magnetic moment of about 5.92 BM. With the strong ligand CN⁻ the electrons pair up into three 3d orbitals (inner orbital, d²sp³), leaving only one unpaired electron, so the moment is only about 1.73 BM.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "complex-magnetism.exam-formula",
          question: "Write the spin-only formula for magnetic moment and give its value for 3 unpaired electrons.",
          modelAnswer: "$\\mu = \\sqrt{n(n+2)}$ BM; for n = 3, $\\sqrt{15} \\approx 3.87$ BM.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "complex-magnetism.exam-ar-dia",
          question:
            "**Assertion (A):** $\\ce{[Co(NH3)6]^3+}$ is paramagnetic.\n**Reason (R):** In $\\ce{[Co(NH3)6]^3+}$, the six 3d electrons of Co³⁺ are all paired in d²sp³ hybridisation.",
          options: ar(3, [
            "A is false: all electrons are paired, so it is diamagnetic.",
            "A is false.",
            "A is false.",
            "Correct. A is false (it's diamagnetic), and R is true: that pairing is the reason it's diamagnetic.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "complex-magnetism.exam-predict",
          question: "A complex of Ni²⁺ with four ligands has a magnetic moment of 2.83 BM. How many unpaired electrons does it have, and what is its likely shape?",
          modelAnswer: "$\\sqrt{n(n+2)} = 2.83$ gives n = 2 unpaired electrons.\nNo pairing has happened, so no 3d orbital is free for dsp²; it uses sp³ hybrids and is tetrahedral.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "complex-magnetism.exam-highest",
          question: "Which complex has the highest spin-only magnetic moment?",
          options: [
            { text: "$\\ce{[FeF6]^3-}$", correct: true, feedback: "Yes: 5 unpaired electrons, about 5.92 BM." },
            { text: "$\\ce{[Fe(CN)6]^3-}$", feedback: "Only 1 unpaired electron: 1.73 BM." },
            { text: "$\\ce{[CoF6]^3-}$", feedback: "4 unpaired: 4.90 BM. [FeF₆]³⁻ has 5." },
            { text: "$\\ce{[Ni(CN)4]^2-}$", feedback: "Diamagnetic: 0 BM." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [{ tex: "\\mu = \\sqrt{n(n+2)}", note: "Spin-only magnetic moment; $n$ = number of unpaired electrons.", units: "BM" }],
      points: [
        "n = 1, 2, 3, 4, 5 → 1.73, 2.83, 3.87, 4.90, 5.92 BM.",
        "Paramagnetic: unpaired electrons, attracted into a field. Diamagnetic: all paired, weakly repelled.",
        "d¹–d³: complexes have the same unpaired electrons as the free ion. d⁴–d⁶: depends on the ligand (inner vs outer orbital).",
        "[MnBr₄]²⁻ (5.9 BM, 5 unpaired) is tetrahedral, not square planar.",
      ],
      mistakes: ["Don't use the atom's configuration: use the ion's (e.g. Fe³⁺ is 3d⁵)."],
      examTips: ["From μ, find n, then decide which hybridisation is possible."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "complex-magnetism.p-spin-only",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write the spin-only formula for the magnetic moment of a complex. Calculate it for complexes with 1 and with 3 unpaired electrons.",
      "modelAnswer": "The spin-only magnetic moment is μ = √(n(n+2)) BM, where n is the number of unpaired electrons.\nFor n = 1, μ = √3 ≈ 1.73 BM.\nFor n = 3, μ = √15 ≈ 3.87 BM."
    },
    {
      "id": "complex-magnetism.p-mn-aqua",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The spin-only magnetic moment of $\\ce{[Mn(H2O)6]^2+}$ (high spin) is about",
      "options": [
        {
          "text": "0 BM",
          "feedback": "High-spin d⁵ has five unpaired electrons."
        },
        {
          "text": "5.92 BM",
          "correct": true,
          "feedback": "Mn²⁺ is 3d⁵ with five unpaired electrons: √35."
        },
        {
          "text": "1.73 BM",
          "feedback": "That's one unpaired electron (the low-spin cyanide complex)."
        },
        {
          "text": "4.90 BM",
          "feedback": "That's four unpaired electrons."
        }
      ]
    },
    {
      "id": "complex-magnetism.p-fe-two",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Predict the number of unpaired electrons in $\\ce{[Fe(CN)6]^4-}$ (strong field) and $\\ce{[Fe(H2O)6]^2+}$ (weak field).",
      "modelAnswer": "Both contain Fe²⁺ (3d⁶). With strong-field CN⁻ all six electrons pair in t₂g (t₂g⁶), so there are no unpaired electrons.\nWith weak-field H₂O the configuration is t₂g⁴ e_g², which has four unpaired electrons."
    },
    {
      "id": "complex-magnetism.p-case-iron",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Magnetic measurements on four iron complexes gave: $\\ce{[FeF6]^3-}$ 5.9 BM, $\\ce{[Fe(CN)6]^3-}$ 1.7 BM, $\\ce{[Fe(H2O)6]^2+}$ 4.9 BM and $\\ce{[Fe(CN)6]^4-}$ 0 BM.",
      "parts": [
        {
          "kind": "mcq",
          "id": "complex-magnetism.p-case-iron-1",
          "question": "The number of unpaired electrons in $\\ce{[FeF6]^3-}$ is",
          "options": [
            {
              "text": "1",
              "feedback": "That would be 1.73 BM."
            },
            {
              "text": "5",
              "correct": true,
              "feedback": "√(5 × 7) ≈ 5.9."
            },
            {
              "text": "3",
              "feedback": "That would be 3.87 BM."
            },
            {
              "text": "4",
              "feedback": "That would be 4.90 BM."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "complex-magnetism.p-case-iron-2",
          "question": "$\\ce{[Fe(CN)6]^3-}$ has one unpaired electron because",
          "options": [
            {
              "text": "it is tetrahedral",
              "feedback": "It is octahedral (six ligands)."
            },
            {
              "text": "CN⁻ is a weak-field ligand",
              "feedback": "CN⁻ is strong-field."
            },
            {
              "text": "Fe³⁺ has only one d electron",
              "feedback": "Fe³⁺ is 3d⁵."
            },
            {
              "text": "CN⁻ is a strong-field ligand that pairs the 3d⁵ electrons",
              "correct": true,
              "feedback": "t₂g⁵: one unpaired."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "complex-magnetism.p-case-iron-3",
          "question": "$\\ce{[Fe(CN)6]^4-}$ is",
          "options": [
            {
              "text": "paramagnetic with four unpaired electrons",
              "feedback": "That's the aqua complex."
            },
            {
              "text": "paramagnetic with one unpaired electron",
              "feedback": "That's the iron(III) cyanide complex."
            },
            {
              "text": "diamagnetic because iron has no d electrons",
              "feedback": "Fe²⁺ has six d electrons, all paired."
            },
            {
              "text": "diamagnetic, with configuration t₂g⁶ e_g⁰",
              "correct": true,
              "feedback": "Fe²⁺ d⁶, all paired."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "complex-magnetism.p-case-iron-4",
          "question": "Which complex is an outer orbital complex according to VBT?",
          "options": [
            {
              "text": "$\\ce{[Fe(CN)6]^4-}$",
              "feedback": "Inner orbital, d²sp³."
            },
            {
              "text": "$\\ce{[Fe(CN)6]^3-}$",
              "feedback": "Inner orbital, d²sp³."
            },
            {
              "text": "$\\ce{[FeF6]^3-}$",
              "correct": true,
              "feedback": "Five unpaired: no 3d orbitals freed, so sp³d²."
            },
            {
              "text": "None of them",
              "feedback": "The fluoride complex is outer orbital."
            }
          ]
        }
      ]
    },
    {
      "id": "complex-magnetism.p-full-magnetic",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Write the spin-only formula. Calculate the magnetic moments of $\\ce{[FeF6]^3-}$ (5 unpaired), $\\ce{[Fe(CN)6]^3-}$ (1 unpaired) and $\\ce{[Ni(CN)4]^2-}$. A four-coordinate Ni²⁺ complex has a moment of 2.83 BM: predict its shape.",
      "modelAnswer": "The spin-only formula is μ = √(n(n+2)) BM, where n is the number of unpaired electrons.\nFor [FeF₆]³⁻, μ = √35 ≈ 5.92 BM, and for [Fe(CN)₆]³⁻, μ = √3 ≈ 1.73 BM.\n[Ni(CN)₄]²⁻ is square planar with all electrons paired (dsp²), so μ = 0 and it is diamagnetic.\nA moment of 2.83 BM means two unpaired electrons, so Ni²⁺ (3d⁸) has not paired its electrons.\nNo 3d orbital is free for dsp², so it uses sp³ hybridisation and is tetrahedral."
    },
    {
      "id": "complex-magnetism.p-ar-fe-weak",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** $\\ce{[Fe(CN)6]^3-}$ is weakly paramagnetic.\n**Reason (R):** Fe³⁺ in $\\ce{[Fe(CN)6]^3-}$ has five unpaired electrons.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: strong-field CN⁻ leaves only one unpaired electron."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false: it has one unpaired electron (t₂g⁵)."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "complex-magnetism.p-fe-cft",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "$\\ce{[Fe(CN)6]^3-}$ has a magnetic moment of about 1.73 BM and $\\ce{[FeF6]^3-}$ about 5.92 BM. Explain using crystal field theory.",
      "modelAnswer": "Both contain Fe³⁺, which is 3d⁵.\nCN⁻ is a strong-field ligand (Δo > P), so all five electrons go into t₂g (t₂g⁵), leaving one unpaired electron: √3 ≈ 1.73 BM.\nF⁻ is a weak-field ligand (Δo < P), so the configuration is t₂g³ e_g² with five unpaired electrons: √35 ≈ 5.92 BM."
    },
  ],
  // practice-bank:end
};
