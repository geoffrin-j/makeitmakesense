import type { Topic } from "../../schema";
import { ar } from "../shared";

export const bondPolarity: Topic = {
  id: "bond-polarity",
  title: "Polar bonds and dipole moment",
  summary: "A charged comb can bend a thin stream of water, but not a stream of petrol. Why?",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Comb your dry hair, then hold the comb near a thin stream of water from a tap. The stream bends towards the comb.",
        "Try the same with a thin stream of petrol, and almost nothing happens.",
      ],
      question: {
        kind: "mcq",
        id: "bond-polarity.stream",
        question: "What's special about water molecules?",
        options: [
          { text: "Water contains free ions", feedback: "Pure water has very few ions. The effect comes from the molecules themselves." },
          {
            text: "Each molecule has a slightly positive end and a slightly negative end",
            correct: true,
            feedback: "Yes. Water molecules are **polar**, so they're pulled by a charged object.",
          },
          { text: "Water is heavier than petrol", feedback: "Weight doesn't make a stream bend sideways. Electric charge separation does." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "When two **different** atoms share electrons, the more electronegative one pulls the shared pair closer. In H–F, fluorine gets a partial negative charge (δ−) and hydrogen a partial positive charge (δ+).",
        "That's a **polar covalent bond**. In $\\ce{H2}$ or $\\ce{Cl2}$, both atoms pull equally, so the bond is non-polar.",
      ],
    },
    {
      type: "name-it",
      term: "Dipole moment",
      statement:
        "The dipole moment of a polar bond is the magnitude of the charge multiplied by the distance between the centres of positive and negative charge. It is a vector, usually shown as an arrow pointing towards the negative end. Unit: debye (D); 1 D = 3.33564 × 10⁻³⁰ C m.",
      formula: "\\mu = Q \\times r",
    },
    {
      type: "predict",
      messages: [
        "$\\ce{CO2}$ has two very polar C=O bonds. But the molecule is linear: $\\ce{O=C=O}$.",
      ],
      question: {
        kind: "mcq",
        id: "bond-polarity.co2",
        question: "What is the dipole moment of $\\ce{CO2}$?",
        options: [
          { text: "Large, because the bonds are polar", feedback: "The bond dipoles are equal and point in opposite directions, so they cancel." },
          { text: "Zero", correct: true, feedback: "Yes. A molecule's dipole moment is the **vector sum** of its bond dipoles." },
        ],
      },
      after: [
        "Water is bent (104.5°), so its two O–H dipoles don't cancel: $\\ce{H2O}$ has μ = 1.85 D. Shape decides polarity.",
        "$\\ce{BeF2}$ (linear), $\\ce{BF3}$ (trigonal planar) and $\\ce{CH4}$ (tetrahedral) all have zero dipole moment for the same reason.",
      ],
    },
    {
      type: "trap",
      messages: [
        "$\\ce{NH3}$ and $\\ce{NF3}$ are both pyramidal, with a lone pair on nitrogen. Fluorine is far more electronegative than hydrogen.",
      ],
      question: {
        kind: "mcq",
        id: "bond-polarity.nh3-nf3",
        question: "Which has the larger dipole moment?",
        options: [
          {
            text: "$\\ce{NF3}$, because N–F bonds are more polar",
            feedback:
              "The bonds are polar, but in $\\ce{NF3}$ their resultant points away from N, opposite to the lone pair's dipole. They partly cancel.",
          },
          {
            text: "$\\ce{NH3}$",
            correct: true,
            feedback: "Yes. In $\\ce{NH3}$, the lone-pair dipole points the same way as the N–H bond dipoles, so they add up.",
          },
        ],
      },
      after: ["$\\ce{NH3}$: 4.90 × 10⁻³⁰ C m (1.47 D). $\\ce{NF3}$: 0.80 × 10⁻³⁰ C m (0.24 D)."],
    },
    {
      type: "chat",
      messages: [
        "Ionic bonds aren't perfectly ionic either. A small, highly charged cation distorts (**polarises**) the anion's electron cloud, giving the bond some covalent character. These are **Fajans' rules**:",
        "Covalent character increases with a **smaller cation**, a **larger anion**, and a **higher charge on the cation**. Cations with $(n-1)d^n ns^0$ configurations (transition metals) polarise more than noble-gas-like cations of the same size and charge.",
      ],
    },
    {
      type: "worked",
      problem: "HCl has a dipole moment of 1.03 D and a bond length of 127 pm. What fraction of an electron's charge sits on each end? (1 D = 3.336 × 10⁻³⁰ C m, $e$ = 1.602 × 10⁻¹⁹ C)",
      steps: [
        "From μ = Q × r: Q = μ ÷ r.",
        "μ = 1.03 × 3.336 × 10⁻³⁰ = 3.44 × 10⁻³⁰ C m; r = 127 × 10⁻¹² m.",
        "Q = 3.44 × 10⁻³⁰ ÷ 1.27 × 10⁻¹⁰ = 2.71 × 10⁻²⁰ C.",
        "As a fraction of $e$: 2.71 × 10⁻²⁰ ÷ 1.602 × 10⁻¹⁹ = 0.17.",
      ],
      answer: "About 0.17 of an electron's charge: H is δ+ (+0.17) and Cl is δ− (−0.17). Polar, but far from fully ionic.",
    },
    {
      type: "explain-it",
      id: "bond-polarity.explain-shape",
      prompt: "Both CO₂ and H₂O contain polar bonds. Explain why only H₂O has a dipole moment.",
      modelAnswer:
        "A molecule's dipole moment is the vector sum of its bond dipoles. CO₂ is linear, so its two equal C=O bond dipoles point in opposite directions and cancel, giving zero. H₂O is bent (104.5°), so its two O–H bond dipoles don't cancel; they add to a resultant of 1.85 D.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "bond-polarity.exam-unit",
          question: "What is the unit of dipole moment? Give its value in C m.",
          modelAnswer: "Debye (D). 1 D = 3.33564 × 10⁻³⁰ C m.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "bond-polarity.exam-ar-bef2",
          question:
            "**Assertion (A):** $\\ce{BeF2}$ has zero dipole moment, although its Be–F bonds are polar.\n**Reason (R):** $\\ce{BeF2}$ is linear, so its two equal bond dipoles cancel.",
          options: ar(0, [
            "Correct. Linear shape makes the bond dipoles cancel.",
            "R is the explanation of A.",
            "R is true: $\\ce{BeF2}$ is linear.",
            "A is true: μ = 0.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "bond-polarity.exam-fajans",
          question: "Using Fajans' rules, say which is more covalent in each pair: (a) NaCl or LiCl, (b) LiF or LiI.",
          modelAnswer:
            "(a) LiCl: $\\ce{Li+}$ is smaller than $\\ce{Na+}$, so it polarises the anion more.\n(b) LiI: $\\ce{I-}$ is larger than $\\ce{F-}$, so its electron cloud is more easily polarised.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "bond-polarity.exam-zero",
          question: "Which molecule has zero dipole moment?",
          options: [
            { text: "$\\ce{H2O}$", feedback: "Bent shape: dipoles don't cancel (1.85 D)." },
            { text: "$\\ce{NH3}$", feedback: "Pyramidal with a lone pair: 1.47 D." },
            { text: "$\\ce{BF3}$", correct: true, feedback: "Yes. Trigonal planar: three equal bond dipoles cancel." },
            { text: "$\\ce{CHCl3}$", feedback: "The C–H and C–Cl dipoles differ, so they don't cancel." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Polar covalent bond", meaning: "A covalent bond between atoms of different electronegativity, with partial charges δ+ and δ−." },
        { term: "Dipole moment (μ)", meaning: "Charge × distance between the centres of positive and negative charge. A vector quantity." },
        { term: "Fajans' rules", meaning: "Rules for the covalent character of an ionic bond: small cation, large anion and high cationic charge increase it." },
      ],
      formulas: [
        { tex: "\\mu = Q \\times r", note: "Unit: debye (D).", units: "C m (or debye, D)" },
        { tex: "1\\ \\text{D} = 3.33564 \\times 10^{-30}\\ \\text{C m}", note: "Conversion." },
      ],
      points: [
        "Molecular dipole = vector sum of bond dipoles (shape matters).",
        "Zero μ: $\\ce{CO2}$, $\\ce{BeF2}$ (linear), $\\ce{BF3}$ (trigonal planar), $\\ce{CH4}$, $\\ce{CCl4}$ (tetrahedral).",
        "$\\ce{H2O}$ 1.85 D; $\\ce{H2S}$ 0.95 D; $\\ce{NH3}$ 1.47 D > $\\ce{NF3}$ 0.24 D (lone pair adds in $\\ce{NH3}$, opposes in $\\ce{NF3}$).",
        "Covalent character rises: smaller cation, larger anion, higher cation charge, d-block cation.",
      ],
      mistakes: [
        "Don't assume a molecule with polar bonds is polar (CO₂, BF₃ are non-polar).",
        "Don't forget the lone-pair dipole in NH₃.",
      ],
      examTips: [
        "$\\ce{NH3}$ vs $\\ce{NF3}$ is asked almost every year: explain with the lone-pair dipole direction.",
        "Chemists draw the dipole arrow from + to − (crossed tail at the positive end).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "bond-polarity.p-dipole-def",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define dipole moment and give its unit. Is it a scalar or a vector?",
      "modelAnswer": "Dipole moment is the product of the magnitude of the separated charge and the distance between the centres of positive and negative charge, $\\mu = q \\times d$.\nIt is measured in debye (1 D = $3.336 \\times 10^{-30}$ C m), and it is a vector, drawn from positive to negative."
    },
    {
      "id": "bond-polarity.p-zero-dipole",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which of these molecules has zero dipole moment?",
      "options": [
        {
          "text": "$\\ce{CHCl3}$",
          "feedback": "The C–H bond breaks the symmetry."
        },
        {
          "text": "$\\ce{NH3}$",
          "feedback": "Pyramidal: the dipoles don't cancel."
        },
        {
          "text": "$\\ce{H2O}$",
          "feedback": "Bent: the dipoles don't cancel."
        },
        {
          "text": "$\\ce{CCl4}$",
          "correct": true,
          "feedback": "The four bond dipoles cancel in the tetrahedral shape."
        }
      ]
    },
    {
      "id": "bond-polarity.p-so2-co2",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Both $\\ce{SO2}$ and $\\ce{CO2}$ contain polar bonds, but only $\\ce{SO2}$ has a dipole moment. Explain.",
      "modelAnswer": "$\\ce{CO2}$ is linear, so its two equal C=O bond dipoles point in opposite directions and cancel, giving zero dipole moment.\n$\\ce{SO2}$ is bent because sulphur has a lone pair, so its bond dipoles don't cancel and the molecule has a dipole moment."
    },
    {
      "id": "bond-polarity.p-case-dipoles",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A molecule's dipole moment is the vector sum of its bond dipoles. Symmetrical molecules can have polar bonds but zero dipole moment. Dipole moments are measured in debye (D); for example, HCl is 1.03 D.",
      "parts": [
        {
          "kind": "mcq",
          "id": "bond-polarity.p-case-dipoles-1",
          "question": "Which molecule is polar?",
          "options": [
            {
              "text": "$\\ce{CO2}$",
              "feedback": "Linear: dipoles cancel."
            },
            {
              "text": "$\\ce{CH2Cl2}$",
              "correct": true,
              "feedback": "Its bond dipoles don't cancel."
            },
            {
              "text": "$\\ce{BF3}$",
              "feedback": "Trigonal planar: dipoles cancel."
            },
            {
              "text": "$\\ce{CCl4}$",
              "feedback": "Symmetrical: dipoles cancel."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bond-polarity.p-case-dipoles-2",
          "question": "1 debye equals",
          "options": [
            {
              "text": "$6.022 \\times 10^{23}$",
              "feedback": "That's Avogadro's number."
            },
            {
              "text": "$3.336 \\times 10^{-30}$ C m",
              "correct": true,
              "feedback": "That's the conversion."
            },
            {
              "text": "$10^{-10}$ m",
              "feedback": "That's an ångström."
            },
            {
              "text": "$1.6 \\times 10^{-19}$ C",
              "feedback": "That's the electron charge."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bond-polarity.p-case-dipoles-3",
          "question": "Dipole moment is",
          "options": [
            {
              "text": "a scalar",
              "feedback": "Its direction matters."
            },
            {
              "text": "a vector",
              "correct": true,
              "feedback": "It has direction, from + to −."
            },
            {
              "text": "always zero for polar bonds",
              "feedback": "Only if they cancel."
            },
            {
              "text": "measured in joules",
              "feedback": "It's measured in debye."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bond-polarity.p-case-dipoles-4",
          "question": "Of HCl and HF, the one with the larger dipole moment is",
          "options": [
            {
              "text": "both equal",
              "feedback": "They differ."
            },
            {
              "text": "neither has a dipole",
              "feedback": "Both are polar."
            },
            {
              "text": "HCl",
              "feedback": "The electronegativity difference is larger in HF."
            },
            {
              "text": "HF",
              "correct": true,
              "feedback": "F is more electronegative than Cl."
            }
          ]
        }
      ]
    },
    {
      "id": "bond-polarity.p-dipole-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) Distinguish between bond dipole and molecular dipole moment. (b) Explain why $\\ce{CO2}$ has zero dipole moment but $\\ce{H2O}$ does not. (c) Why is $\\ce{CHCl3}$ polar while $\\ce{CCl4}$ is not? (d) Which isomer of 1,2-dichloroethene, cis or trans, is polar? (e) Give one use of dipole moments.",
      "modelAnswer": "(a) A bond dipole arises in a single polar bond; the dipole moment of a molecule is the vector sum of all its bond dipoles, so it depends on the shape.\n(b) $\\ce{CO2}$ is linear, so its two C=O dipoles cancel; $\\ce{H2O}$ is bent, so its O–H dipoles add to give a net dipole.\n(c) In $\\ce{CCl4}$ the four equal C–Cl dipoles cancel in the tetrahedron, but in $\\ce{CHCl3}$ one C–Cl is replaced by C–H, so they no longer cancel.\n(d) The cis isomer is polar, because both C–Cl dipoles point to the same side; in the trans isomer they point opposite ways and cancel.\n(e) Dipole moments help to find the shape of a molecule and to tell polar from non-polar molecules."
    },
  ],
  // practice-bank:end
};
