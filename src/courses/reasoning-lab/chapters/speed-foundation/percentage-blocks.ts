import type { Topic } from "../../schema";

export const percentageBlocks: Topic = {
  id: "percentage-blocks",
  title: "Building any percentage",
  summary: "Make any percentage from 10%, 5%, 1%, 50% and 25%. No decimal multiplication.",
  minutes: 10,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "The idea",
          text: "Multiplying by 0.35 in your head is slow and error-prone. Instead, find a few **building blocks**, each one division, and combine them.\n- **10%**: divide by 10. **1%**: divide by 100.\n- **50%**: halve. **25%**: halve again. **5%**: half of 10%.\n35% of 640: 10% = 64, so 30% = 192; 5% = 32; total **224**."
        },
        {
          heading: "Method",
          text: "**See it first: 35% of ₹640 = 30% + 5% = 192 + 32 = ₹224.** Here's how that works, step by step.\n1. **Find 10% of the amount.** *Here:* 10% of 640 = 64 (divide by 10).\n2. **Write the percentage as blocks.** *Here:* 35% = 30% + 5%.\n3. **Work out each block and add them.** *Here:* 30% = 3 × 64 = 192; 5% = half of 64 = 32. Total: 192 + 32 = **₹224 off**.\n4. **Sanity check.** *Here:* 35% is a bit more than a third, and a third of 640 is about 213. ₹224 is a bit more. ✓"
        },
        {
          heading: "Trick: near 100%, subtract",
          text: "If the percentage is close to 100%, find the small missing part and take it away.\n1. Work out how far the percentage is from 100% (90% is 10% short).\n2. Find that small percentage of the amount.\n3. Subtract it from the whole amount.\n**Example: 90% of 470.** 10% of 470 = 47; 470 − 47 = **423**.\n**Example: 95% of 340.** 5% of 340: 10% is 34, so 5% is 17; 340 − 17 = **323**.",
          tone: "tip"
        },
        {
          heading: "Trick: swap the numbers",
          text: "a% of b is always the same as b% of a. If one way is awkward, try the other.\n**Example: 8% of 25.**\n- Awkward as it stands, but 25% of 8 is a quarter of 8 = **2**\n**Example: 12% of 75.**\n- Swap: 75% of 12 = three quarters of 12 = **9**\nWhy it works: both mean a × b ÷ 100.",
          tone: "tip"
        },
        {
          heading: "Trick: use a fraction",
          text: "Some percentages are simple fractions. Dividing is often quicker than building blocks.\n- 25% = ¼, 75% = ¾, 20% = ⅕, 12.5% = ⅛, 50% = ½\n**Example: 75% of 64.** A quarter of 64 is 16; three quarters is 3 × 16 = **48**.\n**Example: 12.5% of 96.** An eighth of 96 = **12**.",
          tone: "tip"
        },
        {
          heading: "Trick: a rise then a fall",
          text: "A percentage rise or fall multiplies the amount. Turn each change into a multiplier, then multiply the multipliers.\n- A rise of 20% → × 1.2. A fall of 20% → × 0.8.\n**Example: up 20%, then down 20%.**\n- 1.2 × 0.8 = 0.96, so the result is 96% of the start: **a 4% fall overall**, not zero.\n**Example: ₹500, up 10%, then down 10%.** 500 × 1.1 = 550; 550 × 0.9 = **₹495**.",
          tone: "tip"
        },
        {
          heading: "Traps",
          text: "- **Guessing a block:** 1% of 150 is 1.5, not 1, so 12% of 150 is 18.\n- **Subtracting percentages for a money answer:** 25% − 15% = 10% of the budget; work out the rupees.\n- **Place value:** 6.5% of 220 is 14.3; 65% of 220 is 143.",
          tone: "mistake"
        },
        {
          heading: "65% of 480",
          text: "65% = 50% + 10% + 5% = 240 + 48 + 24 = **312**.\nCheck: just under two-thirds of 480 (320). ✓",
          tone: "example"
        },
        {
          heading: "12% of 75",
          text: "Swap: 12% of 75 = 75% of 12 = ¾ of 12 = **9**.",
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
        id: "percentage-blocks.try-values",
        question: "Build each percentage.",
        fields: [
          {
            label: "15% of 340",
            answers: [
              "51"
            ],
            format: "number"
          },
          {
            label: "55% of 260",
            answers: [
              "143"
            ],
            format: "number"
          },
          {
            label: "12% of 250",
            answers: [
              "30"
            ],
            format: "number"
          }
        ],
        explanation: "**15% of 340** = 10% + 5%:\n10% of 340 = 34; 5% is half of that = 17\n34 + 17 = **51**\n\n**55% of 260** = 50% + 5%:\n50% of 260 = 130; 10% = 26, so 5% = 13\n130 + 13 = **143**\n\n**12% of 250** = 10% + 1% + 1%:\n10% of 250 = 25; 1% = 2.5\n25 + 2.5 + 2.5 = **30**"
      }
    },
    {
      type: "try",
      question: {
        kind: "mcq",
        id: "percentage-blocks.try-swap",
        question: "What is 16% of 25?",
        options: [
          {
            text: "4",
            correct: true,
            feedback: "Yes. Swap: 25% of 16 = 4."
          },
          {
            text: "0.4",
            feedback: "10% of 25 is already 2.5."
          },
          {
            text: "40",
            feedback: "That's bigger than 25."
          },
          {
            text: "6.25",
            feedback: "That's 25% of 25."
          }
        ]
      }
    },
    {
      type: "try",
      question: {
        kind: "typed",
        id: "percentage-blocks.try-subtract",
        question: "Both percentages are close to 100%: find the small missing part and take it away from the whole.",
        fields: [
          {
            label: "95% of 340",
            answers: [
              "323"
            ],
            format: "number"
          },
          {
            label: "90% of 730",
            answers: [
              "657"
            ],
            format: "number"
          }
        ],
        explanation: "**95% of 340:** 95% is 5% short of 100%.\n10% of 340 = 34, so 5% = 17\n340 − 17 = **323**\n\n**90% of 730:** 90% is 10% short of 100%.\n10% of 730 = 73\n730 − 73 = **657**"
      }
    },
    {
      type: "part",
      title: "Practise against the clock",
      intro: "Warm up with the drill (slow answers come back until they're quick), then try a timed set."
    },
    {
      type: "visual",
      visual: "drill-percent",
      caption: "Warm-up drill: one question at a time, with the quick route for any you miss. Hide the clock if it makes you tense."
    },
    {
      type: "visual",
      visual: "timed-percent",
      caption: "Timed set: answer them all before the time runs out. Everything is marked at the end, with the quick route for each one you missed."
    },
    {
      type: "cheatsheet",
      points: [
        "10% ÷ 10; 1% ÷ 100; 50% halve; 25% halve again; 5% half of 10%.",
        "Near 100%: subtract. Hard one way? Swap: a% of b = b% of a."
      ],
      mistakes: [
        "Don't guess a block: 1% of 150 is 1.5."
      ]
    }
  ],
  // practice-bank:start
  practice: [
    {
      "id": "percentage-blocks.p-pct-e",
      "kind": "typed",
      "marks": 3,
      "level": "easy",
      "question": "Build each percentage from 10%, 5% and 1%.",
      "fields": [
        {
          "answers": [
            "27"
          ],
          "format": "number",
          "label": "15% of 180"
        },
        {
          "answers": [
            "91"
          ],
          "format": "number",
          "label": "35% of 260"
        },
        {
          "answers": [
            "30"
          ],
          "format": "number",
          "label": "40% of 75"
        }
      ],
      "explanation": "**15% of 180** = 10% + 5%: 10% = 18, 5% = 9, so 18 + 9 = **27**.\n**35% of 260** = 30% + 5%: 10% = 26, so 30% = 78 and 5% = 13; 78 + 13 = **91**.\n**40% of 75:** 10% = 7.5, so 40% = 4 × 7.5 = **30**.",
      "form": "calculation"
    },
    {
      "id": "percentage-blocks.p-pct-a",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "65% of 220 is",
      "options": [
        {
          "text": "14.3",
          "feedback": "That's 6.5%: check the place value."
        },
        {
          "text": "132",
          "feedback": "That's 60%. Add 5% = 11."
        },
        {
          "text": "143",
          "correct": true,
          "feedback": "Yes. 50% + 10% + 5% = 110 + 22 + 11 = 143."
        },
        {
          "text": "154",
          "feedback": "That's 70%."
        }
      ]
    },
    {
      "id": "percentage-blocks.p-explain-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain two different ways to find 45% of 360, and check they agree.",
      "modelAnswer": "Way 1: 40% + 5% = 4 × 36 + 18 = 144 + 18 = 162.\nWay 2: 50% − 5% = 180 − 18 = 162. Both give 162.",
      "form": "short"
    },
    {
      "id": "percentage-blocks.p-pct-d",
      "kind": "typed",
      "marks": 3,
      "level": "difficult",
      "question": "Find each value. Swapping can help.",
      "fields": [
        {
          "answers": [
            "9"
          ],
          "format": "number",
          "label": "12% of 75"
        },
        {
          "answers": [
            "4"
          ],
          "format": "number",
          "label": "8% of 50"
        },
        {
          "answers": [
            "323"
          ],
          "format": "number",
          "label": "95% of 340"
        }
      ],
      "explanation": "**12% of 75:** swap to 75% of 12 = three quarters of 12 = **9**.\n**8% of 50:** swap to 50% of 8 = half of 8 = **4**.\n**95% of 340:** 5% of 340 = 17 (half of 34), so 340 − 17 = **323**.",
      "form": "calculation"
    },
  ],
  // practice-bank:end
};
