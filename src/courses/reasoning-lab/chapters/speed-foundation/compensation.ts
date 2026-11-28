import type { Topic } from "../../schema";

export const compensation: Topic = {
  id: "compensation",
  title: "Adding and subtracting by compensation",
  summary: "Round one number to a friendly one, do the easy sum, then undo the rounding.",
  minutes: 10,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "The idea",
          text: "Numbers like 298, 497 or 1996 are awkward to add digit by digit, but they sit right next to friendly numbers: 300, 500, 2000. Add or subtract the **friendly number** instead (nearly instant), then **undo the rounding** with a tiny correction.\nOne easy sum plus one small fix is faster and safer than carrying digits in your head."
        },
        {
          heading: "Method",
          text: "**See it first: 745 − 398 = 745 − 400 + 2 = 347.** Here's how that works, step by step.\n1. **Pick the number closest to a round value.** *Here:* 398 is very close to 400.\n2. **Replace it with the round number and do the easy sum.** *Here:* 745 − 400 = 345.\n3. **Ask: did rounding make my answer too big or too small?** *Here:* we took away 400 instead of 398, so we took away 2 too many. The answer is 2 too small.\n4. **Correct by the difference in that direction.** *Here:* 345 + 2 = **347**.\nLike paying for a ₹398 item with ₹400: you get ₹2 back."
        },
        {
          heading: "Trick: adding a number just below a round number",
          text: "1. Spot the number that's just below a round number (299 is just below 300).\n2. Write down **how much below** it is (299 is 1 below 300).\n3. Add the **round number** instead.\n4. You added a little **too much**, so **take that amount off**.\n**Example: 563 + 299.**\n- 299 is 1 below 300\n- 563 + 300 = 863\n- We added 1 too many, so 863 − 1 = **862**\n**Example: 1340 + 495.** 495 is 5 below 500: 1340 + 500 = 1840, then 1840 − 5 = **1835**.",
          tone: "tip"
        },
        {
          heading: "Trick: subtracting a number just below a round number",
          text: "1. Spot the number that's just below a round number (398 is 2 below 400).\n2. **Subtract the round number** instead.\n3. You took away a little **too much**, so **add that amount back**.\n**Example: 745 − 398.**\n- 398 is 2 below 400\n- 745 − 400 = 345\n- We took away 2 too many, so 345 + 2 = **347**\n**Check by adding back:** 347 + 398 should give 745. It does.\nThe question to ask every time: **did my round number make the answer too big or too small?**",
          tone: "tip"
        },
        {
          heading: "Trick: several awkward numbers",
          text: "Round all of them, add the round numbers, then make **one** correction for the total amount you rounded by.\n**Example: 1998 + 2997 + 3996.**\n- Rounded: 2000 + 3000 + 4000 = 9000\n- Each was below its round number by 2, 3 and 4: 2 + 3 + 4 = 9 in total\n- We added 9 too many: 9000 − 9 = **8991**\nMoney works the same way: ₹4.95 is ₹5 minus 5 paise, so three items at ₹4.95 cost ₹15 − 15 paise = **₹14.85**.",
          tone: "tip"
        },
        {
          heading: "Traps",
          text: "- **Correcting the wrong way when subtracting:** 1250 − 997 is 250 **+** 3 = 253, not 250 − 3.\n- **Rounding to a number that isn't easier:** rounding 457 to 460 doesn't help; round the other number.\n- **Rounding both numbers in a subtraction** and forgetting one correction: correct each change you made.",
          tone: "mistake"
        },
        {
          heading: "2486 + 1997",
          text: "1997 is 3 below 2000. 2486 + 2000 = 4486. That's 3 too big, so 4486 − 3 = **4483**.",
          tone: "example"
        },
        {
          heading: "5003 − 2996",
          text: "2996 is 4 below 3000. 5003 − 3000 = 2003. Taking 3000 took 4 too many, so 2003 + 4 = **2007**.\nCheck: 2007 + 2996 = 5003. ✓",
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
        id: "compensation.try-sums",
        question: "Work these out by compensation.",
        fields: [
          {
            label: "648 + 297",
            answers: [
              "945"
            ],
            format: "number"
          },
          {
            label: "932 − 496",
            answers: [
              "436"
            ],
            format: "number"
          },
          {
            label: "3475 + 999",
            answers: [
              "4474"
            ],
            format: "number"
          }
        ],
        explanation: "**648 + 297:** 297 is 3 below 300.\n648 + 300 = 948. We added 3 too many, so 948 − 3 = **945**.\n\n**932 − 496:** 496 is 4 below 500.\n932 − 500 = 432. We took away 4 too many, so 432 + 4 = **436**.\n\n**3475 + 999:** 999 is 1 below 1000.\n3475 + 1000 = 4475. We added 1 too many, so 4475 − 1 = **4474**."
      }
    },
    {
      type: "try",
      question: {
        kind: "mcq",
        id: "compensation.try-direction",
        question: "Which sets up 817 − 389 correctly?",
        options: [
          {
            text: "817 − 400, then add 11",
            correct: true,
            feedback: "Yes. 417 + 11 = 428."
          },
          {
            text: "817 − 400, then subtract 11",
            feedback: "Subtracting 400 took 11 too many: add it back."
          },
          {
            text: "817 − 300, then add 89",
            feedback: "That would need subtracting 89 more."
          },
          {
            text: "800 − 389, then subtract 17",
            feedback: "Rounding 817 down left out 17: add it back."
          }
        ]
      }
    },
    {
      type: "try",
      question: {
        kind: "typed",
        id: "compensation.try-three",
        question: "Add 1998 + 2997 + 3996 by rounding all three.",
        fields: [
          {
            label: "Total",
            answers: [
              "8991"
            ],
            format: "number"
          }
        ],
        explanation: "Step 1: round each number up: 1998 → 2000, 2997 → 3000, 3996 → 4000.\nStep 2: add the round numbers: 2000 + 3000 + 4000 = 9000.\nStep 3: how much did we round up in total? 2 + 3 + 4 = 9.\nStep 4: we added 9 too many, so 9000 − 9 = **8991**."
      }
    },
    {
      type: "part",
      title: "Practise against the clock",
      intro: "Warm up with the drill (slow answers come back until they're quick), then try a timed set."
    },
    {
      type: "visual",
      visual: "drill-compensation",
      caption: "Warm-up drill: one question at a time, with the quick route for any you miss. Hide the clock if it makes you tense."
    },
    {
      type: "visual",
      visual: "timed-compensation",
      caption: "Timed set: answer them all before the time runs out. Everything is marked at the end, with the quick route for each one you missed."
    },
    {
      type: "cheatsheet",
      formulas: [
        {
          tex: "a + (R - k) = (a + R) - k",
          note: "Adding a number k below a round number R."
        },
        {
          tex: "a - (R - k) = (a - R) + k",
          note: "Subtracting it: add k back."
        }
      ],
      points: [
        "Ask: did rounding make my answer too big or too small?",
        "Check a subtraction by adding back."
      ],
      mistakes: [
        "Don't correct the wrong way: 1250 − 997 = 250 + 3."
      ]
    }
  ],
  // practice-bank:start
  practice: [
    {
      "id": "compensation.p-comp-e",
      "kind": "typed",
      "marks": 3,
      "level": "easy",
      "question": "Work these out by compensation.",
      "fields": [
        {
          "answers": [
            "755"
          ],
          "format": "number",
          "label": "457 + 298"
        },
        {
          "answers": [
            "424"
          ],
          "format": "number",
          "label": "823 − 399"
        },
        {
          "answers": [
            "1835"
          ],
          "format": "number",
          "label": "1340 + 495"
        }
      ],
      "explanation": "**457 + 298:** 298 is 2 below 300. 457 + 300 = 757; we added 2 too many, so 757 − 2 = **755**.\n**823 − 399:** 399 is 1 below 400. 823 − 400 = 423; we took away 1 too many, so 423 + 1 = **424**.\n**1340 + 495:** 495 is 5 below 500. 1340 + 500 = 1840; 1840 − 5 = **1835**.",
      "form": "calculation"
    },
    {
      "id": "compensation.p-comp-a",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which gives 804 − 296 correctly?",
      "options": [
        {
          "text": "804 − 300 + 4 = 508",
          "correct": true,
          "feedback": "Yes. Subtracting 300 took 4 too many, so add 4 back."
        },
        {
          "text": "800 − 296 − 4 = 500",
          "feedback": "Rounding 804 down to 800 left out 4, so you'd add 4 back, giving 508."
        },
        {
          "text": "804 − 300 − 4 = 500",
          "feedback": "The correction goes the other way: you took away too much."
        },
        {
          "text": "804 − 296 = 598",
          "feedback": "Check: 598 + 296 = 894, not 804."
        }
      ]
    },
  ],
  // practice-bank:end
};
