import type { Topic } from "../../schema";
import { ar } from "../shared";

export const dimensionalAnalysis: Topic = {
  id: "dimensional-analysis",
  title: "Deriving formulas with dimensions",
  summary: "A swing's period depends on something. Dimensions alone can tell you what, and almost exactly how.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: [
        "A swing in the park, or a simple pendulum: a bob on a string. Its time period $T$ might depend on the string's length $l$, the bob's mass $m$ and gravity $g$.",
      ],
      question: {
        kind: "mcq",
        id: "dimensional-analysis.guess",
        question: "Guess first: does a heavier bob swing slower?",
        options: [
          { text: "Yes, heavier things are sluggish", feedback: "A heavier bob is harder to move, but gravity pulls it harder too. Let's let the dimensions decide." },
          { text: "No, the mass doesn't matter", correct: true, feedback: "Right. Here's how you can prove it without a single experiment." },
          { text: "No, a heavier bob swings faster", feedback: "Let's let the dimensions decide." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Assume $T = k\\, l^x g^y m^z$, where $k$ is a pure number. Then the dimensions must match: $[T] = [L]^x [L T^{-2}]^y [M]^z$.",
        "Right side: $[L^{x+y} T^{-2y} M^z]$. Left side: $[L^0 T^1 M^0]$. Try finding $x$, $y$ and $z$ yourself.",
      ],
    },
    {
      type: "visual",
      visual: "dimension-solver",
      caption: "Choose the powers of l, g and m until the right side has the dimensions of time.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "dimensional-analysis.exponents",
        question: "Matching powers: $x + y = 0$, $-2y = 1$, $z = 0$. So the period is:",
        options: [
          { text: "$T = k\\sqrt{l/g}$", correct: true, feedback: "Yes. $y = -\\frac{1}{2}$, $x = \\frac{1}{2}$, $z = 0$. Mass drops out completely." },
          { text: "$T = k\\sqrt{g/l}$", feedback: "That's upside down: $\\sqrt{g/l}$ has dimensions $[T^{-1}]$." },
          { text: "$T = k\\, l/g$", feedback: "$l/g$ has dimensions $[T^2]$. You need its square root." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Method of dimensions",
      statement:
        "If you know which quantities something depends on, write it as a product of their powers times a dimensionless constant, then equate the powers of M, L and T on both sides. It gives the form of the relation, but **not** the constant.",
      formula: "T = k\\sqrt{\\dfrac{l}{g}} \\quad (\\text{experiment gives } k = 2\\pi)",
    },
    {
      type: "derivation",
      title: "Period of a pendulum by dimensions",
      steps: [
        "Suppose $T$ depends on the bob's mass $m$, the length $l$ and $g$: $T = k\\,m^a l^b g^c$, where $k$ is a pure number.",
        "Write the dimensions of both sides: $[M^0L^0T^1] = [M]^a[L]^b[LT^{-2}]^c = [M^aL^{b+c}T^{-2c}]$.",
        "Match the powers. M: $a = 0$. T: $-2c = 1$, so $c = -\\tfrac12$. L: $b + c = 0$, so $b = \\tfrac12$.",
        "So $T = k\\,l^{1/2}g^{-1/2}$. The mass drops out. Dimensions can't find $k$; the full theory gives $k = 2\\pi$.",
      ],
      result: "T = k\\sqrt{\\frac{l}{g}}",
    },
    {
      type: "derivation",
      title: "Kinetic energy by dimensions",
      steps: [
        "Suppose kinetic energy depends on mass and speed: $E = k\\,m^a v^b$.",
        "Dimensions: $[ML^2T^{-2}] = [M]^a[LT^{-1}]^b = [M^aL^bT^{-b}]$.",
        "Match the powers: $a = 1$ and $b = 2$ (the T power, $-b = -2$, agrees).",
        "So $E = k\\,mv^2$. The full theory gives $k = \\tfrac12$.",
      ],
      result: "E = k\\,mv^2",
    },
    {
      type: "derivation",
      title: "Converting 1 newton into dynes",
      steps: [
        "Force has dimensions $[MLT^{-2}]$. 1 N is 1 kg m s⁻²; 1 dyne is 1 g cm s⁻².",
        "A quantity is the same in both systems: $n_1[M_1L_1T_1^{-2}] = n_2[M_2L_2T_2^{-2}]$, so $n_2 = n_1\\left[\\frac{M_1}{M_2}\\right]\\left[\\frac{L_1}{L_2}\\right]\\left[\\frac{T_1}{T_2}\\right]^{-2}$.",
        "Put in $n_1 = 1$, $\\frac{M_1}{M_2} = \\frac{1\\text{ kg}}{1\\text{ g}} = 1000$, $\\frac{L_1}{L_2} = \\frac{1\\text{ m}}{1\\text{ cm}} = 100$, $\\frac{T_1}{T_2} = 1$.",
        "$n_2 = 1000 \\times 100 = 10^5$.",
      ],
      result: "1\\text{ N} = 10^5\\text{ dyne}",
    },
    {
      type: "trap",
      messages: ["Can dimensions derive $s = ut + \\frac{1}{2}at^2$?"],
      question: {
        kind: "mcq",
        id: "dimensional-analysis.sum",
        question: "What happens?",
        options: [
          {
            text: "No: the method only works for a single product of powers, not a sum of terms",
            correct: true,
            feedback: "Yes. The method assumes one product $k\\,u^x a^y t^z$. A sum of two terms can't be found this way.",
          },
          {
            text: "Yes, it gives the whole formula including the ½",
            feedback: "It can never find the ½, and it can't handle a sum of two different terms either.",
          },
        ],
      },
      after: [
        "Other limits: it can't find constants like $2\\pi$, can't separate quantities with the same dimensions, and in mechanics it can handle at most three unknown powers (one each for M, L, T).",
      ],
    },
    {
      type: "chat",
      messages: [
        "Dimensions also convert units. 1 N is $1\\ \\text{kg m s}^{-2}$. Switching to CGS: 1 kg = $10^3$ g and 1 m = $10^2$ cm.",
        "So 1 N = $10^3 \\times 10^2$ g cm s⁻² = $10^5$ dyne.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "dimensional-analysis.joule",
        question: "Energy is $[M L^2 T^{-2}]$. How many ergs (g cm² s⁻²) are in 1 joule?",
        options: [
          { text: "$10^7$", correct: true, feedback: "Yes. $10^3$ for mass × $(10^2)^2$ for length² = $10^7$." },
          { text: "$10^5$", feedback: "Length is squared in energy: $(10^2)^2 = 10^4$, so $10^3 \\times 10^4$." },
          { text: "$10^{-7}$", feedback: "A joule is bigger than an erg: grams and centimetres are smaller units, so you need more of them." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "dimensional-analysis.explain-limitations",
      prompt: "Give three limitations of the method of dimensions.",
      modelAnswer:
        "(1) It can't find dimensionless constants, like the $2\\pi$ in $T = 2\\pi\\sqrt{l/g}$. (2) It can't derive relations that are sums of terms, like $s = ut + \\frac{1}{2}at^2$, or that involve trigonometric, logarithmic or exponential functions. (3) It can't tell apart quantities with the same dimensions (like work and torque), and in mechanics it can't handle more than three unknown quantities, since there are only three equations (for M, L, T).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "dimensional-analysis.exam-newton",
          question: "Convert 1 newton into dyne using dimensions.",
          modelAnswer: "$[F] = [M L T^{-2}]$. 1 N = 1 kg m s⁻² = $10^3$ g × $10^2$ cm × s⁻² = $10^5$ dyne.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "dimensional-analysis.exam-ar-2pi",
          question:
            "**Assertion (A):** The formula $T = 2\\pi\\sqrt{l/g}$ cannot be fully derived by the method of dimensions.\n**Reason (R):** Dimensionless constants cannot be found by the method of dimensions.",
          options: ar(0, [
            "Correct. Dimensions give $T = k\\sqrt{l/g}$; the $2\\pi$ comes from theory or experiment.",
            "R is exactly why A is true.",
            "R is true: $2\\pi$ has no dimensions.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "dimensional-analysis.exam-centripetal",
          question:
            "The force $F$ needed to keep a body moving in a circle depends on its mass $m$, speed $v$ and the radius $r$. Derive the relation using dimensions.",
          modelAnswer:
            "Let $F = k\\, m^x v^y r^z$. Then $[M L T^{-2}]$ $= [M]^x [L T^{-1}]^y [L]^z$ $= [M^x L^{y+z} T^{-y}]$.\nMatching: $x = 1$; $-y = -2$ so $y = 2$; $y + z = 1$ so $z = -1$.\nSo $F = k\\dfrac{mv^2}{r}$ (in fact $k = 1$).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "dimensional-analysis.exam-calorie",
          question:
            "1 calorie ≈ 4.2 J. In a new system the units of mass, length and time are $\\alpha$ kg, $\\beta$ m and $\\gamma$ s. What is 1 calorie in the new units?",
          options: [
            {
              text: "$4.2\\,\\alpha^{-1}\\beta^{-2}\\gamma^{2}$",
              correct: true,
              feedback: "Yes. Energy is $[M L^2 T^{-2}]$. Bigger units mean a smaller number: divide by $\\alpha$, by $\\beta^2$, and multiply by $\\gamma^2$.",
            },
            { text: "$4.2\\,\\alpha\\beta^{2}\\gamma^{-2}$", feedback: "That's inverted. If the new mass unit is bigger ($\\alpha > 1$), the same energy is a smaller number of units." },
            { text: "$4.2\\,\\alpha^{-1}\\beta^{-1}\\gamma$", feedback: "Use the powers in $[M L^2 T^{-2}]$: length is squared and time is to the power −2." },
            { text: "$4.2$", feedback: "The number changes when the units change. Use the dimensions of energy to convert." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Dimensions of a physical quantity", meaning: "The powers to which the base quantities (M, L, T, …) must be raised to represent that quantity." },
        { term: "Principle of homogeneity", meaning: "Every term on both sides of a correct physical equation must have the same dimensions." },
      ],
      formulas: [
        { tex: "T = k\\sqrt{\\frac{l}{g}}", note: "Pendulum period from $T \\propto l^a g^b$ by equating powers of M, L, T.", units: "$T$: s; $l$: m; $g$: m s⁻²" },
      ],
      points: [
        "Uses: checking equations, converting units between systems, deriving relations.",
        "Method: assume $Q = k\\,x^a y^b z^c$, write dimensions, equate powers of M, L and T, solve.",
        "Limits: can't find dimensionless constants (like $2\\pi$), can't handle sums of terms, or trig/exp functions.",
        "Works only if the quantity depends on at most three base-independent variables (in mechanics).",
      ],
      mistakes: [
        "Don't expect dimensional analysis to give constants like $2\\pi$.",
        "Don't use it for relations with sums, trig or exponential functions.",
        "Don't use more than three unknown powers in mechanics (only M, L, T equations).",
      ],
      examTips: [
        "Show the three equations from M, L, T explicitly.",
        "End with the limitations if the question asks 'what can't it tell you'.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "dimensional-analysis.p-mass-from-evt",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "If energy $E$, speed $v$ and time $T$ are taken as fundamental quantities, the dimensions of mass are",
      "options": [
        {
          "text": "$[E\\,v^{-2}T^{-1}]$",
          "feedback": "$E/v^2$ already has the dimensions of mass, so $T$ has power zero."
        },
        {
          "text": "$[E\\,v^{-1}T]$",
          "feedback": "$E v^{-1} T$ has dimensions $[ML^2T^{-2}][L^{-1}T][T] = [MLT^0]$, not mass."
        },
        {
          "text": "$[E\\,v^{-2}]$",
          "correct": true,
          "feedback": "$E = \\tfrac12 mv^2$ type relation gives $m \\sim E/v^2$; time does not appear."
        },
        {
          "text": "$[E\\,v^{2}]$",
          "feedback": "Energy grows with $v^2$, so mass must be energy divided by $v^2$."
        }
      ]
    },
    {
      "id": "dimensional-analysis.p-newton-dyne",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Using dimensions, convert 1 newton into dynes.",
      "modelAnswer": "Force has dimensions $[MLT^{-2}]$, so $n_2 = n_1 (M_1/M_2)(L_1/L_2)(T_1/T_2)^{-2}$.\nWith 1 kg = 1000 g, 1 m = 100 cm and the same second: $n_2 = 1 \\times 1000 \\times 100 = 10^5$, so 1 N = $10^5$ dyne."
    },
    {
      "id": "dimensional-analysis.p-centripetal",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "The force $F$ needed to keep a body moving in a circle depends on its mass $m$, speed $v$ and the radius $r$. Use dimensional analysis to find the relation.",
      "modelAnswer": "Assume $F = k\\,m^a v^b r^c$ and write dimensions: $[MLT^{-2}] = [M]^a[LT^{-1}]^b[L]^c$.\nEquating the powers of M and T gives $a = 1$ and $b = 2$.\nEquating the powers of L gives $b + c = 1$, so $c = -1$, and therefore $F = k\\,mv^2/r$ with $k$ dimensionless."
    },
    {
      "id": "dimensional-analysis.p-g-const-cgs",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "The gravitational constant is $G = 6.67 \\times 10^{-11}$ N m² kg⁻². Convert it to CGS units.",
      "modelAnswer": "The dimensions of $G$ are $[M^{-1}L^3T^{-2}]$, so $n_2 = n_1 (M_1/M_2)^{-1}(L_1/L_2)^{3}(T_1/T_2)^{-2}$.\nSubstituting 1 kg = $10^3$ g and 1 m = $10^2$ cm: $n_2 = 6.67 \\times 10^{-11} \\times 10^{-3} \\times 10^{6}$.\nSo in CGS units $G = 6.67 \\times 10^{-8}$ dyne cm² g⁻²."
    },
    {
      "id": "dimensional-analysis.p-string-wave",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "The speed $v$ of a wave on a stretched string depends on the tension $T$ and the mass per unit length $\\mu$. Derive the relation by dimensional analysis.",
      "modelAnswer": "Let $v = k\\,T^a\\mu^b$, with $T: [MLT^{-2}]$ and $\\mu: [ML^{-1}]$, so $[LT^{-1}] = [M^{a+b}L^{a-b}T^{-2a}]$.\nT gives $a = \\tfrac12$; M gives $a + b = 0$, so $b = -\\tfrac12$; check L: $a - b = 1$, which matches.\nSo $v = k\\sqrt{T/\\mu}$, with $k$ a dimensionless constant."
    },
    {
      "id": "dimensional-analysis.p-new-system",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "In a new system of units, the unit of mass is 10 kg, the unit of length is 10 m and the unit of time is 0.1 s. What is the value of 1 joule in this system?",
      "modelAnswer": "Energy has dimensions $[ML^2T^{-2}]$, so $n_2 = n_1 (M_1/M_2)(L_1/L_2)^2(T_1/T_2)^{-2}$.\nSubstituting the unit ratios: $n_2 = 1 \\times (1/10) \\times (1/10)^2 \\times (1/0.1)^{-2} = 0.1 \\times 0.01 \\times 0.01$.\nTherefore 1 joule equals $10^{-5}$ of the new unit of energy."
    },
    {
      "id": "dimensional-analysis.p-pendulum-limits",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) The period $T$ of a simple pendulum may depend on its length $l$, the mass $m$ of the bob and $g$. Use dimensions to find the relation. (b) State three limitations of dimensional analysis.",
      "modelAnswer": "Assume $T = k\\,l^a m^b g^c$ and write dimensions: $[T] = [L]^a[M]^b[LT^{-2}]^c$.\nThe power of M gives $b = 0$, and the power of T gives $-2c = 1$, so $c = -\\tfrac12$.\nThe power of L gives $a + c = 0$, so $a = \\tfrac12$.\nSo $T = k\\sqrt{l/g}$, independent of the mass (experiment gives $k = 2\\pi$).\nLimitations: it cannot find dimensionless constants such as $2\\pi$.\nIt cannot derive relations with sums of terms or with trigonometric, logarithmic or exponential functions, and fails if a quantity depends on more than three base quantities."
    },
    {
      "id": "dimensional-analysis.p-viscous-force",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "The viscous force $F$ on a small sphere moving slowly through a liquid depends on the coefficient of viscosity $\\eta$ (dimensions $[ML^{-1}T^{-1}]$), the radius $r$ and the speed $v$. (a) Derive the relation. (b) If the radius is doubled at the same speed, how does $F$ change?",
      "modelAnswer": "Assume $F = k\\,\\eta^a r^b v^c$ and write dimensions: $[MLT^{-2}] = [ML^{-1}T^{-1}]^a[L]^b[LT^{-1}]^c$.\nThe power of M gives $a = 1$, and the power of T gives $-a - c = -2$, so $c = 1$.\nThe power of L gives $-a + b + c = 1$, so $b = 1$ as well.\nSo $F = k\\,\\eta r v$ (experiment gives $k = 6\\pi$, Stokes' law).\nDoubling the radius doubles the force, since $F \\propto r$."
    },
    {
      "id": "dimensional-analysis.p-string-frequency",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "The frequency $\\nu$ of a vibrating string depends on its length $l$, tension $T$ and mass per unit length $\\mu$. (a) Derive the relation. (b) How does the frequency change if the tension is made four times? (c) Why can't the method give the full formula?",
      "modelAnswer": "Assume $\\nu = k\\,l^a T^b \\mu^c$ and write dimensions: $[T^{-1}] = [L]^a[MLT^{-2}]^b[ML^{-1}]^c$.\nThe power of time gives $-2b = -1$, so $b = \\tfrac12$; the power of mass gives $b + c = 0$, so $c = -\\tfrac12$.\nThe power of length gives $a + b - c = 0$, so $a = -1$, and $\\nu = \\dfrac{k}{l}\\sqrt{T/\\mu}$.\nSince $\\nu \\propto \\sqrt{T}$, making the tension four times doubles the frequency.\nThe constant $k$ (which is $\\tfrac12$ for the fundamental) is dimensionless, so dimensions cannot find it."
    },
    {
      "id": "dimensional-analysis.p-ar-2pi",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Dimensional analysis cannot give the factor $2\\pi$ in $T = 2\\pi\\sqrt{l/g}$.\n**Reason (R):** Dimensional analysis can be used only for mechanical quantities.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. It works for any quantities; the reason is that pure numbers have no dimensions."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. It works for any quantities; the reason is that pure numbers have no dimensions."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "dimensional-analysis.p-case-spring",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The method of dimensions can suggest how a quantity depends on others. Suppose the period $T$ of a mass $m$ oscillating on a spring depends only on $m$ and the spring constant $k$ (force per unit extension). Writing $T = C\\,m^a k^b$ and equating the powers of M, L and T on both sides gives $a$ and $b$. The constant $C$ must be found by experiment; it turns out to be $2\\pi$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "dimensional-analysis.p-case-spring-1",
          "question": "The dimensions of the spring constant $k$ are",
          "options": [
            {
              "text": "$[MLT^{-2}]$",
              "feedback": "Divide force by length."
            },
            {
              "text": "$[MT^{-1}]$",
              "feedback": "Force has $T^{-2}$."
            },
            {
              "text": "$[MT^{-2}]$",
              "correct": true,
              "feedback": "Force ÷ length $= [MLT^{-2}]/[L]$."
            },
            {
              "text": "$[ML^{-1}T^{-2}]$",
              "feedback": "That is pressure."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dimensional-analysis.p-case-spring-2",
          "question": "The method gives",
          "options": [
            {
              "text": "$T \\propto mk$",
              "feedback": "Check the dimensions: $mk$ is not a time."
            },
            {
              "text": "$T \\propto \\sqrt{m/k}$",
              "correct": true,
              "feedback": "$a = \\tfrac12$ and $b = -\\tfrac12$."
            },
            {
              "text": "$T \\propto \\sqrt{k/m}$",
              "feedback": "A heavier mass oscillates more slowly, so $m$ is on top."
            },
            {
              "text": "$T \\propto m/k$",
              "feedback": "The powers come out as one-half."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dimensional-analysis.p-case-spring-3",
          "question": "Dimensional analysis cannot find",
          "options": [
            {
              "text": "whether $T$ depends on $k$",
              "feedback": "It shows how $T$ depends on $k$."
            },
            {
              "text": "the power of $m$",
              "feedback": "Powers are exactly what it finds."
            },
            {
              "text": "the power of $k$",
              "feedback": "This is found by equating powers."
            },
            {
              "text": "the constant $2\\pi$",
              "correct": true,
              "feedback": "Dimensionless constants leave no trace in the dimensions."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dimensional-analysis.p-case-spring-4",
          "question": "If the mass is made four times larger, the period",
          "options": [
            {
              "text": "halves",
              "feedback": "More mass means slower oscillation."
            },
            {
              "text": "becomes four times",
              "feedback": "The period depends on the square root of the mass."
            },
            {
              "text": "stays the same",
              "feedback": "The period depends on the mass."
            },
            {
              "text": "doubles",
              "correct": true,
              "feedback": "$T \\propto \\sqrt m$."
            }
          ]
        }
      ]
    },
    {
      "id": "dimensional-analysis.p-case-convert",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Dimensions also convert a quantity between unit systems. If a quantity has dimensions $[M^aL^bT^c]$, its numerical value changes as $n_2 = n_1(M_1/M_2)^a(L_1/L_2)^b(T_1/T_2)^c$, where $M_1, L_1, T_1$ are the old units and $M_2, L_2, T_2$ the new ones. For example, converting from SI to CGS uses 1 kg = 1000 g and 1 m = 100 cm.",
      "parts": [
        {
          "kind": "mcq",
          "id": "dimensional-analysis.p-case-convert-1",
          "question": "1 joule in ergs (CGS units) is",
          "options": [
            {
              "text": "$10^{-7}$ erg",
              "feedback": "The CGS value is larger, since the erg is smaller."
            },
            {
              "text": "$10^5$ erg",
              "feedback": "That is the newton-to-dyne factor; energy has $L^2$."
            },
            {
              "text": "$10^7$ erg",
              "correct": true,
              "feedback": "$1 \\times 10^3 \\times (10^2)^2 = 10^7$."
            },
            {
              "text": "$10^3$ erg",
              "feedback": "Include the length factor squared."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dimensional-analysis.p-case-convert-2",
          "question": "1 dyne in newtons is",
          "options": [
            {
              "text": "$10^{-7}$ N",
              "feedback": "That is the erg–joule factor."
            },
            {
              "text": "$10^5$ N",
              "feedback": "A dyne is much smaller than a newton."
            },
            {
              "text": "$10^{-5}$ N",
              "correct": true,
              "feedback": "The dyne is the smaller unit."
            },
            {
              "text": "$10^{-3}$ N",
              "feedback": "Include both the mass and length factors."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dimensional-analysis.p-case-convert-3",
          "question": "In a system where the unit of mass is 100 g, of length 10 cm and of time 1 s, the value of 1 N is",
          "options": [
            {
              "text": "1 unit",
              "feedback": "The units differ from SI, so the number changes."
            },
            {
              "text": "10 units",
              "feedback": "Both the mass and length units are a tenth of SI."
            },
            {
              "text": "100 units",
              "correct": true,
              "feedback": "$(1/0.1)(1/0.1) = 100$."
            },
            {
              "text": "0.01 units",
              "feedback": "Smaller units give a larger number."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "dimensional-analysis.p-case-convert-4",
          "question": "Converting $G$ from SI to CGS multiplies its numerical value by",
          "options": [
            {
              "text": "$10^{9}$",
              "feedback": "Remember the $M^{-1}$ term."
            },
            {
              "text": "$10^6$",
              "feedback": "The mass factor contributes $10^{-3}$."
            },
            {
              "text": "$10^{-3}$",
              "feedback": "$G$ goes from $6.67 \\times 10^{-11}$ to $6.67 \\times 10^{-8}$, a larger number."
            },
            {
              "text": "$10^3$",
              "correct": true,
              "feedback": "$(10^3)^{-1}(10^2)^3 = 10^3$."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
