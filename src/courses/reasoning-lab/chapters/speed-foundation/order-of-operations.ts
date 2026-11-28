import type { Topic } from "../../schema";

export const orderOfOperations: Topic = {
  id: "order-of-operations",
  title: "Order of operations (BODMAS)",
  summary: "Brackets, powers, then × and ÷ left to right, then + and − left to right.",
  minutes: 10,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "The idea",
          text: "When an expression has several operations, the order changes the answer, so everyone agrees on one order. In later phases a small expression like this sits inside a bigger problem, and hesitating over \"which comes first?\" breaks your concentration. The order has to be automatic."
        },
        {
          heading: "The four levels",
          text: "**See it first: 18 + 4 × (9 − 2) − 3² = 18 + 4 × 7 − 9 = 18 + 28 − 9 = 37.** Here's how that works, level by level.\n1. **Brackets, completely.** *Here:* 9 − 2 = 7, giving 18 + 4 × 7 − 3².\n2. **Orders: powers and roots.** *Here:* 3² = 9, giving 18 + 4 × 7 − 9.\n3. **Division and multiplication: one level, left to right.** *Here:* 4 × 7 = 28, giving 18 + 28 − 9.\n4. **Addition and subtraction: one level, left to right.** *Here:* 18 + 28 = 46, then 46 − 9 = **37**."
        },
        {
          heading: "Trick: rewrite after every level",
          text: "Don't try to hold the whole expression in your head. After each level, write the shorter expression on a new line.\n**Example: 30 − 4 × 5 + 8 ÷ 2.**\n- No brackets or powers.\n- × and ÷, left to right: 4 × 5 = 20, then 8 ÷ 2 = 4. New line: 30 − 20 + 4\n- + and −, left to right: 30 − 20 = 10, then 10 + 4 = **14**\nIt feels slow at first, but it removes nearly every slip, and soon the order becomes automatic.",
          tone: "tip"
        },
        {
          heading: "Trick: where a power belongs",
          text: "A power belongs only to the number or bracket **directly before it**.\n- 2 × 3² means 2 × 9 = **18**\n- (2 × 3)² means 6² = **36**\n- −3² is −(3²) = −9, but (−3)² = 9\nSubtraction is adding a negative, which is why + and − can go left to right together: 10 − 4 + 2 = 10 + (−4) + 2 = **8**.",
          tone: "tip"
        },
        {
          heading: "Traps",
          text: "- **\"A before S\":** 10 − 4 + 2 is 8, not 4. Addition and subtraction share a level.\n- **\"M before D\":** 24 ÷ 4 × 2 is 12, not 3. Left to right.\n- **Powers on the wrong thing:** 3 + 2 × 4² = 3 + 32 = 35.",
          tone: "mistake"
        },
        {
          heading: "18 + 4 × (9 − 2) ÷ 7 − 3²",
          text: "Brackets: 18 + 4 × 7 ÷ 7 − 3².\nPowers: 18 + 4 × 7 ÷ 7 − 9.\n× and ÷ left to right: 4 × 7 = 28, 28 ÷ 7 = 4 → 18 + 4 − 9.\n+ and − left to right: 22 − 9 = **13**.",
          tone: "example"
        },
        {
          heading: "50 ÷ 5 × 2 − 3²",
          text: "Powers: 50 ÷ 5 × 2 − 9. Left to right: 50 ÷ 5 = 10, × 2 = 20. Then 20 − 9 = **11**.",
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
        id: "order-of-operations.try-values",
        question: "Evaluate each expression.",
        fields: [
          {
            label: "30 − 4 × 5 + 8 ÷ 2",
            answers: [
              "14"
            ],
            format: "number"
          },
          {
            label: "(12 − 7) × 3² − 6",
            answers: [
              "39"
            ],
            format: "number"
          },
          {
            label: "48 ÷ 6 × 2 − 2³",
            answers: [
              "8"
            ],
            format: "number"
          }
        ],
        explanation: "**30 − 4 × 5 + 8 ÷ 2**\n× and ÷ first: 4 × 5 = 20 and 8 ÷ 2 = 4, giving 30 − 20 + 4\nThen left to right: 30 − 20 = 10, 10 + 4 = **14**\n\n**(12 − 7) × 3² − 6**\nBrackets: 12 − 7 = 5. Power: 3² = 9. Now 5 × 9 − 6\n5 × 9 = 45, then 45 − 6 = **39**\n\n**48 ÷ 6 × 2 − 2³**\nPower: 2³ = 8. Now 48 ÷ 6 × 2 − 8\nLeft to right: 48 ÷ 6 = 8, 8 × 2 = 16, then 16 − 8 = **8**"
      }
    },
    {
      type: "try",
      question: {
        kind: "mcq",
        id: "order-of-operations.try-left",
        question: "What is 24 ÷ 4 × 2?",
        options: [
          {
            text: "12",
            correct: true,
            feedback: "Yes. Left to right: 6 × 2."
          },
          {
            text: "3",
            feedback: "That does × first."
          },
          {
            text: "48",
            feedback: "That's 24 × 2."
          },
          {
            text: "16",
            feedback: "Work left to right: 24 ÷ 4 = 6 first."
          }
        ]
      }
    },
    {
      type: "try",
      question: {
        kind: "mcq",
        id: "order-of-operations.try-brackets",
        question: "Where do brackets make 2 + 3 × 4 − 1 equal 15?",
        options: [
          {
            text: "(2 + 3) × (4 − 1)",
            correct: true,
            feedback: "Yes: 5 × 3."
          },
          {
            text: "(2 + 3) × 4 − 1",
            feedback: "That's 19."
          },
          {
            text: "2 + 3 × (4 − 1)",
            feedback: "That's 11."
          },
          {
            text: "None needed",
            feedback: "Without brackets it's 13."
          }
        ]
      }
    },
    {
      type: "part",
      title: "Practise against the clock",
      intro: "Warm up with the drill (slow answers come back until they're quick), then try a timed set."
    },
    {
      type: "visual",
      visual: "drill-bodmas",
      caption: "Warm-up drill: one question at a time, with the quick route for any you miss. Hide the clock if it makes you tense."
    },
    {
      type: "visual",
      visual: "timed-bodmas",
      caption: "Timed set: answer them all before the time runs out. Everything is marked at the end, with the quick route for each one you missed."
    },
    {
      type: "cheatsheet",
      points: [
        "B, O, then ÷ and × left to right, then + and − left to right.",
        "Rewrite the expression after each level."
      ],
      mistakes: [
        "Don't do + before −, or × before ÷: same level, left to right."
      ]
    }
  ],
  // practice-bank:start
  practice: [
    {
      "id": "order-of-operations.p-bodmas-e",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is 20 − 6 + 4?",
      "options": [
        {
          "text": "14",
          "feedback": "Don't forget the + 4."
        },
        {
          "text": "10",
          "feedback": "That adds 6 + 4 first. Work left to right."
        },
        {
          "text": "18",
          "correct": true,
          "feedback": "Yes. + and − share a level, so left to right: 14 + 4 = 18."
        },
        {
          "text": "30",
          "feedback": "Subtract the 6."
        }
      ]
    },
    {
      "id": "order-of-operations.p-bodmas-a",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "Evaluate each expression.",
      "fields": [
        {
          "answers": [
            "10"
          ],
          "format": "number",
          "label": "15 − 2 × 4 + 6 ÷ 2"
        },
        {
          "answers": [
            "20"
          ],
          "format": "number",
          "label": "(9 − 5)² ÷ 2 + 3 × 4"
        }
      ],
      "explanation": "**15 − 2 × 4 + 6 ÷ 2:** × and ÷ first: 2 × 4 = 8, 6 ÷ 2 = 3, giving 15 − 8 + 3. Left to right: 7 + 3 = **10**.\n**(9 − 5)² ÷ 2 + 3 × 4:** bracket 4, power 4² = 16, giving 16 ÷ 2 + 3 × 4. Then 8 + 12 = **20**.",
      "form": "calculation"
    },
    {
      "id": "order-of-operations.p-bodmas-d",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Evaluate each expression.",
      "fields": [
        {
          "answers": [
            "11"
          ],
          "format": "number",
          "label": "50 ÷ 5 × 2 − 3²"
        },
        {
          "answers": [
            "28"
          ],
          "format": "number",
          "label": "4 + 18 ÷ (7 − 4) × 2²"
        }
      ],
      "explanation": "**50 ÷ 5 × 2 − 3²:** power 3² = 9. Left to right: 50 ÷ 5 = 10, 10 × 2 = 20. Then 20 − 9 = **11**.\n**4 + 18 ÷ (7 − 4) × 2²:** bracket 3, power 4, giving 4 + 18 ÷ 3 × 4. Left to right: 18 ÷ 3 = 6, 6 × 4 = 24. Then 4 + 24 = **28**.",
      "form": "calculation"
    },
  ],
  // practice-bank:end
};
