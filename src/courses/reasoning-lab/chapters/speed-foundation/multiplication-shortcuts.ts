import type { Topic } from "../../schema";

export const multiplicationShortcuts: Topic = {
  id: "multiplication-shortcuts",
  title: "Multiplication shortcuts",
  summary: "Split an awkward multiplication into a round-number product and a small correction.",
  minutes: 12,
  screens: [
    {
      type: "notes",
      sections: [
        {
          heading: "The idea",
          text: "Multiplying by 10, 20, 50 or 100 is nearly instant. So turn an awkward multiplier into a **round number plus or minus a little**, multiply by each part and combine. This is the distributive law: a × (R ± k) = aR ± ak.\n34 × 19 = 34 × (20 − 1) = 680 − 34 = **646**."
        },
        {
          heading: "Method",
          text: "**See it first: 34 notebooks at ₹19 each cost 34 × 20 − 34 = 680 − 34 = ₹646.** Here's how that works, step by step.\n1. **Find the factor closest to a round number.** *Here:* 19 is close to 20.\n2. **Multiply the other factor by the round number.** *Here:* 34 × 20 = 680 (34 × 2 = 68, then add a zero).\n3. **Correct by the other factor × the difference.** *Here:* 19 is 1 less than 20, so we've counted one notebook's worth too much for each of the 34: take off 34 × 1 = 34. 680 − 34 = **646**.\n4. **Check the size.** *Here:* 646 is just under 680, which makes sense because ₹19 is just under ₹20."
        },
        {
          heading: "Trick: × 9, × 99, × 19, × 21",
          text: "1. Notice the multiplier is just below or above a round number (99 is 1 below 100; 21 is 1 above 20).\n2. Multiply by the **round number** (just add zeros, or double then add a zero).\n3. Correct by **one lot of the other number** for each unit you were off: subtract if you rounded up, add if you rounded down.\n**Example: 58 × 99.**\n- 58 × 100 = 5800\n- 99 is 1 below 100, so we have one lot of 58 too many\n- 5800 − 58 = **5742**\n**Example: 43 × 21.**\n- 43 × 20 = 860\n- 21 is 1 above 20, so we need one more lot of 43\n- 860 + 43 = **903**",
          tone: "tip"
        },
        {
          heading: "Trick: × 11",
          text: "Multiplying by 11 means ten lots plus one more lot.\n1. Multiply by 10 (add a zero).\n2. Add the number once more.\n**Example: 46 × 11.** 460 + 46 = **506**.\n**Shortcut for two-digit numbers:** write the two digits apart and put their **sum** in the middle.\n- 52 × 11: the digits are 5 and 2, and 5 + 2 = 7. Put 7 in the middle: **572**\n- 46 × 11: the digits are 4 and 6, and 4 + 6 = 10. Put the 0 in the middle and carry the 1 onto the 4: **506**",
          tone: "tip"
        },
        {
          heading: "Trick: × 5 and × 25",
          text: "**× 5:** 5 is half of 10, so **halve the number, then multiply by 10**.\n- 68 × 5: half of 68 is 34; 34 × 10 = **340**\n**× 25:** 25 is a quarter of 100, so **divide by 4, then multiply by 100**.\n- 36 × 25: 36 ÷ 4 = 9; 9 × 100 = **900**\n- 44 × 25: 44 ÷ 4 = 11; 11 × 100 = **1100**",
          tone: "tip"
        },
        {
          heading: "Trick: double one, halve the other",
          text: "If one factor is even, halve it and double the other. The product doesn't change (2 × ½ = 1), but the numbers often become friendlier.\n**Example: 16 × 35.**\n- Halve 16 → 8; double 35 → 70\n- 8 × 70 = **560**\n**Example: 18 × 45.** Halve 18 → 9; double 45 → 90; 9 × 90 = **810**.\nYou can repeat it: 125 × 32 → 250 × 16 → 500 × 8 → **4000**.",
          tone: "tip"
        },
        {
          heading: "Trick: either side of a middle",
          text: "When the two numbers are the same distance from a round middle, answer = **middle² − distance²**.\n**Example: 47 × 53.** Middle 50, distance 3: 2500 − 9 = **2491**.\n**Example: 98 × 102.** Middle 100, distance 2: 10 000 − 4 = **9996**.",
          tone: "tip"
        },
        {
          heading: "Traps",
          text: "- **Correcting by 1:** 27 × 31 is 810 + **27**, not 810 + 1.\n- **Correcting the wrong way:** × 19 is × 20 minus one lot; × 21 is × 20 plus one lot.\n- **Skipping the size check:** 43 × 21 must be a little over 43 × 20 = 860.",
          tone: "mistake"
        },
        {
          heading: "49 × 23",
          text: "49 is near 50: 50 × 23 = 1150. One lot too many, so 1150 − 23 = **1127**.",
          tone: "example"
        },
        {
          heading: "36 × 51",
          text: "51 = 50 + 1. 36 × 50 = half of 3600 = 1800. Add one lot: 1800 + 36 = **1836**.",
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
        id: "multiplication-shortcuts.try-products",
        question: "Use a round number and a correction.",
        fields: [
          {
            label: "43 × 21",
            answers: [
              "903"
            ],
            format: "number"
          },
          {
            label: "67 × 99",
            answers: [
              "6633"
            ],
            format: "number"
          },
          {
            label: "38 × 49",
            answers: [
              "1862"
            ],
            format: "number"
          }
        ],
        explanation: "**43 × 21:** 21 is 1 more than 20.\n43 × 20 = 860. We need one more lot of 43: 860 + 43 = **903**.\n\n**67 × 99:** 99 is 1 less than 100.\n67 × 100 = 6700. That's one lot of 67 too many: 6700 − 67 = **6633**.\n\n**38 × 49:** 49 is 1 less than 50.\n38 × 50 = 1900 (half of 3800). One lot of 38 too many: 1900 − 38 = **1862**."
      }
    },
    {
      type: "try",
      question: {
        kind: "mcq",
        id: "multiplication-shortcuts.try-middle",
        question: "What is 62 × 58?",
        options: [
          {
            text: "3596",
            correct: true,
            feedback: "Yes. (60 + 2)(60 − 2) = 3600 − 4."
          },
          {
            text: "3604",
            feedback: "It's 3600 − 4."
          },
          {
            text: "3600",
            feedback: "Subtract 2² = 4."
          },
          {
            text: "3480",
            feedback: "That's 60 × 58."
          }
        ]
      }
    },
    {
      type: "try",
      question: {
        kind: "typed",
        id: "multiplication-shortcuts.try-tricks",
        question: "Use the tricks from the notes: × 25 means divide by 4, then × 100; for the second, halve one number and double the other.",
        fields: [
          {
            label: "44 × 25",
            answers: [
              "1100"
            ],
            format: "number"
          },
          {
            label: "18 × 45",
            answers: [
              "810"
            ],
            format: "number"
          }
        ],
        explanation: "**44 × 25:** 25 is a quarter of 100.\nStep 1: 44 ÷ 4 = 11\nStep 2: 11 × 100 = **1100**\n\n**18 × 45:** halve one number, double the other.\nStep 1: half of 18 is 9; double 45 is 90\nStep 2: 9 × 90 = **810**"
      }
    },
    {
      type: "part",
      title: "Practise against the clock",
      intro: "Warm up with the drill (slow answers come back until they're quick), then try a timed set."
    },
    {
      type: "visual",
      visual: "drill-multiply",
      caption: "Warm-up drill: one question at a time, with the quick route for any you miss. Hide the clock if it makes you tense."
    },
    {
      type: "visual",
      visual: "timed-multiply",
      caption: "Timed set: answer them all before the time runs out. Everything is marked at the end, with the quick route for each one you missed."
    },
    {
      type: "cheatsheet",
      formulas: [
        {
          tex: "a(R \\pm k) = aR \\pm ak",
          note: "34 × 19 = 680 − 34."
        },
        {
          tex: "(R + k)(R - k) = R^2 - k^2",
          note: "47 × 53 = 2500 − 9."
        }
      ],
      points: [
        "× 99: × 100 minus one lot. × 11: ten lots plus one.",
        "× 5: halve then × 10; × 25: quarter then × 100.",
        "Double one factor, halve the other."
      ],
      mistakes: [
        "Don't correct by 1: correct by a whole lot of the other number."
      ]
    }
  ],
  // practice-bank:start
  practice: [
    {
      "id": "multiplication-shortcuts.p-explain-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Show how to work out 26 × 19 quickly in your head.",
      "modelAnswer": "Use 19 = 20 − 1, so 26 × 19 = 26 × 20 − 26.\n26 × 20 = 520, and 520 − 26 = 494.",
      "form": "short"
    },
    {
      "id": "multiplication-shortcuts.p-mult-a",
      "kind": "typed",
      "marks": 3,
      "level": "average",
      "question": "Use a round number and a correction.",
      "fields": [
        {
          "answers": [
            "817"
          ],
          "format": "number",
          "label": "43 × 19"
        },
        {
          "answers": [
            "1197"
          ],
          "format": "number",
          "label": "57 × 21"
        },
        {
          "answers": [
            "3366"
          ],
          "format": "number",
          "label": "34 × 99"
        }
      ],
      "explanation": "**43 × 19:** 19 is 1 less than 20. 43 × 20 = 860; one lot of 43 too many: 860 − 43 = **817**.\n**57 × 21:** 21 is 1 more than 20. 57 × 20 = 1140; add one more lot of 57: 1140 + 57 = **1197**.\n**34 × 99:** 99 is 1 less than 100. 34 × 100 = 3400; 3400 − 34 = **3366**.",
      "form": "calculation"
    },
    {
      "id": "multiplication-shortcuts.p-mult-d",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Use (R + k)(R − k) = R² − k².",
      "fields": [
        {
          "answers": [
            "2496"
          ],
          "format": "number",
          "label": "48 × 52"
        },
        {
          "answers": [
            "9991"
          ],
          "format": "number",
          "label": "97 × 103"
        }
      ],
      "explanation": "**48 × 52:** both 2 away from 50. 50² = 2500; 2² = 4; 2500 − 4 = **2496**.\n**97 × 103:** both 3 away from 100. 100² = 10 000; 3² = 9; 10 000 − 9 = **9991**.",
      "form": "calculation"
    },
  ],
  // practice-bank:end
};
