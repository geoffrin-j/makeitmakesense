import type { Topic } from "../../schema";
import { ar } from "../shared";

export const pointPotential: Topic = {
  id: "point-potential",
  title: "Potential due to a point charge",
  summary: "Near a positive charge the potential is high; near a negative one it dips below zero. It falls off as 1/r, more gently than the field.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["You move away from a point charge Q, doubling your distance."],
      question: {
        kind: "mcq",
        id: "point-potential.double",
        question: "How does the potential change, compared with the field?",
        options: [
          {
            text: "The potential halves; the field drops to a quarter",
            correct: true,
            feedback: "Yes. V ∝ 1/r but E ∝ 1/r²: potential falls off more gently.",
          },
          { text: "Both drop to a quarter", feedback: "Potential falls as 1/r." },
          { text: "Both halve", feedback: "The field falls as 1/r²." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Potential at distance r from a point charge",
      steps: [
        "Bring a unit positive charge from infinity to point P at distance r from Q, along the radial line. At distance r′ the field is $E = \\frac{Q}{4\\pi\\varepsilon_0 r'^2}$, outwards.",
        "The external force must balance the field's push, so over a small step $\\Delta r'$ (moving inwards) the work done is $\\Delta W = -E\\,\\Delta r' = -\\frac{Q}{4\\pi\\varepsilon_0 r'^2}\\Delta r'$.",
        "Total work: $W = -\\int_{\\infty}^{r}\\frac{Q}{4\\pi\\varepsilon_0 r'^2}dr' = \\frac{Q}{4\\pi\\varepsilon_0}\\left[\\frac{1}{r'}\\right]_{\\infty}^{r} = \\frac{Q}{4\\pi\\varepsilon_0 r}$.",
        "This work per unit charge is the potential at P.",
      ],
      result: "V(r) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "point-potential.negative",
        question: "What is the sign of the potential near a negative charge?",
        options: [
          { text: "Negative", correct: true, feedback: "Yes. V = kQ/r with Q < 0. A unit positive charge is pulled in, so the external agent does negative work." },
          { text: "Positive", feedback: "With Q negative, kQ/r is negative." },
          { text: "Zero", feedback: "It's zero only at infinity." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "V(r) holds for any sign of Q and is the same in every direction: surfaces of constant potential round a point charge are **concentric spheres**.",
        "A graph of V against r is a 1/r curve (positive Q) or its mirror image below the axis (negative Q). E against r falls faster, as 1/r².",
      ],
    },
    {
      type: "trap",
      messages: ["At 5 m from a point charge, V = 450 V and E = 90 N C⁻¹."],
      question: {
        kind: "mcq",
        id: "point-potential.find-q",
        question: "What are the charge and its distance? (Check: is this consistent?)",
        options: [
          { text: "Q = 0.25 μC, and yes it's consistent: E = V/r for a point charge", correct: true, feedback: "Yes. V/E = r = 5 m, and Q = Vr/k = 450 × 5/9 × 10⁹ = 2.5 × 10⁻⁷ C." },
          { text: "Q = 2.5 μC", feedback: "Q = Vr/k = 2250/9 × 10⁹ = 2.5 × 10⁻⁷ C." },
          { text: "It's inconsistent: E should equal V", feedback: "For a point charge, E = V/r: 450/5 = 90 ✓." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the potential 9.0 cm from a charge of 4 × 10⁻⁷ C. How much work is needed to bring a 2 × 10⁻⁹ C charge from infinity to this point?",
      steps: [
        "$V = \\frac{9 \\times 10^9 \\times 4 \\times 10^{-7}}{0.09}$ $= 4 \\times 10^4$ V.",
        "$W = qV = 2 \\times 10^{-9} \\times 4 \\times 10^4$ $= 8 \\times 10^{-5}$ J.",
      ],
      answer: "V = 4 × 10⁴ V; W = 8 × 10⁻⁵ J.",
    },
    {
      type: "explain-it",
      id: "point-potential.explain",
      prompt: "Derive the potential at a distance r from a point charge Q.",
      modelAnswer:
        "The potential at P is the work done in bringing a unit positive charge from infinity to P. At distance r′, the field of Q is Q/(4πε₀r′²) outwards, so the external force does work −E dr′ on the unit charge as it moves inwards by dr′. Integrating from infinity to r gives W = −∫(Q/4πε₀r′²)dr′ = Q/(4πε₀r). So V = Q/(4πε₀r), positive for positive Q and negative for negative Q.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "point-potential.exam-shape",
          question: "What is the shape of the equipotential surfaces around an isolated point charge?",
          modelAnswer: "Concentric spheres centred on the charge.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "point-potential.exam-ar-falloff",
          question:
            "**Assertion (A):** The potential of a point charge falls off more slowly with distance than its field.\n**Reason (R):** V ∝ 1/r while E ∝ 1/r².",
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
          id: "point-potential.exam-two",
          question: "The potential at a point 10 cm from a charge is 900 V. Find the charge and the potential 30 cm from it.",
          modelAnswer: "Q = Vr/k = 900 × 0.1/(9 × 10⁹) = 1 × 10⁻⁸ C.\nAt 30 cm, V = kQ/r = 9 × 10⁹ × 10⁻⁸/0.3 = 300 V.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "point-potential.exam-work",
          question: "A charge of 1 μC is moved from 20 cm to 10 cm from a fixed +2 μC charge. The work done by the external agent is:",
          options: [
            { text: "0.09 J", correct: true, feedback: "Yes. q(V₁₀ − V₂₀) = 10⁻⁶ × 9 × 10⁹ × 2 × 10⁻⁶ (10 − 5) = 0.09 J." },
            { text: "−0.09 J", feedback: "Moving a positive charge closer to a positive charge needs positive work." },
            { text: "0.18 J", feedback: "1/0.1 − 1/0.2 = 5 m⁻¹." },
            { text: "zero", feedback: "The potential changes." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [{ tex: "V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r}", note: "Point charge; V = 0 at infinity.", units: "V" }],
      points: [
        "Positive near +Q, negative near −Q.",
        "Equipotentials: concentric spheres.",
        "For a point charge, E = V/r.",
      ],
      mistakes: ["Don't use r² in the potential."],
      examTips: ["In the derivation, integrate from ∞ to r and get the sign right."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "point-potential.p-falls",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The potential due to a point charge at a distance r from it varies as",
      "options": [
        {
          "text": "1/r²",
          "feedback": "That's the field."
        },
        {
          "text": "1/r",
          "correct": true,
          "feedback": "V = kq/r."
        },
        {
          "text": "r",
          "feedback": "It falls with distance."
        },
        {
          "text": "1/r³",
          "feedback": "That's a dipole's field at large distance."
        }
      ]
    },
    {
      "id": "point-potential.p-point-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Find the potential at 30 cm from a point charge of 2 nC. How much work is needed to bring a charge of 3 μC from infinity to that point? (k = 9 × 10⁹ N m² C⁻²)",
      "modelAnswer": "The potential is V = kq/r = 9 × 10⁹ × 2 × 10⁻⁹/0.3 = 60 V.\nThe work needed is W = qV = 3 × 10⁻⁶ × 60 = 1.8 × 10⁻⁴ J."
    },
    {
      "id": "point-potential.p-derive-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Derive an expression for the potential at a distance r from a point charge q. Sketch how V and E vary with r, and explain the difference.",
      "modelAnswer": "The field of the charge at distance r′ is kq/r′², directed radially outwards.\nThe work done against it in bringing a unit positive charge from infinity to r is W = −∫kq/r′² dr′ from ∞ to r = kq/r.\nSo the potential is V = q/(4πε₀r).\nBoth graphs are curves that fall towards zero as r increases, never touching the axis.\nV falls as 1/r while E falls as 1/r², so the field drops off more quickly than the potential."
    },
  ],
  // practice-bank:end
};
