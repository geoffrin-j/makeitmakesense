import type { Topic } from "../../schema";
import { ar } from "../shared";

export const usingK: Topic = {
  id: "using-k",
  title: "Using K: extent, direction and calculations",
  summary: "Compare where a reaction is now with where it's heading, and predict which way it will go.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "$\\ce{H2 + I2 <=> 2HI}$ has $K_c = 57.0$ at 700 K. You mix the three gases so that, right now, $\\dfrac{[\\ce{HI}]^2}{[\\ce{H2}][\\ce{I2}]} = 12$.",
      ],
      question: {
        kind: "mcq",
        id: "using-k.direction",
        question: "Which way will the reaction go?",
        options: [
          { text: "Forward, making more HI", correct: true, feedback: "Yes. 12 is below 57, so the ratio must rise: more product." },
          { text: "Backward, using up HI", feedback: "That would lower the ratio further below 57. It needs to rise." },
          { text: "Nowhere: it's at equilibrium", feedback: "At equilibrium the ratio would equal 57. It's 12." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Reaction quotient, Q",
      statement:
        "The same expression as K, but with concentrations at **any** moment. If $Q_c < K_c$, the reaction goes forward; if $Q_c > K_c$, it goes backward; if $Q_c = K_c$, the system is at equilibrium.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "using-k.q-above",
        question: "For $\\ce{H2 + I2 <=> 2HI}$ at 700 K, $K_c$ = 57. A mixture has $Q_c$ = 80. What happens?",
        options: [
          { text: "Some HI breaks down into $\\ce{H2}$ and $\\ce{I2}$", correct: true, feedback: "Yes. Q > K means too much product, so the reaction runs backward until Q falls to 57." },
          { text: "More HI forms", feedback: "That would raise Q further above K. With Q > K, the reaction goes backward." },
          { text: "Nothing: it's at equilibrium", feedback: "Only when Q = K. Here Q (80) > K (57), so it shifts backward." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The size of K tells you the **extent**. $K_c > 10^3$: products predominate (reaction nearly complete). $K_c < 10^{-3}$: reactants predominate (hardly any reaction). In between: appreciable amounts of both. K is also linked to Gibbs energy: $\\Delta G^\\ominus = -RT\\ln K$. So $K > 1$ means $\\Delta G^\\ominus < 0$ (products favoured).",
      ],
    },
    {
      type: "chat",
      messages: [
        "To calculate equilibrium amounts, use an **ICE table**: Initial, Change, Equilibrium concentrations, with the change written in terms of $x$ using the coefficients.",
        "Example: 1.0 M each of $\\ce{H2}$ and $\\ce{I2}$ at 700 K. Change: $-x$, $-x$, $+2x$. So $\\dfrac{(2x)^2}{(1-x)^2} = 57$, giving $\\dfrac{2x}{1-x} = 7.55$.",
      ],
    },
    {
      type: "trap",
      messages: ["Finish the calculation: $2x = 7.55(1 - x)$."],
      question: {
        kind: "mcq",
        id: "using-k.ice",
        question: "What is $[\\ce{HI}]$ at equilibrium?",
        options: [
          { text: "1.58 M", correct: true, feedback: "Yes. x = 7.55 ÷ 9.55 = 0.79, and [HI] = 2x = 1.58 M." },
          { text: "0.79 M", feedback: "That's x. HI's coefficient is 2, so [HI] = 2x." },
          { text: "2.0 M", feedback: "That would mean complete reaction. Some H₂ and I₂ (0.21 M each) remain." },
        ],
      },
    },
    {
      type: "worked",
      problem: "0.50 mol of $\\ce{N2O4}$ is put in a 1.0 L flask. $\\ce{N2O4 <=> 2NO2}$, $K_c$ = 0.20 at this temperature. Find the equilibrium concentrations.",
      steps: [
        "ICE: Initial $\\ce{N2O4}$ 0.50, $\\ce{NO2}$ 0. Change −$x$, +2$x$. Equilibrium 0.50 − $x$, 2$x$.",
        "$K_c = \\dfrac{(2x)^2}{0.50 - x}$ = 0.20, so $4x^2 = 0.10 - 0.20x$, that is $4x^2 + 0.20x - 0.10 = 0$.",
        "Quadratic formula: $x = \\dfrac{-0.20 + \\sqrt{0.04 + 1.6}}{8} = \\dfrac{-0.20 + 1.281}{8}$ = 0.135. (The other root is negative, so it's rejected.)",
        "$[\\ce{NO2}]$ = 2 × 0.135 = 0.27 M; $[\\ce{N2O4}]$ = 0.50 − 0.135 = 0.365 M. Check: 0.27² ÷ 0.365 = 0.20. ✓",
      ],
      answer: "$[\\ce{N2O4}]$ ≈ 0.37 M and $[\\ce{NO2}]$ ≈ 0.27 M.",
    },
    {
      type: "explain-it",
      id: "using-k.explain-q",
      prompt: "How do you use the reaction quotient Q to predict the direction of a reaction?",
      modelAnswer:
        "Calculate Q from the current concentrations using the same expression as K. If Q < K, there are too few products relative to equilibrium, so the reaction proceeds forward. If Q > K, there are too many products, so it proceeds backward. If Q = K, the system is already at equilibrium.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "using-k.exam-extent",
          question: "What does a very large value of $K_c$ (greater than $10^3$) tell you about a reaction?",
          modelAnswer: "Products predominate at equilibrium; the reaction proceeds nearly to completion.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "using-k.exam-ar-q",
          question:
            "**Assertion (A):** If $Q_c < K_c$, the reaction proceeds in the forward direction.\n**Reason (R):** The concentration of products must increase for $Q_c$ to reach $K_c$.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "using-k.exam-gibbs",
          question: "$K_c = 1.0 \\times 10^3$ for a reaction at 298 K. Calculate $\\Delta G^\\ominus$. ($R = 8.314$ J K⁻¹ mol⁻¹)",
          modelAnswer:
            "$\\Delta G^\\ominus = -2.303\\,RT\\log K = -2.303 \\times 8.314 \\times 298 \\times 3 \\approx -1.71 \\times 10^4$ J mol⁻¹ = −17.1 kJ mol⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "using-k.exam-ab",
          question: "For $\\ce{A <=> B}$, $K_c = 4.0$. Starting with 1.0 M A and no B, the equilibrium [B] is:",
          options: [
            { text: "0.80 M", correct: true, feedback: "Yes. x/(1 − x) = 4 → x = 0.80 M." },
            { text: "4.0 M", feedback: "You can't make more B than the 1.0 M of A you started with." },
            { text: "0.25 M", feedback: "Check it: 0.25 ÷ 0.75 = 0.33, not 4. Solve x/(1 − x) = 4 to get x = 0.80." },
            { text: "0.50 M", feedback: "Equal amounts would mean K = 1. Here K = 4." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Reaction quotient (Q)", meaning: "The equilibrium-constant expression evaluated with concentrations at any instant." },
      ],
      formulas: [
        { tex: "Q < K \\Rightarrow \\text{forward};\\ Q > K \\Rightarrow \\text{backward};\\ Q = K \\Rightarrow \\text{equilibrium}", note: "Predicting direction." },
        { tex: "\\Delta G^\\ominus = -RT\\ln K = -2.303\\,RT\\log K", note: "K > 1 ⇔ ΔG° < 0.", units: "J mol⁻¹" },
        { tex: "\\Delta G = \\Delta G^\\ominus + RT\\ln Q", note: "At equilibrium ΔG = 0, Q = K." },
      ],
      points: [
        "K > 10³: products predominate. K < 10⁻³: reactants predominate. In between: both appreciable.",
        "ICE table: Initial, Change (in x, using coefficients), Equilibrium.",
        "1.0 M H₂ + 1.0 M I₂ at 700 K → [HI] = 1.58 M.",
      ],
      mistakes: [
        "Don't compare $Q$ and $K$ the wrong way: $Q < K$ means forward.",
        "Don't forget 2.303 when using $\\log$.",
      ],
      examTips: [
        "In ICE tables, multiply x by the coefficient for each species.",
        "Check your answer: put the equilibrium values back into K.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "using-k.p-q-gt-k",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "If, at some moment, $Q_c > K_c$, the reaction will",
      "options": [
        {
          "text": "stop completely",
          "feedback": "It moves backward."
        },
        {
          "text": "go forward",
          "feedback": "That's when Q < K."
        },
        {
          "text": "stay as it is",
          "feedback": "That's when Q = K."
        },
        {
          "text": "go backward until Q falls to K",
          "correct": true,
          "feedback": "There are too many products."
        }
      ]
    },
    {
      "id": "using-k.p-ar-tiny-k",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A reaction with $K_c = 10^{-30}$ gives practically no products at equilibrium.\n**Reason (R):** $K_c$ has no units when the number of moles of gas doesn't change.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A: the tiny value of K means the equilibrium lies far to the reactant side."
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
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "using-k.p-predict",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "For $\\ce{H2(g) + I2(g) <=> 2HI(g)}$, $K_c = 50$ at a certain temperature. A mixture has $[\\ce{H2}] = [\\ce{I2}] = 0.1$ M and $[\\ce{HI}] = 0.5$ M. Is it at equilibrium? If not, which way will it move?",
      "modelAnswer": "The reaction quotient is $Q_c = \\dfrac{[\\ce{HI}]^2}{[\\ce{H2}][\\ce{I2}]} = \\dfrac{0.25}{0.01} = 25$.\nSince $Q_c$ (25) is less than $K_c$ (50), the mixture is not at equilibrium.\nIt will move forward, forming more HI until the quotient rises to 50."
    },
    {
      "id": "using-k.p-hi-ice",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "1.0 mol of $\\ce{H2}$ and 1.0 mol of $\\ce{I2}$ are heated in a 1 L sealed vessel. At equilibrium, $K_c = 64$ for $\\ce{H2 + I2 <=> 2HI}$. Find the equilibrium concentrations of all three species.",
      "modelAnswer": "Let x mol L⁻¹ of $\\ce{H2}$ react; then at equilibrium $[\\ce{H2}] = [\\ce{I2}] = 1 - x$ and $[\\ce{HI}] = 2x$.\nThe equilibrium expression is $K_c = \\dfrac{(2x)^2}{(1-x)^2} = 64$.\nTaking square roots, $\\dfrac{2x}{1-x} = 8$, so $2x = 8 - 8x$ and $x = 0.8$.\nSo at equilibrium $[\\ce{H2}] = [\\ce{I2}] = 0.2$ M and $[\\ce{HI}] = 1.6$ M.\nCheck: $1.6^2/(0.2 \\times 0.2) = 2.56/0.04 = 64$, which matches the given constant."
    },
    {
      "id": "using-k.p-pcl5-alpha",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "0.5 mol of $\\ce{PCl5}$ is heated in a 1 L vessel and 40% of it dissociates: $\\ce{PCl5 <=> PCl3 + Cl2}$. Find $K_c$.",
      "modelAnswer": "40% of 0.5 mol is 0.2 mol, so at equilibrium $[\\ce{PCl3}] = [\\ce{Cl2}] = 0.2$ M and $[\\ce{PCl5}] = 0.3$ M.\nThe equilibrium expression is $K_c = \\dfrac{[\\ce{PCl3}][\\ce{Cl2}]}{[\\ce{PCl5}]} = \\dfrac{0.2 \\times 0.2}{0.3}$.\nSo the equilibrium constant is about 0.133 mol L⁻¹."
    },
    {
      "id": "using-k.p-case-haber",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "For $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$, $K_c = 0.5$ at a certain temperature. In a 1 L vessel, a mixture contains 1.0 mol $\\ce{N2}$, 1.0 mol $\\ce{H2}$ and 1.0 mol $\\ce{NH3}$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "using-k.p-case-haber-1",
          "question": "The reaction quotient $Q_c$ is",
          "options": [
            {
              "text": "1.0",
              "correct": true,
              "feedback": "1²/(1 × 1³)."
            },
            {
              "text": "0.5",
              "feedback": "That's Kc."
            },
            {
              "text": "2.0",
              "feedback": "1/(1 × 1) = 1."
            },
            {
              "text": "3.0",
              "feedback": "Use the expression."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "using-k.p-case-haber-2",
          "question": "Compared with $K_c$, $Q_c$ is",
          "options": [
            {
              "text": "negative",
              "feedback": "Q is positive."
            },
            {
              "text": "larger",
              "correct": true,
              "feedback": "1.0 > 0.5."
            },
            {
              "text": "equal",
              "feedback": "They differ."
            },
            {
              "text": "smaller",
              "feedback": "1.0 > 0.5."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "using-k.p-case-haber-3",
          "question": "So the reaction will",
          "options": [
            {
              "text": "go backward, forming more N₂ and H₂",
              "correct": true,
              "feedback": "Q > K."
            },
            {
              "text": "go forward",
              "feedback": "Q > K means too much product."
            },
            {
              "text": "stay at equilibrium",
              "feedback": "Q ≠ K."
            },
            {
              "text": "stop",
              "feedback": "It moves backward."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "using-k.p-case-haber-4",
          "question": "If the vessel is then compressed, the equilibrium shifts",
          "options": [
            {
              "text": "to make only N₂",
              "feedback": "It shifts towards NH₃."
            },
            {
              "text": "backward",
              "feedback": "Compression favours fewer moles."
            },
            {
              "text": "forward, towards ammonia",
              "correct": true,
              "feedback": "Fewer gas moles."
            },
            {
              "text": "nowhere",
              "feedback": "Gas moles change."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
