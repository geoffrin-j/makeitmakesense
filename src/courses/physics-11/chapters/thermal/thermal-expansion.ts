import type { Topic } from "../../schema";
import { ar } from "../shared";

export const thermalExpansion: Topic = {
  id: "thermal-expansion",
  title: "Thermal expansion",
  summary: "Railway tracks have gaps, tight jar lids loosen in hot water, and ponds freeze from the top. All thermal expansion.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["The metal lid of a pickle jar is stuck. Your grandmother holds just the lid under hot water for a minute."],
      question: {
        kind: "mcq",
        id: "thermal-expansion.lid",
        question: "Why does this help?",
        options: [
          {
            text: "The metal lid expands more than the glass, so it loosens",
            correct: true,
            feedback: "Yes. Metals expand more than glass for the same temperature rise, so the lid grows away from the jar's thread.",
          },
          { text: "Hot water lubricates the thread", feedback: "Water isn't much of a lubricant. The lid grows slightly when heated." },
          { text: "The jar shrinks in hot water", feedback: "Glass expands too when heated, just much less than metal." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "When a solid warms, its atoms jiggle harder and sit a little further apart on average, so the whole object grows. Different materials grow by different amounts for each degree.",
      ],
    },
    {
      type: "name-it",
      term: "Linear and volume expansion",
      statement:
        "For a small temperature change $\\Delta T$, the fractional change in length is proportional to $\\Delta T$; $\\alpha_l$ is the **coefficient of linear expansion**. Similarly $\\alpha_V$ for volume. For an isotropic solid, $\\alpha_V = 3\\alpha_l$ (and area expansion is $2\\alpha_l$). Unit: K⁻¹.",
      formula: "\\frac{\\Delta l}{l} = \\alpha_l\\,\\Delta T, \\qquad \\frac{\\Delta V}{V} = \\alpha_V\\,\\Delta T",
    },
    {
      type: "derivation",
      title: "Why $\\alpha_l : \\alpha_A : \\alpha_V = 1 : 2 : 3$",
      steps: [
        "Heat a cube of side $l$ by $\\Delta T$. Each side becomes $l(1 + \\alpha_l\\Delta T)$.",
        "New volume: $l^3(1 + \\alpha_l\\Delta T)^3$ $= l^3(1 + 3\\alpha_l\\Delta T$ $+ 3\\alpha_l^2\\Delta T^2$ $+ \\alpha_l^3\\Delta T^3)$.",
        "$\\alpha_l\\Delta T$ is tiny (about $10^{-5}$ per kelvin for metals), so drop its square and cube: $\\Delta V \\approx 3\\alpha_l\\Delta T\\,V$. So $\\alpha_V = 3\\alpha_l$.",
        "For one face, a square: $(1 + \\alpha_l\\Delta T)^2 \\approx 1 + 2\\alpha_l\\Delta T$, so $\\alpha_A = 2\\alpha_l$.",
      ],
      result: "\\alpha_l : \\alpha_A : \\alpha_V = 1 : 2 : 3",
    },
    {
      type: "predict",
      messages: ["A 10 m steel rail warms by 40 °C on a summer day. $\\alpha_{steel} = 1.2 \\times 10^{-5}$ K⁻¹."],
      question: {
        kind: "mcq",
        id: "thermal-expansion.rail",
        question: "How much longer does it get?",
        options: [
          { text: "4.8 mm", correct: true, feedback: "Yes. $\\Delta l = 1.2 \\times 10^{-5} \\times 10 \\times 40 = 4.8 \\times 10^{-3}$ m. That's why rails are laid with small gaps." },
          { text: "4.8 cm", feedback: "Check the powers of ten: $\\alpha l \\Delta T = 4.8 \\times 10^{-3}$ m." },
          { text: "0.48 mm", feedback: "$1.2 \\times 10^{-5} \\times 10 \\times 40 = 4.8 \\times 10^{-3}$ m, which is 4.8 mm." },
        ],
      },
      after: ["If the rail's ends were clamped so it couldn't expand, the supports would compress it instead. The **thermal stress** is $Y\\alpha\\Delta T$: about $10^8$ Pa here, enough to buckle a track."],
    },
    {
      type: "trap",
      messages: ["A copper plate has a round hole drilled in it. You heat the whole plate."],
      question: {
        kind: "mcq",
        id: "thermal-expansion.hole",
        question: "What happens to the hole?",
        options: [
          { text: "It gets bigger", correct: true, feedback: "Yes. Every dimension scales up, including the hole, as if it were made of copper too." },
          { text: "It gets smaller, as the metal expands into it", feedback: "The plate expands outward in all directions; the hole expands as a photo enlargement would." },
          { text: "It stays the same", feedback: "Every length in the plate grows by the same fraction, the hole's diameter included." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Water is odd. Cool it from room temperature and it contracts, as expected, until 4 °C. Below that, it **expands** as it cools. So water is densest at 4 °C.",
        "In winter, surface water at 4 °C sinks. Once the top cools below 4 °C, it stays on top and freezes there. Lakes freeze from the top down, and fish survive in the 4 °C water below.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "thermal-expansion.gas",
        question: "For an ideal gas at constant pressure, $\\alpha_V = 1/T$. At room temperature (300 K), how does it compare with a solid like steel ($\\alpha_V \\approx 3.6 \\times 10^{-5}$ K⁻¹)?",
        options: [
          { text: "About 100 times larger", correct: true, feedback: "Yes. $1/300 = 3.3 \\times 10^{-3}$ K⁻¹: gases expand far more than solids or liquids." },
          { text: "About the same", feedback: "Work out $1/T$ at 300 K: $3.3 \\times 10^{-3}$ K⁻¹." },
          { text: "Smaller", feedback: "Gases expand much more than solids for the same warming." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A brass ring has an inner diameter of 6.230 cm at 27 °C. It must slide onto a steel shaft 6.241 cm across. To what temperature must the ring be heated? ($\\alpha_{brass} = 1.9 \\times 10^{-5}$ K⁻¹)",
      steps: [
        "The diameter must grow by $6.241 - 6.230 = 0.011$ cm.",
        "$\\Delta d = d\\,\\alpha\\,\\Delta T$, so $\\Delta T = \\frac{0.011}{6.230 \\times 1.9 \\times 10^{-5}}$ $\\approx 93$ K.",
        "Add this to the starting temperature: $27 + 93$.",
      ],
      answer: "About 120 °C. Once it cools, the ring grips the shaft tightly.",
    },
    {
      type: "explain-it",
      id: "thermal-expansion.explain-three",
      prompt: "Show that the coefficient of volume expansion of a solid is about three times its coefficient of linear expansion.",
      modelAnswer:
        "Take a cube of side $l$. When heated by $\\Delta T$, each side grows by $\\Delta l = \\alpha_l l\\Delta T$. The new volume is $(l + \\Delta l)^3 \\approx l^3 + 3l^2\\Delta l$, ignoring tiny terms in $(\\Delta l)^2$ and $(\\Delta l)^3$. So $\\Delta V = 3l^2\\Delta l = 3V\\alpha_l\\Delta T$, giving $\\Delta V/V = 3\\alpha_l\\Delta T$, so $\\alpha_V = 3\\alpha_l$.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "thermal-expansion.exam-4c",
          question: "At what temperature is water densest? Why do ponds freeze from the top?",
          modelAnswer: "At 4 °C. Water cooled below 4 °C is less dense, so it stays at the surface and freezes there.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "thermal-expansion.exam-ar-gaps",
          question:
            "**Assertion (A):** Small gaps are left between lengths of railway track.\n**Reason (R):** Steel expands when heated, and a track prevented from expanding develops large thermal stress.",
          options: ar(0, [
            "Correct. The gaps let rails expand freely, avoiding buckling.",
            "R is the reason for the gaps, so it does explain A.",
            "R is true: thermal stress $= Y\\alpha\\Delta T$.",
            "A is true: you hear the gaps as the train goes clackety-clack.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "thermal-expansion.exam-ring",
          question:
            "An iron ring of internal diameter 1.000 m is to be fitted on a wooden wheel of diameter 1.003 m. Both are at 27 °C. To what temperature must the ring be heated? ($\\alpha_{iron} = 1.2 \\times 10^{-5}$ K⁻¹)",
          modelAnswer:
            "$\\Delta d = \\alpha d\\Delta T$: $0.003 = 1.2 \\times 10^{-5} \\times 1.000 \\times \\Delta T$.\n$\\Delta T = 250$ K, so heat it to about $27 + 250 = 277$ °C.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "thermal-expansion.exam-stress",
          question: "A steel rod is clamped rigidly at both ends and warmed by 20 °C. Find the thermal stress. ($Y = 2.0 \\times 10^{11}$ Pa, $\\alpha = 1.2 \\times 10^{-5}$ K⁻¹)",
          options: [
            { text: "$4.8 \\times 10^7$ Pa", correct: true, feedback: "Yes. The prevented strain is $\\alpha\\Delta T = 2.4 \\times 10^{-4}$; stress $= Y \\times$ strain." },
            { text: "$2.4 \\times 10^{-4}$ Pa", feedback: "That's the strain. Multiply by $Y$ to get the stress." },
            { text: "$4.8 \\times 10^5$ Pa", feedback: "Check the powers of ten: $2 \\times 10^{11} \\times 2.4 \\times 10^{-4} = 4.8 \\times 10^7$." },
            { text: "Zero, since the rod doesn't change length", feedback: "Because it can't expand, the clamps push on it: that's the stress." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Thermal expansion", meaning: "The increase in the dimensions of a body when its temperature rises." },
        { term: "Coefficient of linear expansion ($\\alpha_l$)", meaning: "The fractional increase in length per kelvin rise in temperature: $\\alpha_l = \\Delta l/(l\\,\\Delta T)$. Unit K⁻¹." },
        { term: "Coefficient of volume expansion ($\\alpha_V$)", meaning: "The fractional increase in volume per kelvin rise in temperature: $\\alpha_V = \\Delta V/(V\\,\\Delta T)$. Unit K⁻¹." },
        { term: "Anomalous expansion of water", meaning: "Water contracts when heated from 0 °C to 4 °C, so it has its maximum density at 4 °C." },
      ],
      formulas: [
        { tex: "\\frac{\\Delta l}{l} = \\alpha_l\\Delta T,\\quad \\frac{\\Delta V}{V} = \\alpha_V\\Delta T", note: "Linear and volume expansion.", units: "$\\alpha$: K⁻¹" },
        { tex: "\\alpha_V = 3\\alpha_l,\\quad \\alpha_A = 2\\alpha_l", note: "Isotropic solid." },
        { tex: "\\text{thermal stress} = Y\\alpha\\Delta T", note: "When expansion is prevented.", units: "Pa" },
      ],
      points: [
        "Ideal gas: $\\alpha_V = 1/T$, far larger than for solids.",
        "Water is densest at 4 °C, so lakes freeze from the top.",
        "A hole in a plate expands with the plate.",
      ],
      mistakes: [
        "Don't think a hole shrinks on heating.",
        "Don't use $\\alpha_l$ for volume change; use $3\\alpha_l$.",
        "Don't forget water contracts between 0 °C and 4 °C.",
      ],
      examTips: [
        "Derive $\\alpha_V = 3\\alpha_l$ with a cube, dropping small terms.",
        "Railway gaps, loose lids, bimetallic strips: name the effect.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "thermal-expansion.p-rail-gaps",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Small gaps are left between sections of railway track to",
      "options": [
        {
          "text": "make the ride smoother",
          "feedback": "They're for expansion."
        },
        {
          "text": "leave room for the rails to expand in hot weather",
          "correct": true,
          "feedback": "Otherwise they would buckle."
        },
        {
          "text": "let rainwater drain",
          "feedback": "They're for thermal expansion."
        },
        {
          "text": "save steel",
          "feedback": "They prevent buckling."
        }
      ]
    },
    {
      "id": "thermal-expansion.p-rod",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "A steel rod 2 m long is heated through 50 K. Find the increase in its length. Take $\\alpha = 1.2 \\times 10^{-5}$ K⁻¹.",
      "modelAnswer": "The increase in length is $\\Delta L = \\alpha L\\Delta T$.\nSo $\\Delta L = 1.2 \\times 10^{-5} \\times 2 \\times 50 = 1.2 \\times 10^{-3}$ m, which is 1.2 mm."
    },
    {
      "id": "thermal-expansion.p-three-alpha",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Show that for an isotropic solid the coefficient of volume expansion is three times the coefficient of linear expansion.",
      "modelAnswer": "Take a cube of side $l$; when heated through $\\Delta T$, each side becomes $l(1 + \\alpha_l\\Delta T)$.\nSo the volume becomes $l^3(1 + \\alpha_l\\Delta T)^3 \\approx l^3(1 + 3\\alpha_l\\Delta T)$, neglecting the very small squared and cubed terms.\nThe fractional increase in volume is therefore $3\\alpha_l\\Delta T$, so $\\alpha_V = 3\\alpha_l$."
    },
    {
      "id": "thermal-expansion.p-water-stress",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "(a) Describe the anomalous expansion of water and explain how it helps aquatic life in winter. (b) A steel rail is clamped so that it cannot expand. Find the thermal stress produced when it is heated by 30 K, and the force it exerts if its cross-section is 40 cm². Take $Y = 2.0 \\times 10^{11}$ Pa and $\\alpha = 1.2 \\times 10^{-5}$ K⁻¹.",
      "modelAnswer": "(a) Most liquids expand on heating, but water contracts when heated from 0 °C to 4 °C, so it is densest at 4 °C.\nIn winter, the surface water cools and sinks until the whole lake is at 4 °C; below this, colder water stays on top and freezes, and the ice floats and insulates the water below, where fish survive.\n(b) A clamped rail is prevented from expanding by $\\alpha\\Delta T$, so the thermal strain is $\\alpha\\Delta T$ and the stress is $Y\\alpha\\Delta T$.\nThe thermal stress is $2.0 \\times 10^{11} \\times 1.2 \\times 10^{-5} \\times 30 = 7.2 \\times 10^7$ Pa.\nThe force on the clamps is $7.2 \\times 10^7 \\times 40 \\times 10^{-4} \\approx 2.9 \\times 10^5$ N."
    },
    {
      "id": "thermal-expansion.p-ar-lake",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Fish survive in lakes whose surface freezes in winter.\n**Reason (R):** Water is densest at 4 °C, so water at the bottom stays at about 4 °C, and the ice on top insulates it.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R explains A."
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
      "id": "thermal-expansion.p-case-expansion",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "When a solid is heated, its length increases by $\\Delta l = \\alpha l\\Delta T$. For an isotropic solid, area expands with $2\\alpha$ and volume with $3\\alpha$. Steel has $\\alpha = 1.2 \\times 10^{-5}$ K⁻¹ and $Y = 2 \\times 10^{11}$ Pa.",
      "parts": [
        {
          "kind": "mcq",
          "id": "thermal-expansion.p-case-expansion-1",
          "question": "A 10 m steel rail heated by 40 K expands by",
          "options": [
            {
              "text": "0.48 mm",
              "feedback": "= 4.8 × 10⁻³ m."
            },
            {
              "text": "48 mm",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "12 mm",
              "feedback": "Multiply by 40 K."
            },
            {
              "text": "4.8 mm",
              "correct": true,
              "feedback": "$1.2 \\times 10^{-5} \\times 10 \\times 40$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "thermal-expansion.p-case-expansion-2",
          "question": "Its volume increases by the fraction",
          "options": [
            {
              "text": "$4.8 \\times 10^{-4}$",
              "feedback": "That's the linear fraction."
            },
            {
              "text": "$1.44 \\times 10^{-3}$",
              "correct": true,
              "feedback": "$3\\alpha\\Delta T$."
            },
            {
              "text": "$3.6 \\times 10^{-5}$",
              "feedback": "Multiply by ΔT = 40."
            },
            {
              "text": "$9.6 \\times 10^{-4}$",
              "feedback": "Volume uses $3\\alpha$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "thermal-expansion.p-case-expansion-3",
          "question": "If the rail is clamped so it cannot expand, the thermal stress is",
          "options": [
            {
              "text": "$2 \\times 10^{11}$ Pa",
              "feedback": "Multiply Y by the strain."
            },
            {
              "text": "$2.4 \\times 10^6$ Pa",
              "feedback": "Include ΔT = 40."
            },
            {
              "text": "$4.8 \\times 10^{-4}$ Pa",
              "feedback": "That's the strain."
            },
            {
              "text": "$9.6 \\times 10^7$ Pa",
              "correct": true,
              "feedback": "$Y\\alpha\\Delta T$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "thermal-expansion.p-case-expansion-4",
          "question": "A hole in a metal plate, when the plate is heated,",
          "options": [
            {
              "text": "stays the same",
              "feedback": "It expands too."
            },
            {
              "text": "gets larger",
              "correct": true,
              "feedback": "The hole expands like the metal around it."
            },
            {
              "text": "gets smaller",
              "feedback": "Everything scales up."
            },
            {
              "text": "closes up",
              "feedback": "It grows."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
