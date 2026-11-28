import type { Topic } from "../../schema";

export const squaresEnding5: Topic = {
  id: "squares-ending-5",
  title: "Squaring numbers ending in 5",
  summary: "Any number ending in 5 squares to: (front digits × the next number), then 25.",
  minutes: 8,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "The idea",
          text: "Look at the pattern: 15² = 225, 25² = 625, 35² = 1225, 45² = 2025. Every square ends in **25**, and the front part is the front digit times the **next** number: 1 × 2 = 2, 2 × 3 = 6, 3 × 4 = 12, 4 × 5 = 20."
        },
        {
          heading: "Method",
          text: "**See it first: a square garden 65 m on each side has area 65² = 4225 m², because 6 × 7 = 42, then 25.** Here's how that works, step by step.\n1. **Cover the 5; what's left is n.** *Here:* 65 → n = 6.\n2. **Multiply n by the next number, n + 1.** *Here:* 6 × 7 = 42.\n3. **Write 25 after it.** *Here:* 42 then 25 gives **4225 m²**."
        },
        {
          heading: "Why it works",
          text: "A number ending in 5 is 10n + 5. Squaring: (10n + 5)² = 100n² + 100n + 25 = 100n(n + 1) + 25. The 100n(n + 1) part is n(n + 1) followed by two zeros, and the 25 fills those two places.\nBecause it's proved for every n, it works for 105² = 11025 (10 × 11 = 110) too."
        },
        {
          heading: "Trick: decimals and halves",
          text: "The same rule works when the number ends in .5.\n1. Ignore the .5 and call the whole-number part n.\n2. Work out n × (n + 1).\n3. Write **.25** after it.\n**Example: 6.5².** 6 × 7 = 42, so **42.25**.\n**Example: 0.35².** 35² = 1225; 0.35 has two decimal places, so its square has four: **0.1225**.",
          tone: "tip"
        },
        {
          heading: "Trick: the neighbours of a square you know",
          text: "Going from one square to the next square up, you add **the two numbers themselves**: (n + 1)² = n² + n + (n + 1).\n**Example: 66², using 65² = 4225.**\n- 66² = 4225 + 65 + 66 = 4225 + 131 = **4356**\nGoing down, subtract the two numbers instead.\n**Example: 64², using 65² = 4225.**\n- 64² = 4225 − 65 − 64 = 4225 − 129 = **4096**\nWhy it works: 66² − 65² = (66 − 65)(66 + 65) = 1 × 131.",
          tone: "tip"
        },
        {
          heading: "Traps",
          text: "- **Using n × n:** 65² is not 3625; use 6 × 7.\n- **Losing place value:** 95² = 9025 (90 then 25), not 925. Size check: just under 100² = 10 000.",
          tone: "mistake"
        },
        {
          heading: "85² and 115²",
          text: "85: 8 × 9 = 72 → **7225**. Check: between 80² = 6400 and 90² = 8100. ✓\n115: 11 × 12 = 132 → **13225**. Check: between 110² = 12100 and 120² = 14400. ✓",
          tone: "example"
        }
      ]
    },
    {
      type: "part",
      title: "Try it",
      intro: "3 questions on this method. Each one explains itself after you answer."
    },
    {
      type: "try",
      question: {
        kind: "typed",
        id: "squares-ending-5.try-squares",
        question: "Square each number.",
        fields: [
          {
            label: "55²",
            answers: [
              "3025"
            ],
            format: "number"
          },
          {
            label: "75²",
            answers: [
              "5625"
            ],
            format: "number"
          },
          {
            label: "125²",
            answers: [
              "15625"
            ],
            format: "number"
          }
        ],
        explanation: "**55²:** cover the 5, leaving 5. 5 × 6 = 30. Write 25 after it: **3025**.\n**75²:** cover the 5, leaving 7. 7 × 8 = 56. Write 25 after it: **5625**.\n**125²:** cover the 5, leaving 12. 12 × 13 = 156. Write 25 after it: **15625**."
      }
    },
    {
      type: "try",
      question: {
        kind: "mcq",
        id: "squares-ending-5.try-decimal",
        question: "4.5² is",
        options: [
          {
            text: "20.25",
            correct: true,
            feedback: "Yes. 4 × 5 = 20, then .25."
          },
          {
            text: "16.25",
            feedback: "Use 4 × 5, not 4 × 4."
          },
          {
            text: "202.5",
            feedback: "4.5² is between 16 and 25."
          },
          {
            text: "2.025",
            feedback: "4.5² is between 16 and 25."
          }
        ]
      }
    },
    {
      type: "try",
      question: {
        kind: "typed",
        id: "squares-ending-5.try-neighbour",
        question: "You know 35² = 1225. Use the neighbours trick to find 36².",
        fields: [
          {
            label: "36²",
            answers: [
              "1296"
            ],
            format: "number"
          }
        ],
        explanation: "Going up one square, add the two numbers themselves.\nStep 1: start from 35² = 1225\nStep 2: add 35 and 36: 35 + 36 = 71\nStep 3: 1225 + 71 = **1296**"
      }
    },
    {
      type: "part",
      title: "Practise against the clock",
      intro: "Warm up with the drill (slow answers come back until they're quick), then try a timed set."
    },
    {
      type: "visual",
      visual: "drill-fives",
      caption: "Warm-up drill: one question at a time, with the quick route for any you miss. Hide the clock if it makes you tense."
    },
    {
      type: "visual",
      visual: "timed-fives",
      caption: "Timed set: answer them all before the time runs out. Everything is marked at the end, with the quick route for each one you missed."
    },
    {
      type: "cheatsheet",
      formulas: [
        {
          tex: "(10n + 5)^2 = 100\\,n(n + 1) + 25",
          note: "n × (n + 1), then 25."
        }
      ],
      points: [
        "15² 225, 25² 625, 35² 1225, 45² 2025, 55² 3025, 65² 4225, 75² 5625, 85² 7225, 95² 9025.",
        "Decimals: 6.5² = 42.25."
      ],
      mistakes: [
        "Don't use n × n."
      ]
    }
  ],
  // practice-bank:start
  practice: [
    {
      "id": "squares-ending-5.p-fives-e",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "Square each number using n × (n + 1), then 25.",
      "fields": [
        {
          "answers": [
            "1225"
          ],
          "format": "number",
          "label": "35²"
        },
        {
          "answers": [
            "7225"
          ],
          "format": "number",
          "label": "85²"
        }
      ],
      "explanation": "**35²:** cover the 5, leaving 3. 3 × 4 = 12. Write 25 after it: **1225**.\n**85²:** cover the 5, leaving 8. 8 × 9 = 72. Write 25 after it: **7225**.",
      "form": "calculation"
    },
    {
      "id": "squares-ending-5.p-fives-d",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Square each number.",
      "fields": [
        {
          "answers": [
            "11025"
          ],
          "format": "number",
          "label": "105²"
        },
        {
          "answers": [
            "42.25"
          ],
          "format": "number",
          "label": "6.5²"
        }
      ],
      "explanation": "**105²:** cover the 5, leaving 10. 10 × 11 = 110. Write 25 after it: **11025**.\n**6.5²:** ignore the .5, leaving 6. 6 × 7 = 42. Write .25 after it: **42.25**.",
      "form": "calculation"
    },
    {
      "id": "squares-ending-5.p-explain-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Prove that every number ending in 5 has a square ending in 25, and say what the digits in front are.",
      "modelAnswer": "Write the number as 10n + 5, where n is a whole number.\nThen (10n + 5)² = 100n² + 100n + 25 = 100n(n + 1) + 25.\n100n(n + 1) is a multiple of 100, so the last two digits are 25, and the digits in front are n(n + 1).",
      "form": "short"
    },
  ],
  // practice-bank:end
};
