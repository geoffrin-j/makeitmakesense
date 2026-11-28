import type { Topic } from "../../schema";
import { ar } from "../shared";

export const dimensions: Topic = {
  id: "dimensions",
  title: "Dimensions of physical quantities",
  summary: "Speed, average velocity and change in velocity are different ideas, but they're made of the same stuff.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "An autorickshaw's speed, its average velocity over a trip, and the change in its velocity when it brakes: three different ideas.",
      ],
      question: {
        kind: "mcq",
        id: "dimensions.same-kind",
        question: "What do all three have in common?",
        options: [
          {
            text: "They're all a length divided by a time",
            correct: true,
            feedback: "Yes. Whatever their values, they're all built the same way from base quantities: length ÷ time.",
          },
          { text: "They always have the same value", feedback: "Their values can be completely different. What they share is how they're built: length ÷ time." },
          { text: "Nothing: they're different quantities", feedback: "They mean different things, but each is still a length divided by a time. That shared make-up is what we're after." },
        ],
      },
      after: [
        "That make-up is called a quantity's **dimensions**. In mechanics, everything is built from three: mass [M], length [L] and time [T].",
      ],
    },
    {
      type: "chat",
      messages: [
        "Volume is length × length × length, so its dimensions are $[L^3]$. It has zero dimensions in mass and time: $[M^0 L^3 T^0]$.",
        "Square brackets mean \"the dimensions of\". Values and units don't appear, only the powers.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "dimensions.force",
        question: "Force = mass × acceleration. What are its dimensions?",
        options: [
          { text: "$[M L T^{-2}]$", correct: true, feedback: "Yes. Acceleration is $[L T^{-2}]$; multiply by $[M]$." },
          { text: "$[M L T^{-1}]$", feedback: "That's mass × velocity (momentum). Acceleration has $T^{-2}$." },
          { text: "$[M L^2 T^{-2}]$", feedback: "That's force × distance, i.e. work or energy." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Dimensional formula and dimensional equation",
      statement:
        "The **dimensions** of a quantity are the powers to which the base quantities are raised to represent it. The expression showing them, like $[M L T^{-2}]$ for force, is its **dimensional formula**. Writing $[F] = [M L T^{-2}]$ is a **dimensional equation**.",
    },
    {
      type: "chat",
      messages: [
        "Build new ones step by step. Work = force × distance: $[M L^2 T^{-2}]$. Pressure = force ÷ area: $[M L^{-1} T^{-2}]$. Density = mass ÷ volume: $[M L^{-3}]$.",
        "Ratios of two similar quantities, like angle (length ÷ length), strain or refractive index, have **no dimensions** at all.",
      ],
    },
    {
      type: "trap",
      messages: ["Torque is force × perpendicular distance. Work is force × distance moved."],
      question: {
        kind: "mcq",
        id: "dimensions.torque",
        question: "Do torque and work have the same dimensions?",
        options: [
          {
            text: "Yes, both are $[M L^2 T^{-2}]$",
            correct: true,
            feedback: "Yes. But they're different physical quantities. Same dimensions doesn't mean same quantity.",
          },
          {
            text: "No, because they're different quantities",
            feedback: "They are different quantities, but both are force × length, so their dimensions match: $[M L^2 T^{-2}]$.",
          },
        ],
      },
    },
    {
      type: "predict",
      messages: ["Newton's law of gravitation: $F = G\\dfrac{m_1 m_2}{r^2}$. Rearranged, $G = \\dfrac{F r^2}{m_1 m_2}$."],
      question: {
        kind: "mcq",
        id: "dimensions.big-g",
        question: "What are the dimensions of $G$?",
        options: [
          { text: "$[M^{-1} L^3 T^{-2}]$", correct: true, feedback: "Yes. $[M L T^{-2}][L^2] \\div [M^2] = [M^{-1} L^3 T^{-2}]$." },
          { text: "$[M L^3 T^{-2}]$", feedback: "Two masses are in the denominator, so mass ends up with power $1 - 2 = -1$." },
          { text: "It has no dimensions; it's a constant", feedback: "Some constants are pure numbers, but $G$ is not. It has dimensions, and units N m² kg⁻²." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A particle's position is $x = at + bt^2$, with $x$ in metres and $t$ in seconds. Find the dimensions and SI units of $a$ and $b$.",
      steps: [
        "Every term must be a length, $[L]$.",
        "$[at] = [L]$, so $[a] = [LT^{-1}]$: a velocity, unit m s⁻¹.",
        "$[bt^2] = [L]$, so $[b] = [LT^{-2}]$: an acceleration, unit m s⁻².",
      ],
      answer: "$[a] = [LT^{-1}]$ (m s⁻¹), $[b] = [LT^{-2}]$ (m s⁻²).",
    },
    {
      type: "explain-it",
      id: "dimensions.explain-momentum-impulse",
      prompt: "Show that momentum and impulse (force × time) have the same dimensions.",
      modelAnswer:
        "Momentum = mass × velocity, so its dimensions are $[M][L T^{-1}] = [M L T^{-1}]$. Impulse = force × time = $[M L T^{-2}][T] = [M L T^{-1}]$. Both are $[M L T^{-1}]$, so they have the same dimensions (which is why impulse equals change in momentum).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "dimensions.exam-pressure",
          question: "Write the dimensional formula of pressure.",
          modelAnswer: "Pressure = force ÷ area = $[M L T^{-2}] / [L^2] = [M L^{-1} T^{-2}]$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "dimensions.exam-ar-torque",
          question:
            "**Assertion (A):** Work and torque have the same dimensions.\n**Reason (R):** Quantities with the same dimensions are the same physical quantity.",
          options: ar(2, [
            "R is false: torque and work share dimensions but are different quantities.",
            "R is false. Same dimensions doesn't make two quantities the same.",
            "Correct. Both are $[M L^2 T^{-2}]$, but they remain different quantities.",
            "A is true: both are force × length.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "dimensions.exam-list",
          question: "Write the dimensional formulae of (a) acceleration (b) kinetic energy (c) density (d) strain.",
          modelAnswer:
            "(a) $[M^0 L T^{-2}]$ (b) $[M L^2 T^{-2}]$ (c) $[M L^{-3} T^0]$ (d) dimensionless, $[M^0 L^0 T^0]$ (it's a ratio of two lengths).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "dimensions.exam-planck",
          question: "Energy of a photon is $E = h\\nu$, where $\\nu$ is frequency. Which quantity has the same dimensions as Planck's constant $h$?",
          options: [
            { text: "Angular momentum", correct: true, feedback: "Yes. $[h] = [M L^2 T^{-2}] / [T^{-1}] = [M L^2 T^{-1}]$, the same as $mvr$." },
            { text: "Energy", feedback: "Dividing by frequency adds a power of $T$: $[M L^2 T^{-1}]$, not $[M L^2 T^{-2}]$." },
            { text: "Linear momentum", feedback: "Momentum is $[M L T^{-1}]$; $h$ has $L^2$." },
            { text: "Power", feedback: "Power is $[M L^2 T^{-3}]$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Dimensions", meaning: "The powers to which base quantities are raised to represent a physical quantity." },
        { term: "Dimensional formula", meaning: "The expression of a quantity in terms of [M], [L], [T] etc., e.g. force $[MLT^{-2}]$." },
      ],
      formulas: [
        { tex: "[F] = [MLT^{-2}],\\quad [E] = [ML^2T^{-2}],\\quad [P] = [ML^{-1}T^{-2}]", note: "Force, energy (work), pressure (also stress)." },
        { tex: "[G] = [M^{-1}L^3T^{-2}],\\quad [h] = [ML^2T^{-1}]", note: "Gravitational constant, Planck's constant (same as angular momentum).", units: "$G$: N m² kg⁻²; $h$: J s" },
      ],
      points: [
        "Pure numbers, angles and ratios (strain, refractive index) are dimensionless.",
        "Quantities with the same dimensions: work, energy and torque; pressure and stress; impulse and momentum.",
        "Dimensions say nothing about whether a quantity is a vector.",
      ],
      mistakes: [
        "Don't conclude two quantities are the same because their dimensions match (torque and work).",
        "Don't give dimensions to angles, strain or refractive index: they're dimensionless.",
        "Don't confuse $[M]$ (mass) with metre.",
      ],
      examTips: [
        "Build a dimensional formula from a defining equation (e.g. pressure = force/area).",
        "Same dimensions doesn't mean same physical quantity (torque vs work).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "dimensions.p-pressure",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The dimensional formula of pressure is",
      "options": [
        {
          "text": "$[ML^{2}T^{-2}]$",
          "feedback": "That is work or energy."
        },
        {
          "text": "$[ML^{-2}T^{-2}]$",
          "feedback": "Check the length power: $L^1/L^2 = L^{-1}$."
        },
        {
          "text": "$[ML^{-1}T^{-2}]$",
          "correct": true,
          "feedback": "$[MLT^{-2}]/[L^2] = [ML^{-1}T^{-2}]$."
        },
        {
          "text": "$[MLT^{-2}]$",
          "feedback": "That is force. Pressure is force per unit area, so divide by $[L^2]$."
        }
      ]
    },
    {
      "id": "dimensions.p-units-no-dims",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which quantity has a unit but no dimensions?",
      "options": [
        {
          "text": "Force",
          "feedback": "Force has dimensions $[MLT^{-2}]$."
        },
        {
          "text": "Density",
          "feedback": "Density has dimensions $[ML^{-3}]$."
        },
        {
          "text": "Velocity",
          "feedback": "Velocity has dimensions $[LT^{-1}]$."
        },
        {
          "text": "Plane angle",
          "correct": true,
          "feedback": "Its unit is the radian, but it is arc ÷ radius, so it has no dimensions."
        }
      ]
    },
    {
      "id": "dimensions.p-define-fpw",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What are the dimensions of a physical quantity? Write the dimensional formulae of force, work and power.",
      "modelAnswer": "The dimensions of a quantity are the powers to which the base quantities must be raised to represent it.\nForce $= ma$: $[MLT^{-2}]$.\nWork $=$ force × distance: $[ML^2T^{-2}]$.\nPower $=$ work/time: $[ML^2T^{-3}]$."
    },
    {
      "id": "dimensions.p-ar-angle",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Plane angle is a dimensionless quantity.\n**Reason (R):** The SI unit of plane angle is the radian.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A. Being a ratio of lengths is what makes it dimensionless."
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
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "dimensions.p-ar-work-torque",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Work and torque have the same dimensions, so they are the same physical quantity.\n**Reason (R):** Quantities with the same dimensions always represent the same physical quantity.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both statements are false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "Neither is true: work and torque share $[ML^2T^{-2}]$ but are different quantities."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: same dimensions don't make them the same quantity (work is a scalar, torque a vector)."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: equal dimensions don't mean equal quantities."
        }
      ],
      "form": "assertion-reason"
    },
  ],
  // practice-bank:end
};
