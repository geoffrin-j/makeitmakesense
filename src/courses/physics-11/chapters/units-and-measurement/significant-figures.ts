import type { Topic } from "../../schema";
import { ar } from "../shared";

export const significantFigures: Topic = {
  id: "significant-figures",
  title: "Significant figures",
  summary: "Writing 4.700 m instead of 4.7 m isn't fussiness. Those zeros are telling you something.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "You measure a pencil with a school ruler marked in millimetres. The tip lands between 12.3 cm and 12.4 cm, about halfway.",
      ],
      question: {
        kind: "mcq",
        id: "significant-figures.pencil",
        question: "What's the most honest way to write the length?",
        options: [
          {
            text: "12.35 cm",
            correct: true,
            feedback: "Yes. 1, 2 and 3 are certain from the markings; the 5 is your best guess. That one guessed digit is worth writing.",
          },
          { text: "12 cm", feedback: "You've thrown away the millimetre the ruler clearly shows. Keep every reliable digit." },
          {
            text: "12.3500 cm",
            feedback: "Those extra zeros claim you measured to a millionth of a metre. A school ruler can't do that.",
          },
        ],
      },
    },
    {
      type: "name-it",
      term: "Significant figures",
      statement:
        "The digits in a measurement that are known reliably, **plus the first uncertain digit**. They show how precise the measurement is. 12.35 cm has four significant figures.",
    },
    {
      type: "chat",
      messages: [
        "The rules: all non-zero digits count. Zeros **between** non-zero digits count (2.308 has four).",
        "Zeros at the **start** of a number less than 1 don't count: 0.002308 still has four. They only place the decimal point.",
        "Zeros at the **end** count if there's a decimal point (3.500 has four), but not if there isn't (12300 has three).",
      ],
    },
    {
      type: "visual",
      visual: "sig-fig-counter",
      caption: "Pick a number to see which digits are significant, and why.",
    },
    {
      type: "trap",
      messages: ["A rod is 4.700 m long. In other units: 470.0 cm, 4700 mm, 0.004700 km."],
      question: {
        kind: "mcq",
        id: "significant-figures.units",
        question: "How many significant figures does 4700 mm have?",
        options: [
          {
            text: "Four, the same as 4.700 m",
            correct: true,
            feedback: "Yes. Changing units can't make a measurement more or less precise. But \"4700\" on its own looks like two, which is the problem.",
          },
          {
            text: "Two, because trailing zeros without a decimal don't count",
            feedback: "That's what the rule says, and that's why it misleads here. The same rod can't lose precision when you switch to mm.",
          },
          { text: "Six", feedback: "Converting units doesn't add precision. It's still the same measurement." },
        ],
      },
      after: ["To avoid this muddle, use **scientific notation**: $4.700 \\times 10^{3}$ mm. Every digit in front of the power of 10 is significant."],
    },
    {
      type: "chat",
      messages: [
        "In scientific notation, a number is $a \\times 10^{b}$, with $a$ between 1 and 10.",
        "For a rough size, round $a$ to 1 (if $a \\le 5$) or to 10 (if $a > 5$). The power you end up with is the **order of magnitude**.",
      ],
    },
    {
      type: "predict",
      messages: ["The Earth's diameter is $1.28 \\times 10^{7}$ m. A hydrogen atom's is $1.06 \\times 10^{-10}$ m."],
      question: {
        kind: "mcq",
        id: "significant-figures.orders",
        question: "How many orders of magnitude bigger is the Earth?",
        options: [
          { text: "17", correct: true, feedback: "Yes. Orders of magnitude 7 and −10: 7 − (−10) = 17." },
          { text: "3", feedback: "That's 7 + (−10). Subtract the orders: 7 − (−10) = 17." },
          { text: "1.2", feedback: "Compare the powers of 10, not the numbers in front." },
        ],
      },
      after: [
        "One more rule: **exact numbers** in formulas, like the 2 in $s = 2\\pi r$, are not measured. They have unlimited significant figures, so they never limit your answer.",
      ],
    },
    {
      type: "worked",
      problem: "How many significant figures are there in (a) 0.007 m², (b) $2.64 \\times 10^{24}$ kg, (c) 0.2370 g cm⁻³, (d) 6.320 J, (e) 0.0006032 m²?",
      steps: [
        "(a) 0.007: the leading zeros only place the decimal point. One significant figure.",
        "(b) In scientific notation every digit in front counts: 2, 6, 4. Three.",
        "(c) 0.2370: the leading zero doesn't count; the trailing zero after the decimal point does. Four.",
        "(d) 6.320: the trailing zero after the decimal point counts. Four.",
        "(e) 0.0006032: leading zeros don't count; the zero between 6 and 3 does. Four.",
      ],
      answer: "1, 3, 4, 4, 4.",
    },
    {
      type: "explain-it",
      id: "significant-figures.explain-zeros",
      prompt: "A length is reported as 4.700 m instead of 4.7 m. Why are the two zeros worth writing?",
      modelAnswer:
        "The trailing zeros after the decimal point are significant. They show that the length was measured to the nearest millimetre and found to be exactly 4.700 m. Writing 4.7 m would suggest it was only measured to the nearest 10 cm. So 4.700 m has four significant figures and claims a much more precise measurement than 4.7 m, which has two.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "significant-figures.exam-count",
          question: "State the number of significant figures in 0.2370 g cm⁻³.",
          modelAnswer: "Four (2, 3, 7 and the trailing 0). The leading zero doesn't count.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "significant-figures.exam-ar-units",
          question:
            "**Assertion (A):** 2.308 cm and 0.02308 m have the same number of significant figures.\n**Reason (R):** Changing units does not change the precision of a measurement.",
          options: ar(0, [
            "Correct. Both have four significant figures.",
            "R is why A is true: the leading zeros in 0.02308 only place the decimal point.",
            "R is true: precision depends on the instrument, not the unit.",
            "A is true: both have four significant figures.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "significant-figures.exam-list",
          question: "State the number of significant figures in: (a) 0.007 m² (b) 2.64 × 10²⁴ kg (c) 6.032 N m⁻² (d) 0.0006032 m²",
          modelAnswer: "(a) 1 (b) 3 (c) 4 (d) 4",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "significant-figures.exam-magnitude",
          question: "Using the rule in your textbook, what is the order of magnitude of $6.02 \\times 10^{23}$?",
          options: [
            { text: "24", correct: true, feedback: "Yes. $a = 6.02 > 5$ rounds to 10, so the number is about $10^{24}$." },
            { text: "23", feedback: "Since 6.02 is more than 5, it rounds up to 10, which pushes the power up by one." },
            { text: "6", feedback: "The order of magnitude is a power of 10, not the number in front." },
            { text: "22", feedback: "Rounding 6.02 goes up to 10, not down." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Significant figures", meaning: "The reliable digits in a measurement plus the first uncertain digit." },
      ],
      points: [
        "All non-zero digits are significant.",
        "Zeros between non-zero digits are significant (2.005 → 4).",
        "Leading zeros are not significant (0.0032 → 2).",
        "Trailing zeros after a decimal point are significant (4.500 → 4).",
        "Trailing zeros in a whole number without a decimal point are ambiguous; use scientific notation ($4.50 \\times 10^3$ → 3).",
        "Changing units doesn't change the number of significant figures.",
      ],
      mistakes: [
        "Don't count leading zeros (0.0050 has 2 significant figures).",
        "Don't drop trailing zeros after a decimal point: 2.50 m is not 2.5 m.",
        "Don't assume 1500 has 4 significant figures; write $1.5 \\times 10^3$ or $1.500 \\times 10^3$.",
      ],
      examTips: [
        "Write the answer in scientific notation when the count of significant figures would be ambiguous.",
        "Count significant figures from the first non-zero digit.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "significant-figures.p-count-zeros",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many significant figures are there in 0.005020?",
      "options": [
        {
          "text": "2",
          "feedback": "The zero between 5 and 2 and the final zero both count."
        },
        {
          "text": "4",
          "correct": true,
          "feedback": "5, 0, 2 and the final 0. Leading zeros only place the decimal point."
        },
        {
          "text": "3",
          "feedback": "The final zero after the decimal point is significant: it was measured."
        },
        {
          "text": "6",
          "feedback": "Leading zeros (0.00) are not significant."
        }
      ]
    },
    {
      "id": "significant-figures.p-three-rules",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "State three rules for counting significant figures, with an example of each.",
      "modelAnswer": "All non-zero digits are significant, e.g. 2.34 has 3.\nZeros between non-zero digits are significant, e.g. 2005 has 4.\nLeading zeros in a number less than 1 are not significant, but trailing zeros after the decimal point are, e.g. 0.0230 has 3."
    },
    {
      "id": "significant-figures.p-ar-zeros",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The number 0.00450 has three significant figures.\n**Reason (R):** All zeros in a number are significant.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: leading zeros are not significant."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true (4, 5 and the final 0), but leading zeros are not significant."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true: there are three significant figures."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "significant-figures.p-case-sigfig",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A measured value is written with its significant figures: all the digits known reliably plus the first uncertain one. Non-zero digits are always significant. Zeros between non-zero digits are significant. Leading zeros in a number less than 1 are not significant, while trailing zeros after a decimal point are. Writing a number in scientific notation, like $4.5 \\times 10^3$, makes the count clear.",
      "parts": [
        {
          "kind": "mcq",
          "id": "significant-figures.p-case-sigfig-1",
          "question": "How many significant figures does 2.050 have?",
          "options": [
            {
              "text": "2",
              "feedback": "The zeros here are significant."
            },
            {
              "text": "3",
              "feedback": "The trailing zero after the decimal point counts."
            },
            {
              "text": "4",
              "correct": true,
              "feedback": "2, 0, 5 and the final 0."
            },
            {
              "text": "5",
              "feedback": "There are only four digits."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "significant-figures.p-case-sigfig-2",
          "question": "How many significant figures does $4.5 \\times 10^3$ have?",
          "options": [
            {
              "text": "3",
              "feedback": "Count only the digits 4 and 5."
            },
            {
              "text": "2",
              "correct": true,
              "feedback": "Only 4 and 5; the power of ten just places the decimal point."
            },
            {
              "text": "1",
              "feedback": "Both 4 and 5 are significant."
            },
            {
              "text": "4",
              "feedback": "The power of ten adds no significant figures."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "significant-figures.p-case-sigfig-3",
          "question": "3.456 rounded to three significant figures is",
          "options": [
            {
              "text": "3.4",
              "feedback": "That is only two significant figures."
            },
            {
              "text": "3.45",
              "feedback": "The dropped digit 6 is more than 5, so the 5 goes up."
            },
            {
              "text": "3.46",
              "correct": true,
              "feedback": "The dropped 6 is more than 5, so round up."
            },
            {
              "text": "3.50",
              "feedback": "Only the last kept digit changes."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "significant-figures.p-case-sigfig-4",
          "question": "Which reading is more precise: 25 cm or 25.0 cm?",
          "options": [
            {
              "text": "25 cm",
              "feedback": "25 cm is only known to the nearest centimetre."
            },
            {
              "text": "25.0 cm",
              "correct": true,
              "feedback": "It is known to a tenth of a centimetre."
            },
            {
              "text": "It can't be told",
              "feedback": "The number of significant figures tells you."
            },
            {
              "text": "They are equally precise",
              "feedback": "The extra zero tells you more digits were measured."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
