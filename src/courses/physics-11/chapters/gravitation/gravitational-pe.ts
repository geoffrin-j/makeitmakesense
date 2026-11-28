import type { Topic } from "../../schema";
import { ar } from "../shared";

export const gravitationalPe: Topic = {
  id: "gravitational-pe",
  title: "Gravitational potential energy",
  summary: "Why the energy of something sitting on the ground is less than zero.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "You know $mgh$ from Class 9: lift a mass $m$ by a height $h$ and it gains energy $mgh$.",
        "Now lift a 1 kg bag of rice to a height of 6400 km, one full Earth radius. $mgh$ gives $1 \\times 9.8 \\times 6.4 \\times 10^6 \\approx 6.3 \\times 10^7$ J.",
      ],
      question: {
        kind: "mcq",
        id: "gravitational-pe.mgh-far",
        question: "Is that the right answer?",
        options: [
          {
            text: "Yes, $mgh$ always works",
            feedback:
              "$mgh$ assumes $g$ stays 9.8 m s⁻² the whole way up. At 6400 km up, $g$ has dropped to a quarter.",
          },
          {
            text: "No, it's too much",
            correct: true,
            feedback: "Yes. The pull weakens on the way up, so lifting the bag takes less work than $mgh$ says.",
          },
          {
            text: "No, it's too little",
            feedback: "Gravity gets weaker as you go up, not stronger. So the real work needed is less.",
          },
        ],
      },
      after: [
        "The real answer is about $3.1 \\times 10^7$ J, half of what $mgh$ said.",
        "So for big distances we need a better formula for potential energy.",
      ],
    },
    {
      type: "chat",
      messages: [
        "First, a choice. Potential energy only has meaning as a **difference** between two places, so we're free to pick where it's zero. For gravity, the natural choice is **infinitely far away**, where the Earth's pull has faded to nothing.",
      ],
    },
    {
      type: "predict",
      messages: [
        "To carry a bag from the Earth's surface out to infinity, you have to keep pulling against gravity. You do positive work, so the bag gains energy. And at infinity its potential energy is zero.",
      ],
      question: {
        kind: "mcq",
        id: "gravitational-pe.sign",
        question: "So what's its potential energy on the Earth's surface?",
        options: [
          {
            text: "Positive",
            feedback: "If it gains energy on the way out and ends at zero, it must have started **below** zero.",
          },
          {
            text: "Zero",
            feedback: "Zero is at infinity. You had to add energy to get there, so the surface must be lower.",
          },
          {
            text: "Negative",
            correct: true,
            feedback: "Yes. It gains energy on the way up and ends at zero, so it started below zero.",
          },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Doing the calculus gives the work needed to go from distance $r$ (measured from the centre) out to infinity: exactly $GMm/r$.",
        "So the potential energy at distance $r$ is minus that. The closer you are, the more negative it gets: you're deeper in the Earth's \"well\".",
      ],
    },
    {
      type: "name-it",
      intro: "This is the formula that replaces $mgh$ when distances get large.",
      term: "Gravitational potential energy",
      statement:
        "The gravitational potential energy of two masses $M$ and $m$ a distance $r$ apart, taking it as zero when they're infinitely far apart. The **gravitational potential** at a point is the potential energy per unit mass there: $V = -GM/r$.",
      formula: "U = -\\dfrac{GMm}{r}",
    },
    {
      type: "derivation",
      title: "Gravitational potential energy $-GMm/r$",
      steps: [
        "The PE at distance $r$ is the work needed to bring the mass in from infinity (where PE is zero) without speeding it up.",
        "Take outward as positive. At distance $x$ we must pull outward with $\\frac{GMm}{x^2}$ while the mass moves inward.",
        "Work done by us: $W = \\int_\\infty^r \\frac{GMm}{x^2}\\,dx = \\left[-\\frac{GMm}{x}\\right]_\\infty^r = -\\frac{GMm}{r}$.",
        "This is stored as PE. It's negative because the masses are bound, and it rises towards zero as $r$ grows.",
      ],
      result: "U = -\\frac{GMm}{r}",
    },
    {
      type: "trap",
      messages: [
        "So is $mgh$ wrong? Lift a ball from the surface by a small height $h$, much smaller than $R_E$.",
      ],
      question: {
        kind: "mcq",
        id: "gravitational-pe.small-h",
        question: "What is the change in its potential energy?",
        options: [
          {
            text: "$-GMm/h$",
            feedback: "$r$ in the formula is the distance from the Earth's **centre**, not the height above the ground.",
          },
          {
            text: "Approximately $mgh$",
            correct: true,
            feedback: "Yes. For small heights, the new formula gives back $mgh$.",
          },
          {
            text: "Zero, since $U$ is negative at both places",
            feedback: "Both values are negative, but they're not equal. The higher one is less negative, so $U$ has gone up.",
          },
        ],
      },
      after: [
        "$\\Delta U = GMm\\left(\\frac{1}{R_E} - \\frac{1}{R_E + h}\\right) = \\frac{GMm\\,h}{R_E(R_E + h)}$. When $h \\ll R_E$, this is $\\frac{GMm}{R_E^2}h = mgh$.",
        "So $mgh$ isn't wrong. It's the short-distance version.",
      ],
    },
    {
      type: "chat",
      messages: [
        "One more thing. With more than two masses, add up the $-Gm_1m_2/r$ terms for **every pair**.",
        "Three masses means three pairs. Four masses means six pairs. Don't miss the diagonals.",
      ],
    },
    {
      type: "worked",
      problem: "How much energy is needed to lift a 100 kg satellite from the Earth's surface to a height equal to the Earth's radius? ($g = 9.8$ m s⁻², $R_E = 6.4 \\times 10^6$ m)",
      steps: [
        "Start at $r = R_E$, end at $r = 2R_E$. $\\Delta U = -\\frac{GMm}{2R_E} - \\left(-\\frac{GMm}{R_E}\\right) = \\frac{GMm}{2R_E}$.",
        "Use $GM = gR_E^2$: $\\Delta U = \\tfrac12 mgR_E$.",
        "$= \\tfrac12 \\times 100 \\times 9.8 \\times 6.4 \\times 10^6$. ($mgh$ would have given twice this.)",
      ],
      answer: "About $3.1 \\times 10^9$ J.",
    },
    {
      type: "explain-it",
      id: "gravitational-pe.explain-negative",
      prompt: "Explain why the gravitational potential energy of a body near the Earth is negative.",
      modelAnswer:
        "We take the potential energy to be zero when the body is infinitely far away. Gravity is attractive, so to move the body from near the Earth out to infinity we must do positive work against it, which increases its potential energy up to zero. So it must have started below zero: U = −GMm/r.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "gravitational-pe.exam-infinity",
          question: "What is the gravitational potential energy of a body at infinity?",
          modelAnswer: "Zero. This is the standard choice of reference point.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "gravitational-pe.exam-ar-negative",
          question:
            "**Assertion (A):** The gravitational potential energy of a body near the Earth is negative.\n**Reason (R):** Gravity is attractive, so positive work must be done to take the body to infinity, where its potential energy is taken as zero.",
          options: ar(0, [
            "Correct. Energy rises to zero on the way out, so it started negative.",
            "R is the explanation: gaining energy to reach zero means starting below zero.",
            "R is true. Pulling against an attractive force means doing positive work.",
            "A is true: with zero at infinity, $U = -GMm/r$ is negative.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "gravitational-pe.exam-raise-r",
          question:
            "Find the increase in potential energy when a 2 kg mass is raised from the Earth's surface to a height equal to the Earth's radius. ($g = 9.8$ m s⁻², $R_E = 6.4 \\times 10^6$ m)",
          modelAnswer:
            "$\\Delta U = GMm\\left(\\frac{1}{R} - \\frac{1}{2R}\\right) = \\frac{GMm}{2R} = \\frac{mgR}{2}$, using $GM = gR^2$.\n$= \\frac{2 \\times 9.8 \\times 6.4 \\times 10^6}{2} \\approx 6.3 \\times 10^7$ J.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "gravitational-pe.exam-square",
          question:
            "Four equal masses $m$ sit at the corners of a square of side $l$. The total gravitational potential energy of the system is:",
          options: [
            {
              text: "$-\\dfrac{4Gm^2}{l}$",
              feedback: "That counts the four sides only. There are six pairs: don't forget the two diagonals.",
            },
            {
              text: "$-\\left(4 + \\sqrt{2}\\right)\\dfrac{Gm^2}{l}$",
              correct: true,
              feedback: "Yes. Four sides give $-4Gm^2/l$. Two diagonals of length $\\sqrt{2}\\,l$ give $-2Gm^2/(\\sqrt{2}\\,l) = -\\sqrt{2}\\,Gm^2/l$.",
            },
            {
              text: "$-\\left(4 + \\dfrac{1}{\\sqrt{2}}\\right)\\dfrac{Gm^2}{l}$",
              feedback: "That counts only one diagonal. A square has two.",
            },
            {
              text: "$-\\left(4 + 2\\sqrt{2}\\right)\\dfrac{Gm^2}{l}$",
              feedback: "Check the diagonal length. It's $\\sqrt{2}\\,l$ (the full diagonal), not $l/\\sqrt{2}$.",
            },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Gravitational potential energy", meaning: "The work done by an external agent in bringing a body from infinity to a point in a gravitational field without acceleration; it is negative because gravity attracts." },
        { term: "Gravitational potential", meaning: "The gravitational potential energy per unit mass at a point: $-GM/r$. Unit J kg⁻¹." },
      ],
      formulas: [
        { tex: "V = -\\frac{GMm}{r}", note: "Gravitational PE (zero at infinity).", units: "J" },
        { tex: "\\Delta V \\approx mgh", note: "Near the surface, $h \\ll R$.", units: "J" },
      ],
      points: [
        "PE is negative: work must be done to separate the masses to infinity.",
        "Gravitational potential = PE per unit mass: $-GM/r$.",
      ],
      mistakes: [
        "Don't drop the minus sign in $-GMm/r$.",
      ],
      examTips: [
        "Use the full formula for large heights.",
        "Keep the minus sign; changes in PE matter.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "gravitational-pe.p-why-negative",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Write the gravitational potential energy of a mass $m$ at distance $r$ from a mass $M$. Why is it negative?",
      "modelAnswer": "The gravitational potential energy is $U = -\\dfrac{GMm}{r}$, taking it to be zero at infinity.\nIt is negative because gravity is attractive: work must be done on the mass to pull it away to infinity, where its energy is zero."
    },
    {
      "id": "gravitational-pe.p-lift-to-r",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How much energy is needed to raise a 100 kg body from the Earth's surface to a height equal to the Earth's radius? Why can't you use $mgh$ here? Take $g = 9.8$ m s⁻² and $R = 6.4 \\times 10^6$ m.",
      "modelAnswer": "The energy needed is the change in potential energy: $\\Delta U = -\\dfrac{GMm}{2R} + \\dfrac{GMm}{R} = \\dfrac{GMm}{2R} = \\dfrac{mgR}{2}$.\nSubstituting the values gives $\\Delta U = 100 \\times 9.8 \\times 6.4 \\times 10^6/2 \\approx 3.1 \\times 10^9$ J.\nThe formula $mgh$ assumes $g$ is constant, but $g$ falls to a quarter at this height, so $mgh$ would give twice the correct answer."
    },
    {
      "id": "gravitational-pe.p-ar-positive",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The gravitational potential energy of two masses is positive.\n**Reason (R):** Gravitational potential energy is taken as zero at infinity, and gravity is repulsive.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: gravity is attractive, so the energy is negative."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: gravity attracts, so the potential energy is negative at any finite distance."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "gravitational-pe.p-case-gpe",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The gravitational potential energy of a mass $m$ at distance $r$ from the Earth's centre is $U = -GMm/r$, zero at infinity. Near the surface, changes in it are approximately $mgh$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "gravitational-pe.p-case-gpe-1",
          "question": "The energy to lift 100 kg from the surface to a height $R$ is",
          "options": [
            {
              "text": "$mgR/4$",
              "feedback": "Compute the difference in $U$."
            },
            {
              "text": "$mgR/2$",
              "correct": true,
              "feedback": "$GMm/R - GMm/2R$."
            },
            {
              "text": "$mgR$",
              "feedback": "That assumes $g$ is constant."
            },
            {
              "text": "$2mgR$",
              "feedback": "It's half $mgR$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gravitational-pe.p-case-gpe-2",
          "question": "The formula $mgh$ is accurate only when",
          "options": [
            {
              "text": "$h \\ll R$",
              "correct": true,
              "feedback": "Then $g$ is nearly constant."
            },
            {
              "text": "$h$ is very large",
              "feedback": "It fails at large heights."
            },
            {
              "text": "$h = R$",
              "feedback": "$g$ changes a lot then."
            },
            {
              "text": "always",
              "feedback": "Only for small heights."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gravitational-pe.p-case-gpe-3",
          "question": "The potential energy at infinity is",
          "options": [
            {
              "text": "negative",
              "feedback": "It's zero."
            },
            {
              "text": "$mgR$",
              "feedback": "It's zero by definition."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "That's the reference."
            },
            {
              "text": "infinite",
              "feedback": "It's chosen to be zero."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gravitational-pe.p-case-gpe-4",
          "question": "Potential energy at the surface is negative because",
          "options": [
            {
              "text": "work must be done to pull the mass away to infinity, where U = 0",
              "correct": true,
              "feedback": "Gravity is attractive."
            },
            {
              "text": "$g$ is negative",
              "feedback": "It's about the reference at infinity."
            },
            {
              "text": "the mass is below the ground",
              "feedback": "The sign comes from attraction."
            },
            {
              "text": "gravity is repulsive",
              "feedback": "Gravity attracts."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
