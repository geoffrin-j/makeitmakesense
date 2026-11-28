import type { Topic } from "../../schema";
import { ar } from "../shared";

export const reactionOrder: Topic = {
  id: "reaction-order",
  title: "Order of a reaction",
  summary: "Add up the powers in the rate law and you get the order: a single number that says how strongly the rate depends on concentration, and fixes the units of k.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Rate = k[A]¹[B]². A student is asked for the \"order\" of the reaction."],
      question: {
        kind: "mcq",
        id: "reaction-order.sum",
        question: "What is the overall order?",
        options: [
          { text: "3", correct: true, feedback: "Yes. Add the powers: 1 + 2. It's first order in A and second order in B." },
          { text: "2", feedback: "That's the order with respect to B only. Add A's power too." },
          { text: "1 × 2 = 2", feedback: "The order is the sum of the powers, not their product." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Order of a reaction",
      statement:
        "For Rate $= k[\\ce{A}]^x[\\ce{B}]^y$, $x$ is the **order with respect to A** and $y$ the **order with respect to B**. The **overall order** is $x + y$: the sum of the powers of the concentration terms in the rate law. It is found experimentally and can be 0, 1, 2, 3, or even a fraction.",
    },
    {
      type: "chat",
      messages: [
        "A **zero-order** reaction has a rate that doesn't depend on concentration at all. **First order**: rate ∝ [A]. **Second order**: rate ∝ [A]² or [A][B].",
        "Orders can be fractions too: $\\ce{CH3CHO -> CH4 + CO}$ has Rate $= k[\\ce{CH3CHO}]^{3/2}$, order 1.5.",
      ],
    },
    {
      type: "predict",
      messages: ["Rate has units mol L⁻¹ s⁻¹. For a first-order reaction, Rate = k[A]."],
      question: {
        kind: "mcq",
        id: "reaction-order.units-first",
        question: "What are the units of k?",
        options: [
          { text: "s⁻¹", correct: true, feedback: "Yes. (mol L⁻¹ s⁻¹) ÷ (mol L⁻¹) = s⁻¹." },
          { text: "mol L⁻¹ s⁻¹", feedback: "That's for zero order, where Rate = k." },
          { text: "L mol⁻¹ s⁻¹", feedback: "That's for second order." },
        ],
      },
    },
    {
      type: "derivation",
      title: "Units of the rate constant for order n",
      steps: [
        "Rate $= k[\\ce{A}]^n$, so $k = \\dfrac{\\text{Rate}}{[\\ce{A}]^n}$.",
        "Units: $\\dfrac{\\text{mol L}^{-1}\\text{ s}^{-1}}{(\\text{mol L}^{-1})^n}$.",
        "This simplifies to $(\\text{mol L}^{-1})^{1-n}\\text{ s}^{-1}$.",
        "n = 0: mol L⁻¹ s⁻¹. n = 1: s⁻¹. n = 2: L mol⁻¹ s⁻¹.",
      ],
      result: "\\text{units of } k = (\\text{mol L}^{-1})^{1-n}\\,\\text{s}^{-1}",
    },
    {
      type: "trap",
      messages: ["A rate constant is reported as 2.3 × 10⁻⁵ L mol⁻¹ s⁻¹."],
      question: {
        kind: "mcq",
        id: "reaction-order.from-units",
        question: "The reaction is",
        options: [
          { text: "second order", correct: true, feedback: "Yes. (mol L⁻¹)^(1−n) = L mol⁻¹ means 1 − n = −1, so n = 2." },
          { text: "first order", feedback: "First order k has units s⁻¹ only." },
          { text: "zero order", feedback: "Zero order k has units mol L⁻¹ s⁻¹." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the order of each reaction from its rate constant: (a) k = 3.0 × 10⁻⁴ s⁻¹; (b) k = 5.0 × 10⁻⁵ mol L⁻¹ s⁻¹; (c) k = 2.0 L² mol⁻² s⁻¹.",
      steps: [
        "(a) Units s⁻¹ = (mol L⁻¹)⁰ s⁻¹: 1 − n = 0, so first order.",
        "(b) Units mol L⁻¹ s⁻¹: 1 − n = 1, so zero order.",
        "(c) Units L² mol⁻² s⁻¹ = (mol L⁻¹)⁻² s⁻¹: 1 − n = −2, so third order.",
      ],
      answer: "(a) first, (b) zero, (c) third order.",
    },
    {
      type: "explain-it",
      id: "reaction-order.explain",
      prompt: "Define the order of a reaction. How are the units of the rate constant related to the order? Give the units for zero-, first- and second-order reactions.",
      modelAnswer:
        "The order of a reaction is the sum of the powers to which the concentrations of the reactants are raised in the experimentally determined rate law; for rate = k[A]ˣ[B]ʸ the order is x + y. It can be zero, a whole number or a fraction. Since k = rate/[A]ⁿ, its units are (mol L⁻¹)^(1−n) s⁻¹. For a zero-order reaction they are mol L⁻¹ s⁻¹, for first order s⁻¹, and for second order L mol⁻¹ s⁻¹.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "reaction-order.exam-units",
          question: "Write the units of the rate constant of a zero-order reaction.",
          modelAnswer: "mol L⁻¹ s⁻¹.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "reaction-order.exam-ar",
          question:
            "**Assertion (A):** The order of a reaction can be a fraction.\n**Reason (R):** Order is found from the experimental rate law, not from the balanced equation.",
          options: ar(0, [
            "Correct. Experimental powers like ½ or 3/2 do occur.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "reaction-order.exam-x",
          question: "For Rate = k[A]^½[B]^{3/2}, give the order with respect to each reactant and the overall order. What are the units of k?",
          modelAnswer: "Order ½ in A and 3/2 in B, so 2 overall.\nFor a second-order reaction k has units L mol⁻¹ s⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "reaction-order.exam-zero",
          question: "For a zero-order reaction, doubling the reactant concentration makes the rate",
          options: [
            { text: "stay the same", correct: true, feedback: "Yes. Rate = k[A]⁰ = k." },
            { text: "double", feedback: "That's first order." },
            { text: "quadruple", feedback: "That's second order." },
            { text: "halve", feedback: "The rate doesn't depend on concentration at all." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Order of a reaction", meaning: "The sum of the powers of the concentration terms in the experimental rate law." }],
      formulas: [{ tex: "\\text{units of } k = (\\text{mol L}^{-1})^{1-n}\\,\\text{s}^{-1}", note: "n = overall order." }],
      points: [
        "Zero order: mol L⁻¹ s⁻¹. First: s⁻¹. Second: L mol⁻¹ s⁻¹. Third: L² mol⁻² s⁻¹.",
        "Order can be 0, a whole number or a fraction (CH₃CHO → CH₄ + CO: 3/2).",
        "Order with respect to one reactant = its own power.",
      ],
      mistakes: ["Order is the sum of the powers, not the product.", "Order comes from experiment, not from coefficients."],
      examTips: ["Read the order straight off the units of k."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "reaction-order.p-units-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The units of the rate constant of a first-order reaction are",
      "options": [
        {
          "text": "L mol⁻¹ s⁻¹",
          "feedback": "That's second order."
        },
        {
          "text": "mol L⁻¹",
          "feedback": "A rate constant always has a time unit."
        },
        {
          "text": "s⁻¹",
          "correct": true,
          "feedback": "Rate/[R] = (mol L⁻¹ s⁻¹)/(mol L⁻¹)."
        },
        {
          "text": "mol L⁻¹ s⁻¹",
          "feedback": "That's zero order."
        }
      ]
    },
    {
      "id": "reaction-order.p-order-def",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define the order of a reaction. Give an example of a reaction with fractional order.",
      "modelAnswer": "The order of a reaction is the sum of the powers of the concentration terms in its experimentally determined rate law.\nFor example, CH₃CHO → CH₄ + CO has rate = k[CH₃CHO]^{3/2}, so its order is 3/2."
    },
    {
      "id": "reaction-order.p-units-second",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A reaction has k = 3.0 × 10⁻⁴ L mol⁻¹ s⁻¹. It is",
      "options": [
        {
          "text": "first order",
          "feedback": "First order: s⁻¹."
        },
        {
          "text": "zero order",
          "feedback": "Zero order: mol L⁻¹ s⁻¹."
        },
        {
          "text": "third order",
          "feedback": "Third order: L² mol⁻² s⁻¹."
        },
        {
          "text": "second order",
          "correct": true,
          "feedback": "L mol⁻¹ s⁻¹ means n = 2."
        }
      ]
    },
    {
      "id": "reaction-order.p-units-derive",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Derive the units of the rate constant of a second-order reaction.",
      "modelAnswer": "For rate = k[A]², k = rate/[A]² = (mol L⁻¹ s⁻¹) ÷ (mol L⁻¹)².\nSo k has units L mol⁻¹ s⁻¹."
    },
    {
      "id": "reaction-order.p-three-halves",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "For rate = k[A]ⁿ, raising [A] from 0.10 to 0.40 mol L⁻¹ raises the rate 8 times. The order n is",
      "options": [
        {
          "text": "2",
          "feedback": "4² = 16, not 8."
        },
        {
          "text": "3",
          "feedback": "4³ = 64."
        },
        {
          "text": "8",
          "feedback": "8 is the rate factor; solve 4ⁿ = 8."
        },
        {
          "text": "1.5",
          "correct": true,
          "feedback": "4ⁿ = 8, so n = log 8/log 4 = 1.5."
        }
      ]
    },
  ],
  // practice-bank:end
};
