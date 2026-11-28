import type { Topic } from "../../schema";

export const fractionPercent: Topic = {
  id: "fraction-percent",
  title: "Fractions, decimals and percentages on sight",
  summary: "Halves, quarters, fifths, eighths and thirds should turn into percentages instantly.",
  minutes: 9,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "The idea",
          text: "These fractions hide inside discount, probability, ratio and data questions all the time. Doing a long division each time wastes time and invites slips. Learn a few **anchors** by heart; every other common fraction is a multiple of one of them."
        },
        {
          heading: "The anchors",
          text: "| Fraction | Decimal | Percentage |\n|---|---|---|\n| 1/2 | 0.5 | 50% |\n| 1/4 | 0.25 | 25% |\n| 1/5 | 0.2 | 20% |\n| 1/8 | 0.125 | 12.5% |\n| 1/10 | 0.1 | 10% |\n| 1/20 | 0.05 | 5% |\n| 1/25 | 0.04 | 4% |\n| 1/3 | 0.333… | 33⅓% |"
        },
        {
          heading: "Method",
          text: "**See it first: 3 out of 8 students cycle to school, which is 3 × 12.5% = 37.5%.** Here's how that works, step by step.\n1. **Find the anchor with the same bottom number.** *Here:* the bottom is 8, and the anchor is 1/8 = 12.5%.\n2. **Multiply by the top number.** *Here:* 3 × 12.5% = **37.5%**.\n3. **For thirds, use 33⅓% and 66⅔%.** *For example:* 2 out of 3 people in a family prefer tea: that's 66⅔%."
        },
        {
          heading: "Trick: use the fraction to calculate",
          text: "When a question asks for a percentage of an amount, and the percentage is one of the anchors, divide instead.\n1. Turn the percentage into its fraction (37.5% = 3/8).\n2. Divide the amount by the bottom number.\n3. Multiply by the top number.\n**Example: 37.5% of 96.**\n- 37.5% = 3/8\n- 96 ÷ 8 = 12\n- 12 × 3 = **36**",
          tone: "tip"
        },
        {
          heading: "Trick: compare by converting",
          text: "To see which of several fractions, decimals and percentages is biggest, turn them all into percentages, then compare.\n**Example: 5/8, 3/5, 0.6, 58%.**\n- 5/8 = 5 × 12.5% = 62.5%\n- 3/5 = 3 × 20% = 60%\n- 0.6 = 60%\n- Biggest: **5/8**\nLess common ones are worth knowing roughly: 1/9 ≈ 11.1%, 1/7 ≈ 14.3%, 1/6 ≈ 16.7%.",
          tone: "tip"
        },
        {
          heading: "Traps",
          text: "- **1/8 is not 0.8:** a fraction means top ÷ bottom, so 1/8 = 0.125.\n- **Rounding thirds too early:** 2/3 of 600 is 400 exactly; 0.67 × 600 = 402.",
          tone: "mistake"
        },
        {
          heading: "Riya or Arjun?",
          text: "A test has 40 questions. Riya gets 7/8 right; Arjun gets 85%. Who scored more?\n7/8 = 87.5%, so Riya. In questions: 7/8 of 40 = 35, 85% of 40 = 34. **Riya, by 1.**",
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
        id: "fraction-percent.try-convert",
        question: "Convert to percentages (type the number only).",
        fields: [
          {
            label: "3/5",
            answers: [
              "60"
            ],
            format: "number"
          },
          {
            label: "7/8",
            answers: [
              "87.5"
            ],
            format: "number"
          },
          {
            label: "3/20",
            answers: [
              "15"
            ],
            format: "number"
          }
        ],
        explanation: "**3/5:** the anchor is 1/5 = 20%, so 3/5 = 3 × 20% = **60%**.\n**7/8:** the anchor is 1/8 = 12.5%, so 7/8 = 7 × 12.5% = **87.5%**.\n**3/20:** the anchor is 1/20 = 5%, so 3/20 = 3 × 5% = **15%**."
      }
    },
    {
      type: "try",
      question: {
        kind: "mcq",
        id: "fraction-percent.try-largest",
        question: "Which is largest?",
        options: [
          {
            text: "5/8",
            correct: true,
            feedback: "Yes, 62.5%."
          },
          {
            text: "3/5",
            feedback: "60%."
          },
          {
            text: "0.6",
            feedback: "60%."
          },
          {
            text: "58%",
            feedback: "The smallest."
          }
        ]
      }
    },
    {
      type: "try",
      question: {
        kind: "typed",
        id: "fraction-percent.try-use",
        question: "Use a fraction to find each value.",
        fields: [
          {
            label: "37.5% of 96",
            answers: [
              "36"
            ],
            format: "number"
          },
          {
            label: "75% of 84",
            answers: [
              "63"
            ],
            format: "number"
          }
        ],
        explanation: "**37.5% of 96:** 37.5% = 3/8.\nStep 1: 96 ÷ 8 = 12\nStep 2: 12 × 3 = **36**\n\n**75% of 84:** 75% = 3/4.\nStep 1: 84 ÷ 4 = 21\nStep 2: 21 × 3 = **63**"
      }
    },
    {
      type: "part",
      title: "Practise against the clock",
      intro: "Warm up with the drill (slow answers come back until they're quick), then try a timed set."
    },
    {
      type: "visual",
      visual: "drill-fractions",
      caption: "Warm-up drill: one question at a time, with the quick route for any you miss. Hide the clock if it makes you tense."
    },
    {
      type: "visual",
      visual: "timed-fractions",
      caption: "Timed set: answer them all before the time runs out. Everything is marked at the end, with the quick route for each one you missed."
    },
    {
      type: "cheatsheet",
      points: [
        "1/2 50%, 1/4 25%, 1/5 20%, 1/8 12.5%, 1/10 10%, 1/20 5%, 1/25 4%, 1/3 33⅓%.",
        "3/8 37.5%, 5/8 62.5%, 7/8 87.5%; 2/3 66⅔%."
      ],
      mistakes: [
        "Don't write 1/8 as 0.8."
      ]
    }
  ],
  // practice-bank:start
  practice: [
    {
      "id": "fraction-percent.p-eighth-e",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "3/8 as a percentage is",
      "options": [
        {
          "text": "30%",
          "feedback": "30% is 3/10, not 3/8."
        },
        {
          "text": "38%",
          "feedback": "Close, but 3/8 is exactly 37.5%."
        },
        {
          "text": "37.5%",
          "correct": true,
          "feedback": "Yes. 1/8 = 12.5%, and 3 × 12.5% = 37.5%."
        },
        {
          "text": "0.375%",
          "feedback": "0.375 is the decimal; as a percentage it's 37.5%."
        }
      ]
    },
    {
      "id": "fraction-percent.p-frac-a",
      "kind": "typed",
      "marks": 3,
      "level": "average",
      "question": "Convert to percentages (type the number only).",
      "fields": [
        {
          "answers": [
            "62.5"
          ],
          "format": "number",
          "label": "5/8"
        },
        {
          "answers": [
            "80"
          ],
          "format": "number",
          "label": "4/5"
        },
        {
          "answers": [
            "15"
          ],
          "format": "number",
          "label": "3/20"
        }
      ],
      "explanation": "**5/8:** 1/8 = 12.5%, so 5/8 = 5 × 12.5% = **62.5%**.\n**4/5:** 1/5 = 20%, so 4/5 = 4 × 20% = **80%**.\n**3/20:** 1/20 = 5%, so 3/20 = 3 × 5% = **15%**.",
      "form": "calculation"
    },
    {
      "id": "fraction-percent.p-order-d",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is largest?",
      "options": [
        {
          "text": "0.85",
          "feedback": "0.85 = 85%, less than 87.5%."
        },
        {
          "text": "5/6",
          "feedback": "5/6 ≈ 83.3%."
        },
        {
          "text": "7/8",
          "correct": true,
          "feedback": "Yes. 7/8 = 87.5%."
        },
        {
          "text": "86%",
          "feedback": "86% is less than 87.5%."
        }
      ]
    },
  ],
  // practice-bank:end
};
