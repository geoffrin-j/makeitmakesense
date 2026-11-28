import type { Topic } from "../../schema";
import { ar } from "../shared";

export const ohmsLaw: Topic = {
  id: "ohms-law",
  title: "Ohm's law and resistivity",
  summary: "Double the voltage, double the current. The constant of proportionality, resistance, depends on the wire's length, thickness and material.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["An electrician has two copper wires of the same thickness: one 1 m long, one 2 m long."],
      question: {
        kind: "mcq",
        id: "ohms-law.length",
        question: "How do their resistances compare?",
        options: [
          { text: "The 2 m wire has twice the resistance", correct: true, feedback: "Yes. It's like two 1 m wires in series: R ∝ l." },
          { text: "The same: it's the same material", feedback: "Material sets resistivity, but resistance also depends on length." },
          { text: "The 2 m wire has half the resistance", feedback: "Longer wires resist more." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Ohm's law",
      statement:
        "For a metallic conductor at constant temperature, the current through it is proportional to the potential difference across it. The constant R is its **resistance**, measured in ohms (1 Ω = 1 V A⁻¹).",
      formula: "V = IR",
    },
    {
      type: "chat",
      messages: [
        "Think of a wire of length l and area A. Put two such wires side by side: the same V drives twice the current through the doubled area, so R halves. Put them end to end: you need twice the V for the same current, so R doubles.",
        "So R ∝ l/A. The constant depends only on the material: its **resistivity** ρ.",
      ],
    },
    {
      type: "name-it",
      term: "Resistivity",
      statement:
        "The resistance of a uniform conductor of length l and area of cross-section A is ρl/A, where ρ is the resistivity of the material (unit Ω m). The reciprocal, σ = 1/ρ, is the conductivity.",
      formula: "R = \\frac{\\rho l}{A}",
    },
    {
      type: "derivation",
      title: "Ohm's law in terms of current density",
      steps: [
        "Current density is current per unit area normal to the flow: $j = \\frac{I}{A}$ (unit A m⁻²).",
        "For a wire of length l with a uniform field E, $V = El$.",
        "Ohm's law: $V = IR = I\\frac{\\rho l}{A}$, so $El = j\\rho l$.",
        "So $E = \\rho j$, or in vector form $\\vec j = \\sigma\\vec E$.",
      ],
      result: "\\vec j = \\sigma\\vec E,\\quad E = \\rho j",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "ohms-law.stretch",
        question: "A wire is stretched to twice its length. Its volume stays the same. Its resistance becomes:",
        options: [
          { text: "4 times as much", correct: true, feedback: "Yes. Length doubles and area halves: R = ρl/A goes up by 2 × 2." },
          { text: "2 times as much", feedback: "Don't forget that the area halves too." },
          { text: "The same", feedback: "Both l and A change." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A thick copper rod and a thin copper wire are at the same temperature."],
      question: {
        kind: "mcq",
        id: "ohms-law.rho",
        question: "Which has the larger resistivity?",
        options: [
          { text: "Neither: resistivity is a property of the material, not its shape", correct: true, feedback: "Yes. Their resistances differ, but ρ is the same." },
          { text: "The thin wire", feedback: "Its resistance is larger, but resistivity doesn't depend on size." },
          { text: "The thick rod", feedback: "ρ depends only on material and temperature." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A copper wire 10 m long has a cross-section of 1.0 mm². Find its resistance (ρ = 1.7 × 10⁻⁸ Ω m), the current through it when 0.34 V is applied, and the current density.",
      steps: [
        "$A = 1.0 \\times 10^{-6}$ m².",
        "$R = \\frac{\\rho l}{A} = \\frac{1.7 \\times 10^{-8} \\times 10}{1.0 \\times 10^{-6}}$ $= 0.17$ Ω.",
        "$I = \\frac{V}{R} = \\frac{0.34}{0.17}$ $= 2$ A.",
        "$j = \\frac{I}{A} = \\frac{2}{10^{-6}}$ $= 2 \\times 10^6$ A m⁻².",
      ],
      answer: "0.17 Ω; 2 A; 2 × 10⁶ A m⁻².",
    },
    {
      type: "explain-it",
      id: "ohms-law.explain",
      prompt: "Distinguish between resistance and resistivity. On what does each depend?",
      modelAnswer:
        "Resistance R = V/I is a property of a particular conductor: it depends on the material, its temperature, and its dimensions, being proportional to length and inversely proportional to the area of cross-section (R = ρl/A). Resistivity ρ is a property of the material itself: it is the resistance of a sample of unit length and unit area, and it depends only on the material and its temperature, not on the shape or size. Resistance is measured in ohms and resistivity in ohm metres.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "ohms-law.exam-unit",
          question: "State the SI unit of resistivity.",
          modelAnswer: "Ohm metre (Ω m).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "ohms-law.exam-ar-thick",
          question:
            "**Assertion (A):** A thick wire of a metal has a lower resistance than a thin wire of the same metal and length.\n**Reason (R):** Resistance is inversely proportional to the area of cross-section.",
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
          id: "ohms-law.exam-ratio",
          question: "Two wires of the same material have lengths in the ratio 1 : 2 and diameters in the ratio 2 : 1. Find the ratio of their resistances.",
          modelAnswer: "Areas are in the ratio 4 : 1, since A ∝ d².\nR ∝ l/A, so R₁ : R₂ = (1/4) : (2/1) = 1 : 8.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "ohms-law.exam-third",
          question: "A wire of resistance 9 Ω is stretched to three times its length (volume constant). Its new resistance is:",
          options: [
            { text: "81 Ω", correct: true, feedback: "Yes. R ∝ l² at constant volume: 9 × 9." },
            { text: "27 Ω", feedback: "The area also falls to one third." },
            { text: "9 Ω", feedback: "Stretching changes both l and A." },
            { text: "3 Ω", feedback: "It increases." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Resistance", meaning: "R = V/I; unit ohm (V A⁻¹)." },
        { term: "Resistivity", meaning: "ρ = RA/l; property of material and temperature; unit Ω m." },
        { term: "Current density", meaning: "j = I/A; unit A m⁻²." },
      ],
      formulas: [
        { tex: "V = IR", note: "Ohm's law." },
        { tex: "R = \\frac{\\rho l}{A}", note: "Uniform conductor." },
        { tex: "\\vec j = \\sigma\\vec E", note: "Ohm's law, local form; σ = 1/ρ." },
      ],
      points: ["R ∝ l, R ∝ 1/A.", "Stretching n times (constant volume): R × n²."],
      mistakes: ["Don't confuse resistance (object) with resistivity (material)."],
      examTips: ["Convert mm² to m² (× 10⁻⁶)."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "ohms-law.p-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The SI unit of resistivity is",
      "options": [
        {
          "text": "Ω m⁻¹",
          "feedback": "Area over length gives m, not m⁻¹."
        },
        {
          "text": "Ω",
          "feedback": "That's resistance."
        },
        {
          "text": "Ω m",
          "correct": true,
          "feedback": "ρ = RA/l: Ω × m²/m."
        },
        {
          "text": "S m⁻¹",
          "feedback": "That's conductivity."
        }
      ]
    },
    {
      "id": "ohms-law.p-nichrome-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A nichrome wire (ρ = 1.1 × 10⁻⁶ Ω m) is 2 m long with a cross-section of 0.5 mm². Find its resistance and the current through it when 2.2 V is applied.",
      "modelAnswer": "R = ρl/A = 1.1 × 10⁻⁶ × 2/(0.5 × 10⁻⁶) = 4.4 Ω.\nThe current is I = V/R = 2.2/4.4 = 0.5 A."
    },
    {
      "id": "ohms-law.p-stretch",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A wire of resistance R is stretched to twice its length, keeping its volume constant. Its new resistance is",
      "options": [
        {
          "text": "2R",
          "feedback": "The area halves too."
        },
        {
          "text": "R/2",
          "feedback": "Stretching raises resistance."
        },
        {
          "text": "R",
          "feedback": "Both l and A change."
        },
        {
          "text": "4R",
          "correct": true,
          "feedback": "l doubles and A halves."
        }
      ]
    },
    {
      "id": "ohms-law.p-ar-stretch",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The resistivity of a wire does not change when the wire is stretched.\n**Reason (R):** The resistance of a wire does not change when the wire is stretched.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: stretching increases the resistance."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. ρ depends only on the material and temperature; R rises."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "ohms-law.p-local-m",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Distinguish between resistance and resistivity. Starting from V = IR and R = ρl/A, show that j = σE. A wire is stretched to three times its length: how do its resistivity and resistance change?",
      "modelAnswer": "Resistance R = V/I belongs to a particular conductor and depends on its material, temperature and dimensions.\nResistivity ρ is a property of the material alone (and its temperature), equal to the resistance of a sample of unit length and unit area.\nFor a wire of length l with a uniform field, V = El and I = jA, so El = jA × ρl/A, giving E = ρj, or j = σE with σ = 1/ρ.\nStretching the wire doesn't change its material, so its resistivity stays the same.\nAt constant volume, l becomes 3l and A becomes A/3, so R = ρl/A becomes 9 times as large."
    },
  ],
  // practice-bank:end
};
