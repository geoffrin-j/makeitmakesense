import type { Topic } from "../../schema";
import { ar } from "../shared";

export const dimensionalConsistency: Topic = {
  id: "dimensional-consistency",
  title: "Checking equations with dimensions",
  summary: "You can't add 5 kg to 3 m/s. That simple fact catches a lot of wrong formulas in the exam hall.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Exam hall. You half-remember a formula for distance: $x = x_0 + v_0 t + \\frac{1}{2} a t$. Something feels off.",
      ],
      question: {
        kind: "mcq",
        id: "dimensional-consistency.hall",
        question: "Without knowing the right formula, how could you spot the mistake?",
        options: [
          {
            text: "Check that every term is a length",
            correct: true,
            feedback: "Yes. $\\frac{1}{2}at$ is (length/time²) × time = length/time, a velocity. You can't add that to a distance, so the formula must be wrong.",
          },
          { text: "You can't, without looking it up", feedback: "You can! Every term you add must be the same kind of quantity. Check what $\\frac{1}{2}at$ is." },
          { text: "Put in numbers and see if they look reasonable", feedback: "Numbers can fool you. Checking the dimensions of each term is quicker and catches this one for sure." },
        ],
      },
      after: ["The correct form is $x = x_0 + v_0 t + \\frac{1}{2} a t^2$. Now each term is $[L]$."],
    },
    {
      type: "chat",
      messages: [
        "It's the same reason you can't add 3 metres to 2 seconds: the answer would mean nothing. Only like can be added to like, and only like can equal like.",
      ],
    },
    {
      type: "name-it",
      term: "Principle of homogeneity of dimensions",
      statement:
        "Quantities can be added, subtracted or equated only if they have the same dimensions. So **every term** in a correct physical equation must have the same dimensions.",
    },
    {
      type: "predict",
      messages: ["Check $\\frac{1}{2} m v^2 = m g h$ (kinetic energy gained when something falls a height $h$)."],
      question: {
        kind: "mcq",
        id: "dimensional-consistency.ke-pe",
        question: "Is it dimensionally correct?",
        options: [
          {
            text: "Yes: both sides are $[M L^2 T^{-2}]$",
            correct: true,
            feedback: "Yes. Left: $[M][L T^{-1}]^2$. Right: $[M][L T^{-2}][L]$. Both $[M L^2 T^{-2}]$. The $\\frac{1}{2}$ has no dimensions.",
          },
          { text: "No, the $\\frac{1}{2}$ spoils it", feedback: "Pure numbers have no dimensions, so the $\\frac{1}{2}$ doesn't affect the check." },
          { text: "No, $v^2$ and $gh$ are different", feedback: "$[v^2] = [L^2 T^{-2}]$ and $[gh] = [L T^{-2}][L] = [L^2 T^{-2}]$: the same." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Someone suggests $K = \\frac{3}{16} m v^2$ for kinetic energy."],
      question: {
        kind: "mcq",
        id: "dimensional-consistency.three-sixteenths",
        question: "It passes the dimension check. Is it correct?",
        options: [
          {
            text: "Not necessarily: dimensions can't check the number in front",
            correct: true,
            feedback: "Yes. It's dimensionally fine but wrong; the real one is $\\frac{1}{2}mv^2$. Dimensions can prove a formula wrong, but never prove it right.",
          },
          { text: "Yes, it passed the check", feedback: "Passing only means it's possible. $\\frac{3}{16}$ and $\\frac{1}{2}$ have the same (zero) dimensions, so the check can't tell them apart." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "One more rule: whatever goes **inside** sin, cos, log or $e^{x}$ must be dimensionless. You can't take the sine of 3 metres.",
        "So in a wave $y = A\\sin(\\omega t - kx)$, $\\omega t$ and $kx$ must both be pure numbers.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "dimensional-consistency.wave-k",
        question: "In $y = A\\sin(\\omega t - kx)$, with $x$ a distance, what are the dimensions of $k$?",
        options: [
          { text: "$[L^{-1}]$", correct: true, feedback: "Yes. $kx$ must be dimensionless, so $k$ must cancel the $[L]$ of $x$." },
          { text: "$[L]$", feedback: "Then $kx$ would be $[L^2]$, not a pure number." },
          { text: "$[T^{-1}]$", feedback: "That's $\\omega$, which multiplies time. $k$ multiplies a distance." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Check whether $v^2 = u^2 + 2as$ is dimensionally correct.",
      steps: [
        "$[v^2] = [u^2] = [LT^{-1}]^2 = [L^2T^{-2}]$.",
        "$[2as]$: the 2 is a pure number, so it's $[LT^{-2}][L] = [L^2T^{-2}]$.",
        "Every term is $[L^2T^{-2}]$.",
      ],
      answer: "Dimensionally correct. (That shows it could be right, not that it is: $v^2 = u^2 + as$ would pass too.)",
    },
    {
      type: "explain-it",
      id: "dimensional-consistency.explain-limits",
      prompt: "\"If an equation is dimensionally correct, it may still be wrong; if it is dimensionally wrong, it must be wrong.\" Explain.",
      modelAnswer:
        "A correct physical equation must have the same dimensions in every term, so an equation that fails this test can't be right. But passing the test only checks the powers of M, L and T. Pure numbers and dimensionless factors like $\\frac{1}{2}$, $2\\pi$ or $\\frac{3}{16}$ have no dimensions, so the test can't tell whether they're right. For example, $K = \\frac{3}{16}mv^2$ passes but is wrong.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "dimensional-consistency.exam-homogeneity",
          question: "State the principle of homogeneity of dimensions.",
          modelAnswer: "In a correct physical equation, the dimensions of every term on both sides must be the same.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "dimensional-consistency.exam-ar-correct",
          question:
            "**Assertion (A):** A dimensionally correct equation need not be physically correct.\n**Reason (R):** Dimensional analysis cannot detect errors in dimensionless constants.",
          options: ar(0, [
            "Correct. That's exactly why $\\frac{3}{16}mv^2$ slips through.",
            "R is the reason for A.",
            "R is true: numbers like $\\frac{1}{2}$ have no dimensions.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "dimensional-consistency.exam-rule-out",
          question:
            "Which of these formulas for kinetic energy $K$ can be ruled out by dimensions? (a) $K = m^2 v^3$ (b) $K = \\frac{1}{2}mv^2$ (c) $K = ma$ (d) $K = \\frac{1}{2}mv^2 + ma$",
          modelAnswer:
            "$[K] = [M L^2 T^{-2}]$. (a) gives $[M^2 L^3 T^{-3}]$: ruled out. (b) matches. (c) gives $[M L T^{-2}]$: ruled out. (d) adds two terms with different dimensions, which isn't allowed: ruled out.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "dimensional-consistency.exam-relativity",
          question:
            "A student remembers the relativistic mass as $m = \\dfrac{m_0}{(1 - v^2)^{1/2}}$ but forgot where the speed of light $c$ goes. Where must it go?",
          options: [
            { text: "$m = \\dfrac{m_0}{(1 - v^2/c^2)^{1/2}}$", correct: true, feedback: "Yes. You can't subtract $v^2$ from the pure number 1, so it must be $v^2/c^2$, which is dimensionless." },
            { text: "$m = \\dfrac{m_0 c}{(1 - v^2)^{1/2}}$", feedback: "$1 - v^2$ still subtracts a speed² from a pure number. The fix must go inside the bracket." },
            { text: "$m = \\dfrac{m_0}{(c^2 - v^2)^{1/2}}$", feedback: "That's consistent inside the bracket, but then $m$ has dimensions mass ÷ speed, not mass." },
            { text: "$m = \\dfrac{m_0}{(1 - v/c)^{1/2}}$", feedback: "Dimensionally fine, but where did the square go? Keep $v^2$ and divide by $c^2$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Principle of homogeneity", meaning: "Every term in a correct physical equation has the same dimensions." },
      ],
      points: [
        "You can only add, subtract or equate quantities with the same dimensions.",
        "Arguments of sin, cos, log and exp must be dimensionless.",
        "A dimensionally consistent equation may still be wrong (pure-number factors are not checked).",
        "A dimensionally inconsistent equation is definitely wrong.",
      ],
      mistakes: [
        "Don't claim a dimensionally correct equation must be right: numerical factors aren't checked.",
        "Don't add terms with different dimensions.",
        "Don't forget that the argument of sin, log or exp must be dimensionless.",
      ],
      examTips: [
        "To test $s = ut + \\frac{1}{2}at^2$, show each term has dimension [L].",
        "Say clearly: 'consistent, so it may be correct' vs 'inconsistent, so it is wrong'.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "dimensional-consistency.p-homogeneity",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The principle of homogeneity of dimensions states that",
      "options": [
        {
          "text": "Every term on both sides of a correct equation has the same dimensions.",
          "correct": true,
          "feedback": "You can only add or equate like quantities."
        },
        {
          "text": "Both sides of an equation have the same numerical value in every unit system.",
          "feedback": "Numerical values change with the unit system; dimensions don't."
        },
        {
          "text": "A correct equation has no dimensionless constants.",
          "feedback": "Equations often contain constants like $\\tfrac12$ or $2\\pi$."
        },
        {
          "text": "All quantities in an equation have the same units.",
          "feedback": "Different quantities appear, but each term must have the same dimensions."
        }
      ]
    },
    {
      "id": "dimensional-consistency.p-drop-period",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A student claims that the period of oscillation of a liquid drop is $T = k\\sqrt{\\rho r^3/S}$, where $\\rho$ is density, $r$ radius and $S$ surface tension (force per unit length). Check whether this is dimensionally correct.",
      "modelAnswer": "$\\rho r^3$ has dimensions $[ML^{-3}][L^3] = [M]$ and $S$ has dimensions $[MT^{-2}]$.\nSo $\\rho r^3/S$ has dimensions $[T^2]$, and its square root is $[T]$, which matches the left side, so the formula is dimensionally correct."
    },
    {
      "id": "dimensional-consistency.p-check-three",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) State the principle of homogeneity. (b) Check dimensionally: (i) $s = ut + \\tfrac12 at^2$ (ii) $v = \\sqrt{2gh}$. (c) Why may a dimensionally correct equation still be wrong? Give an example.",
      "modelAnswer": "Every term in a correct physical equation must have the same dimensions.\n(i) $s$, $ut$ and $at^2$ all have dimensions $[L]$, so the equation is consistent.\n(ii) $gh$ has dimensions $[LT^{-2}][L] = [L^2T^{-2}]$, whose square root $[LT^{-1}]$ matches $v$, so it is consistent.\nA dimensionally correct equation can still have wrong dimensionless constants.\nFor example, $s = ut + at^2$ is dimensionally correct but wrong; the correct factor is $\\tfrac12$."
    },
    {
      "id": "dimensional-consistency.p-ar-correct-wrong",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The equation $v = u + at$ is dimensionally correct.\n**Reason (R):** Every dimensionally correct equation is also physically correct.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't be the explanation."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: $s = ut + at^2$ is dimensionally correct but wrong."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. Each term of $v = u + at$ has dimensions $[LT^{-1}]$, but dimensional correctness doesn't guarantee a correct equation."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true: all three terms are velocities."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "dimensional-consistency.p-case-dims",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "The dimensions of a quantity show how it depends on the base quantities mass [M], length [L] and time [T]. For example, velocity is $[LT^{-1}]$ and force is $[MLT^{-2}]$. By the principle of homogeneity, every term of a correct equation must have the same dimensions. This lets us check equations quickly, though a dimensionally correct equation may still have wrong numerical factors.",
      "parts": [
        {
          "kind": "mcq",
          "id": "dimensional-consistency.p-case-dims-1",
          "question": "The dimensional formula of linear momentum is",
          "options": [
            {
              "text": "$[ML^2T^{-1}]$",
              "feedback": "That is angular momentum."
            },
            {
              "text": "$[MLT^{-2}]$",
              "feedback": "That is force."
            },
            {
              "text": "$[ML^{-1}T^{-1}]$",
              "feedback": "Check: mass × length ÷ time."
            },
            {
              "text": "$[MLT^{-1}]$",
              "correct": true,
              "feedback": "Mass × velocity."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dimensional-consistency.p-case-dims-2",
          "question": "Which pair has the same dimensions?",
          "options": [
            {
              "text": "Momentum and energy",
              "feedback": "Energy has an extra $[LT^{-1}]$."
            },
            {
              "text": "Force and pressure",
              "feedback": "Pressure is force per area, so they differ by $[L^2]$."
            },
            {
              "text": "Power and work",
              "feedback": "Power is work per unit time."
            },
            {
              "text": "Work and torque",
              "correct": true,
              "feedback": "Both are $[ML^2T^{-2}]$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dimensional-consistency.p-case-dims-3",
          "question": "The equation $s = ut + \\tfrac12 at^2$ is",
          "options": [
            {
              "text": "consistent only without the $\\tfrac12$",
              "feedback": "Pure numbers don't affect dimensions."
            },
            {
              "text": "dimensionally wrong",
              "feedback": "Check each term: $ut$ and $at^2$ are both lengths."
            },
            {
              "text": "dimensionally consistent",
              "correct": true,
              "feedback": "Every term is $[L]$."
            },
            {
              "text": "impossible to check",
              "feedback": "Each term's dimensions can be found easily."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dimensional-consistency.p-case-dims-4",
          "question": "The dimensional formula of the gravitational constant $G$ is",
          "options": [
            {
              "text": "$[ML^3T^{-2}]$",
              "feedback": "Dividing by $m^2$ gives $M^{-1}$."
            },
            {
              "text": "$[M^{-1}L^2T^{-2}]$",
              "feedback": "$Fr^2$ adds $L^2$ to the $L$ in force, giving $L^3$."
            },
            {
              "text": "$[M^{-1}L^3T^{-2}]$",
              "correct": true,
              "feedback": "$G = Fr^2/m^2$."
            },
            {
              "text": "$[M^{-2}L^3T^{-2}]$",
              "feedback": "Force has $M^1$; dividing by $M^2$ leaves $M^{-1}$."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
