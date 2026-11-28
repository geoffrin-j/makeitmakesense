import type { Topic } from "../../schema";
import { ar } from "../shared";

export const significantFigures: Topic = {
  id: "significant-figures",
  title: "Scientific notation and significant figures",
  summary: "Writing 12.3000 cm when your ruler only reads to 1 mm is quietly claiming something you can't know.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "Your school ruler has millimetre marks. You measure a pencil: 12.3 cm.",
        "A friend writes it in the lab book as 12.3000 cm.",
      ],
      question: {
        kind: "mcq",
        id: "significant-figures.ruler",
        question: "What's wrong with 12.3000 cm?",
        options: [
          {
            text: "It claims a precision the ruler can't give",
            correct: true,
            feedback: "Yes. The extra zeros say you measured to 0.0001 cm. The ruler only reaches about 0.1 cm.",
          },
          { text: "Nothing: zeros don't change the value", feedback: "The value is the same, but the digits tell the reader how precisely you measured." },
          { text: "It should be rounded to 12 cm", feedback: "12.3 is fine: the ruler can read that. Just don't add digits you didn't measure." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Chemists handle huge and tiny numbers with **scientific notation**: $N \\times 10^n$, with $N$ between 1 and 10. So 232.508 = 2.32508 × 10² and 0.00016 = 1.6 × 10⁻⁴.",
        "**Precision** is how close repeated measurements are to each other. **Accuracy** is how close they are to the true value. You can be precise but not accurate.",
      ],
    },
    {
      type: "name-it",
      term: "Significant figures",
      statement:
        "The meaningful digits in a measurement: all certain digits plus one uncertain digit. Rules: (1) non-zero digits are significant; (2) zeros before the first non-zero digit are not (0.03 → 1); (3) zeros between non-zero digits are (2.005 → 4); (4) zeros at the end are significant only if there's a decimal point (0.200 → 3; 100 → 1); (5) exact counted numbers have infinite significant figures.",
    },
    {
      type: "predict",
      messages: ["Apply rule 2."],
      question: {
        kind: "mcq",
        id: "significant-figures.leading",
        question: "How many significant figures in 0.0025?",
        options: [
          { text: "2", correct: true, feedback: "Yes. The leading zeros only show the position of the decimal point." },
          { text: "4", feedback: "Leading zeros aren't significant. Only the 2 and 5 count." },
          { text: "5", feedback: "Leading zeros aren't significant. Write it as 2.5 × 10⁻³ to see: 2 figures." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Now trailing zeros."],
      question: {
        kind: "mcq",
        id: "significant-figures.trailing",
        question: "How many significant figures in 0.200 g?",
        options: [
          { text: "1", feedback: "Trailing zeros **after** a decimal point are significant: they were measured." },
          { text: "3", correct: true, feedback: "Yes. The final two zeros show the mass was measured to 0.001 g." },
          { text: "4", feedback: "The zero before the decimal point is a leading zero: not significant." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In calculations, don't create precision. **Adding or subtracting:** keep as many decimal places as the number with the fewest. 12.11 + 18.0 + 1.012 = 31.122 → 31.1.",
        "**Multiplying or dividing:** keep as many significant figures as the number with the fewest. 2.5 × 1.25 = 3.125 → 3.1.",
        "**Rounding:** if the dropped digit is more than 5, round up; less than 5, leave it. If it's exactly 5, round so the preceding digit is even.",
      ],
    },
    {
      type: "worked",
      problem: "A metal piece has a mass of 12.47 g. Dropped into a measuring cylinder, it raises the water level from 20.0 mL to 23.2 mL. Find its density to the correct number of significant figures.",
      steps: [
        "Volume = 23.2 − 20.0 = 3.2 mL. This is a subtraction, so keep the fewest decimal places (one): 3.2 mL, which has only **2** significant figures.",
        "Density = mass ÷ volume = 12.47 ÷ 3.2 = 3.896875… g mL⁻¹ on the calculator.",
        "For division, keep as many significant figures as the least precise value: 12.47 has 4, 3.2 has 2. So the answer gets 2.",
        "Round 3.896875 to 2 significant figures: the dropped digit is 9 (more than 5), so round up to 3.9.",
      ],
      answer: "Density = 3.9 g mL⁻¹ (2 significant figures, limited by the volume).",
    },
    {
      type: "explain-it",
      id: "significant-figures.explain-accuracy",
      prompt: "Explain the difference between precision and accuracy, with an example.",
      modelAnswer:
        "Precision is how close repeated measurements of the same quantity are to one another; accuracy is how close they are to the true value. For example, if the true mass is 2.00 g and a student gets 1.95, 1.94, 1.95 g, the results are precise (close together) but not accurate (far from 2.00 g).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "significant-figures.exam-count",
          question: "How many significant figures are in: (a) 0.0405 (b) 3020 (c) 6.0 × 10⁵?",
          modelAnswer: "(a) 3 (b) 3 (the trailing zero has no decimal point) (c) 2.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "significant-figures.exam-ar-zeros",
          question:
            "**Assertion (A):** 0.200 has three significant figures.\n**Reason (R):** Zeros at the end of a number are significant when the number has a decimal point.",
          options: ar(0, [
            "Correct. The two trailing zeros count; the leading zero doesn't.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "significant-figures.exam-round",
          question: "Round to three significant figures: (a) 45.736 (b) 0.008456 (c) 3.2356.",
          modelAnswer: "(a) 45.7 (b) 0.00846 (c) 3.24.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "significant-figures.exam-multiply",
          question: "Reported correctly, 2.5 × 1.25 is:",
          options: [
            { text: "3.125", feedback: "2.5 has only 2 significant figures, so the answer can't have 4." },
            { text: "3.13", feedback: "That's 3 significant figures. The answer is limited to 2." },
            { text: "3.1", correct: true, feedback: "Yes. 2 significant figures, like 2.5." },
            { text: "3", feedback: "That's 1 significant figure. 2.5 allows 2." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Scientific notation", meaning: "Writing a number as N × 10ⁿ, where 1 ≤ N < 10." },
        { term: "Precision", meaning: "Closeness of repeated measurements of the same quantity to each other." },
        { term: "Accuracy", meaning: "Closeness of a measurement to the true value." },
        { term: "Significant figures", meaning: "Meaningful digits known with certainty, plus one uncertain digit." },
      ],
      points: [
        "Non-zero digits: significant. Zeros between them: significant (2.005 → 4).",
        "Leading zeros: not significant (0.0025 → 2).",
        "Trailing zeros: significant only with a decimal point (0.200 → 3; 100 → 1; 100. → 3).",
        "Exact numbers (counted items, defined ratios): infinite significant figures.",
        "Add/subtract: fewest decimal places. Multiply/divide: fewest significant figures.",
        "Rounding a 5: make the preceding digit even.",
      ],
      mistakes: [
        "Don't count leading zeros as significant.",
        "Don't keep more significant figures than the least precise measurement.",
      ],
      examTips: [
        "In numericals, give the final answer to the correct significant figures.",
        "Writing a number in scientific notation makes its significant figures obvious.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "significant-figures.p-ar-trailing",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The number 5.00 has three significant figures.\n**Reason (R):** Trailing zeros are never significant.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: trailing zeros after a decimal point are significant."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but trailing zeros after a decimal point do count."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "significant-figures.p-multiply",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The product $2.0 \\times 3.17$, written with the correct number of significant figures, is",
      "options": [
        {
          "text": "6",
          "feedback": "Keep two significant figures."
        },
        {
          "text": "6.34",
          "feedback": "2.0 has only two significant figures."
        },
        {
          "text": "6.340",
          "feedback": "You can't add precision."
        },
        {
          "text": "6.3",
          "correct": true,
          "feedback": "6.34 rounded to two significant figures (from 2.0)."
        }
      ]
    },
    {
      "id": "significant-figures.p-case-precision",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Precision is how close repeated measurements are to each other; accuracy is how close they are to the true value. The number of significant figures shows how precisely a value is known.",
      "parts": [
        {
          "kind": "mcq",
          "id": "significant-figures.p-case-precision-1",
          "question": "The true mass is 2.00 g; three readings are 1.95 g, 1.94 g and 1.96 g. They are",
          "options": [
            {
              "text": "both precise and accurate",
              "feedback": "They are about 0.05 g too low."
            },
            {
              "text": "precise but not accurate",
              "correct": true,
              "feedback": "Close together, but away from 2.00 g."
            },
            {
              "text": "neither",
              "feedback": "They agree closely with each other."
            },
            {
              "text": "accurate but not precise",
              "feedback": "They're close to each other."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "significant-figures.p-case-precision-2",
          "question": "The number of significant figures in $6.022 \\times 10^{23}$ is",
          "options": [
            {
              "text": "3",
              "feedback": "The zero between 6 and 2 counts."
            },
            {
              "text": "23",
              "feedback": "The power of ten doesn't count."
            },
            {
              "text": "4",
              "correct": true,
              "feedback": "6, 0, 2, 2."
            },
            {
              "text": "27",
              "feedback": "Only the digits before × count."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "significant-figures.p-case-precision-3",
          "question": "$12.11 + 18.0 + 1.012$, written correctly, is",
          "options": [
            {
              "text": "31",
              "feedback": "Keep one decimal place."
            },
            {
              "text": "31.122",
              "feedback": "18.0 has only one decimal place."
            },
            {
              "text": "31.12",
              "feedback": "Keep one decimal place."
            },
            {
              "text": "31.1",
              "correct": true,
              "feedback": "31.122 to one decimal place (from 18.0)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "significant-figures.p-case-precision-4",
          "question": "The number of significant figures in 0.0025 is",
          "options": [
            {
              "text": "5",
              "feedback": "Count only 2 and 5."
            },
            {
              "text": "2",
              "correct": true,
              "feedback": "Leading zeros don't count."
            },
            {
              "text": "1",
              "feedback": "Both 2 and 5 count."
            },
            {
              "text": "4",
              "feedback": "Leading zeros only place the decimal point."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
