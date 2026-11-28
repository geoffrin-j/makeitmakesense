import type { Topic } from "../../schema";
import { ar } from "../shared";

export const elasticEnergy: Topic = {
  id: "elastic-energy",
  title: "Elastic potential energy in a stretched wire",
  summary: "Pull back a gulel and the stone flies. The energy was waiting in the stretched rubber.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["You pull back the rubber of a catapult (gulel) and let go. The stone flies off."],
      question: {
        kind: "mcq",
        id: "elastic-energy.gulel",
        question: "Where did the stone's kinetic energy come from?",
        options: [
          {
            text: "Work you did stretching the rubber, stored in it as elastic potential energy",
            correct: true,
            feedback: "Yes. Stretching pulls the molecules apart against their attraction. That work is stored and handed back to the stone.",
          },
          { text: "The rubber's own weight", feedback: "The rubber barely moves up or down. The energy comes from the stretching." },
          { text: "It was created when you let go", feedback: "Energy isn't created. You put it in as work while stretching." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Stretch a wire by $l$. The force isn't constant: it rises from zero, as $F = YA\\,l/L$.",
        "So the work isn't $F \\times l$. Add up $F\\,dl$ as the stretch grows, which is the area under the force–extension line, a triangle.",
      ],
    },
    {
      type: "name-it",
      term: "Elastic potential energy",
      statement:
        "Work done stretching a wire within its elastic limit is stored as elastic potential energy. Per unit volume, it is half stress times strain.",
      formula: "U = \\tfrac{1}{2} F\\,\\Delta L, \\qquad u = \\frac{U}{\\text{volume}} = \\tfrac{1}{2}\\,\\sigma\\,\\varepsilon",
    },
    {
      type: "derivation",
      title: "Elastic energy stored in a stretched wire",
      steps: [
        "A wire of length $L$, cross-section $A$ and Young's modulus $Y$. From $Y = \\frac{FL}{Ax}$, the force needed to hold it stretched by $x$ is $F = \\frac{YAx}{L}$.",
        "Work for a further tiny stretch $dx$: $dW = \\frac{YAx}{L}\\,dx$.",
        "Total work to stretch it by $l$: $W = \\int_0^l \\frac{YAx}{L}\\,dx = \\frac{YAl^2}{2L}$.",
        "Rearrange: $W = \\tfrac12\\,Y\\left(\\frac{l}{L}\\right)^2 AL$. Here $l/L$ is the strain, $Y \\times$ strain is the stress, and $AL$ is the volume. So $W = \\tfrac12$ × stress × strain × volume.",
      ],
      result: "\\begin{gathered}\\frac{W}{\\text{volume}} \\\\ = \\tfrac12 \\times \\text{stress} \\times \\text{strain}\\end{gathered}",
    },
    {
      type: "trap",
      messages: ["A steel wire stretches by 1.0 mm when its load reaches 314 N."],
      question: {
        kind: "mcq",
        id: "elastic-energy.half",
        question: "How much energy is stored in the wire?",
        options: [
          { text: "About 0.16 J", correct: true, feedback: "Yes. $U = \\frac{1}{2}F\\Delta L = \\frac{1}{2} \\times 314 \\times 10^{-3} \\approx 0.16$ J. The force grew from zero, so you use its average." },
          { text: "About 0.31 J", feedback: "That's $F \\times \\Delta L$, as if the full 314 N acted from the start. It built up from zero." },
          { text: "314 J", feedback: "Convert the extension: 1.0 mm $= 10^{-3}$ m." },
        ],
      },
    },
    {
      type: "predict",
      messages: ["In that same wire the stress is $1.0 \\times 10^8$ Pa and the strain $5.0 \\times 10^{-4}$."],
      question: {
        kind: "mcq",
        id: "elastic-energy.density",
        question: "What is the energy stored per cubic metre?",
        options: [
          { text: "$2.5 \\times 10^4$ J m⁻³", correct: true, feedback: "Yes. $u = \\frac{1}{2}\\sigma\\varepsilon = \\frac{1}{2} \\times 10^8 \\times 5 \\times 10^{-4}$. Times the wire's volume, $6.28 \\times 10^{-6}$ m³, gives the 0.16 J again." },
          { text: "$5.0 \\times 10^4$ J m⁻³", feedback: "Don't forget the $\\frac{1}{2}$." },
          { text: "$2.0 \\times 10^{11}$ J m⁻³", feedback: "That's stress/strain, Young's modulus. Energy density is $\\frac{1}{2}$ stress × strain." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A steel wire 3.0 m long with cross-section 1.0 mm² is stretched by 1.5 mm. Find the force needed and the energy stored. ($Y = 2.0 \\times 10^{11}$ Pa)",
      steps: [
        "$F = \\frac{YA\\,\\Delta L}{L} = \\frac{2.0 \\times 10^{11} \\times 1.0 \\times 10^{-6} \\times 1.5 \\times 10^{-3}}{3.0}$ $= 100$ N.",
        "Energy $U = \\tfrac12 F\\Delta L = \\tfrac12 \\times 100 \\times 1.5 \\times 10^{-3}$.",
      ],
      answer: "100 N; 0.075 J.",
    },
    {
      type: "explain-it",
      id: "elastic-energy.explain-half",
      prompt: "Why is the energy stored in a stretched wire $\\frac{1}{2}F\\Delta L$ and not $F\\Delta L$?",
      modelAnswer:
        "Within the elastic limit the stretching force is proportional to the extension, so it rises steadily from zero to its final value $F$. The work done is the area under the force–extension graph, which is a triangle of base $\\Delta L$ and height $F$. Its area is $\\frac{1}{2}F\\Delta L$: in effect, the average force $F/2$ times the extension.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "elastic-energy.exam-density",
          question: "Write the expression for elastic potential energy per unit volume of a stretched wire.",
          modelAnswer: "$u = \\frac{1}{2} \\times \\text{stress} \\times \\text{strain}$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "elastic-energy.exam-ar-work",
          question:
            "**Assertion (A):** Work is done when a wire is stretched.\n**Reason (R):** Stretching is done against the interatomic forces of the wire.",
          options: ar(0, [
            "Correct. The applied force moves its point of application against the restoring interatomic forces.",
            "R is precisely the reason work is needed, so it does explain A.",
            "R is true: the restoring force is interatomic.",
            "A is true: that work is stored as elastic PE.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "elastic-energy.exam-derive",
          question: "Derive the expression for the elastic potential energy stored in a wire of length $L$ and area $A$ stretched by $l$.",
          modelAnswer:
            "At extension $x$, the force is $F = YAx/L$. For a further small stretch $dx$, $dW = F\\,dx = (YA/L)\\,x\\,dx$.\n$W = \\int_0^l (YA/L)\\,x\\,dx$ $= \\frac{1}{2}YAl^2/L$.\nThis equals $\\frac{1}{2}(YAl/L)\\,l = \\frac{1}{2}Fl$, or $\\frac{1}{2} \\times$ stress × strain × volume ($AL$).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "elastic-energy.exam-double",
          question: "The stress in a wire is doubled (still within the proportional limit). The energy stored per unit volume becomes:",
          options: [
            { text: "4 times", correct: true, feedback: "Yes. $u = \\frac{1}{2}\\sigma\\varepsilon = \\sigma^2/(2Y)$; doubling $\\sigma$ also doubles $\\varepsilon$." },
            { text: "2 times", feedback: "The strain doubles too, so the product goes up by 4." },
            { text: "Unchanged", feedback: "More stretch stores more energy: $u \\propto \\sigma^2$." },
            { text: "8 times", feedback: "$u = \\sigma^2/2Y$: square, not cube." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Elastic potential energy", meaning: "The work done in deforming a body, stored as energy in it: $\\tfrac{1}{2}F\\Delta L$ for a stretched wire." },
        { term: "Energy density", meaning: "Elastic energy stored per unit volume: $\\tfrac{1}{2}\\times$ stress $\\times$ strain. Unit J m⁻³." },
      ],
      formulas: [
        { tex: "U = \\tfrac{1}{2}F\\,\\Delta L", note: "Energy stored in a stretched wire.", units: "J" },
        { tex: "u = \\tfrac{1}{2}\\sigma\\varepsilon = \\frac{\\sigma^2}{2Y}", note: "Energy per unit volume.", units: "J m⁻³" },
      ],
      points: [
        "Force rises from 0 to $F$, so the work is the triangle's area, not $F\\Delta L$.",
        "Doubling stress quadruples energy density.",
      ],
      mistakes: [
        "Don't use $F\\Delta L$; the force builds up from zero, so use $\\frac{1}{2}F\\Delta L$.",
        "Don't forget energy density goes as stress squared.",
      ],
      examTips: [
        "Derive $W = \\frac{1}{2}YAl^2/L$ by integrating $F\\,dx$.",
        "Energy density = $\\frac{1}{2}$ × stress × strain.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "elastic-energy.p-density",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The elastic energy stored per unit volume of a stretched wire is",
      "options": [
        {
          "text": "$\\tfrac12 \\times$ stress $\\times$ strain",
          "correct": true,
          "feedback": "Area under the stress–strain line per unit volume."
        },
        {
          "text": "stress ÷ strain",
          "feedback": "That is Young's modulus."
        },
        {
          "text": "stress × strain",
          "feedback": "Don't forget the factor $\\tfrac12$."
        },
        {
          "text": "$\\tfrac12 \\times$ stress ÷ strain",
          "feedback": "Multiply, don't divide."
        }
      ]
    },
    {
      "id": "elastic-energy.p-wire-energy",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A wire stretches 2 mm under a load of 200 N. Find the elastic energy stored. How much is stored if the load is doubled, within the elastic limit?",
      "modelAnswer": "The force rises from zero to 200 N as the wire stretches, so the stored energy is $\\tfrac12 F\\Delta L = \\tfrac12 \\times 200 \\times 0.002 = 0.2$ J.\nDoubling the load doubles both the force and the extension, so the energy becomes four times as large, 0.8 J."
    },
    {
      "id": "elastic-energy.p-derive",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Derive the elastic potential energy stored in a stretched wire, and express it per unit volume.",
      "modelAnswer": "Within the elastic limit the force rises in proportion to the extension, from 0 to $F$, so the work done is the area under the force–extension graph: $W = \\tfrac12 F\\Delta L$.\nThis work is stored as elastic energy; writing $F = $ stress $\\times A$ and $\\Delta L = $ strain $\\times L$ gives $U = \\tfrac12 \\times$ stress $\\times$ strain $\\times AL$.\nSince $AL$ is the volume, the energy per unit volume is $\\tfrac12 \\times$ stress $\\times$ strain $= \\dfrac{\\text{stress}^2}{2Y}$."
    },
    {
      "id": "elastic-energy.p-ar-full-f",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The work done in stretching a wire by $\\Delta L$ with a final load $F$ is $F\\Delta L$.\n**Reason (R):** The force on the wire stays constant at $F$ while it stretches.",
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
          "feedback": "A is false: the force rises from 0 to $F$, so the work is $\\tfrac12 F\\Delta L$."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Both are false: the force rises gradually, giving $\\tfrac12 F\\Delta L$."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "elastic-energy.p-case-energy",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A wire stretches 2 mm under a load of 200 N. The load is increased gradually from zero, staying within the elastic limit.",
      "parts": [
        {
          "kind": "mcq",
          "id": "elastic-energy.p-case-energy-1",
          "question": "The elastic energy stored is",
          "options": [
            {
              "text": "0.1 J",
              "feedback": "½ × 200 × 0.002 = 0.2."
            },
            {
              "text": "0.4 J",
              "feedback": "Use the $\\tfrac12$."
            },
            {
              "text": "400 J",
              "feedback": "Convert mm to m."
            },
            {
              "text": "0.2 J",
              "correct": true,
              "feedback": "$\\tfrac12 \\times 200 \\times 0.002$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "elastic-energy.p-case-energy-2",
          "question": "If the load is doubled, the extension becomes",
          "options": [
            {
              "text": "2 mm",
              "feedback": "Extension ∝ load."
            },
            {
              "text": "8 mm",
              "feedback": "It doubles."
            },
            {
              "text": "4 mm",
              "correct": true,
              "feedback": "Hooke's law."
            },
            {
              "text": "1 mm",
              "feedback": "More load, more extension."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "elastic-energy.p-case-energy-3",
          "question": "…and the energy stored becomes",
          "options": [
            {
              "text": "0.2 J",
              "feedback": "It increases."
            },
            {
              "text": "0.8 J",
              "correct": true,
              "feedback": "Both force and extension double."
            },
            {
              "text": "0.4 J",
              "feedback": "Energy ∝ load², so four times."
            },
            {
              "text": "1.6 J",
              "feedback": "Four times 0.2 J."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "elastic-energy.p-case-energy-4",
          "question": "The energy stored per unit volume depends on stress as",
          "options": [
            {
              "text": "stress × Y / 2",
              "feedback": "$\\varepsilon = \\sigma/Y$."
            },
            {
              "text": "$Y \\times$ stress",
              "feedback": "Use $\\tfrac12\\sigma\\varepsilon$."
            },
            {
              "text": "stress$/2Y$",
              "feedback": "Square the stress."
            },
            {
              "text": "stress$^2/2Y$",
              "correct": true,
              "feedback": "$\\tfrac12 \\sigma\\varepsilon = \\sigma^2/2Y$."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
