import type { Topic } from "../../schema";
import { ar } from "../shared";

export const sigFigArithmetic: Topic = {
  id: "sig-fig-arithmetic",
  title: "Calculating with significant figures",
  summary: "Your calculator says the density is 1.68804780876 g/cm³. Your measurements say otherwise.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "A stone's mass is 4.237 g (four significant figures). Its volume is 2.51 cm³ (three).",
        "Your calculator divides them: 1.68804780876 g cm⁻³.",
      ],
      question: {
        kind: "mcq",
        id: "sig-fig-arithmetic.density",
        question: "How should you report the density?",
        options: [
          {
            text: "1.69 g cm⁻³",
            correct: true,
            feedback: "Yes. The answer can't be more precise than the least precise input, which has three significant figures.",
          },
          { text: "1.68804780876 g cm⁻³", feedback: "Those extra digits are noise. You only knew the volume to three significant figures." },
          { text: "1.688 g cm⁻³", feedback: "That matches the mass (four), but the volume only has three. The weakest measurement decides." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Think about it: the volume is known only to about 1 part in 250 (2.51, uncertain in the last digit). No division can make the density more precise than its least precise input.",
      ],
    },
    {
      type: "name-it",
      term: "Rules for significant figures in calculations",
      statement:
        "**Multiplying or dividing:** keep as many **significant figures** as the input with the fewest. **Adding or subtracting:** keep as many **decimal places** as the input with the fewest decimal places.",
    },
    {
      type: "predict",
      messages: ["Three masses are added: 436.32 g + 227.2 g + 0.301 g = 663.821 g on the calculator."],
      question: {
        kind: "mcq",
        id: "sig-fig-arithmetic.add",
        question: "What should you write?",
        options: [
          { text: "663.8 g", correct: true, feedback: "Yes. 227.2 g has only one decimal place, so the sum gets one decimal place." },
          { text: "664 g", feedback: "That uses the multiplication rule (fewest significant figures). For adding, count decimal places." },
          { text: "663.821 g", feedback: "227.2 g is only known to 0.1 g, so the sum can't be known to 0.001 g." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Two lengths, each with three significant figures: 0.307 m − 0.304 m."],
      question: {
        kind: "mcq",
        id: "sig-fig-arithmetic.subtract",
        question: "How should the answer be written?",
        options: [
          {
            text: "0.003 m, i.e. 3 × 10⁻³ m",
            correct: true,
            feedback: "Yes. Three decimal places in, three out. Subtracting close numbers can leave you with very few significant figures.",
          },
          {
            text: "3.00 × 10⁻³ m",
            feedback: "That claims three significant figures. For subtraction, the rule is about decimal places, and 0.003 has just one significant figure.",
          },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Rounding off: if the dropped digit is more than 5, round up; if less than 5, leave the digit before it alone. 2.746 → 2.75 and 1.743 → 1.74.",
        "If the dropped digit is exactly 5, NCERT's rule is: leave an **even** digit before it unchanged, and raise an **odd** one by 1.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "sig-fig-arithmetic.round-five",
        question: "Round 2.745 and 2.735 to three significant figures.",
        options: [
          { text: "2.74 and 2.74", correct: true, feedback: "Yes. In 2.745 the 4 is even, so it stays; in 2.735 the 3 is odd, so it becomes 4." },
          { text: "2.75 and 2.74", feedback: "That rounds every 5 upward for the first one. NCERT's rule leaves an even digit (the 4) unchanged." },
          { text: "2.75 and 2.73", feedback: "Check the rule: even digit stays, odd digit goes up. 4 is even, 3 is odd." },
        ],
      },
      after: [
        "In a long calculation, keep **one extra digit** in the middle steps and round only at the end. Otherwise rounding errors pile up.",
      ],
    },
    {
      type: "chat",
      messages: [
        "A measurement's uncertainty can also be given as a percentage. 1.02 ± 0.01 g is ±1%, but 9.89 ± 0.01 g is only ±0.1%. Same ±0.01 g, very different relative error.",
        "When you multiply measurements, their **percentage errors add**. A sheet 16.2 ± 0.1 cm (0.6%) by 10.1 ± 0.1 cm (1%) has area 163.62 cm² ± 1.6%, about ± 2.6 cm².",
        "Rounded sensibly, that's $164 \\pm 3$ cm².",
      ],
    },
    {
      type: "worked",
      problem: "Each side of a cube measures 7.203 m. Find its total surface area and its volume to the right number of significant figures.",
      steps: [
        "The side has four significant figures, so both answers get four.",
        "Surface area $= 6a^2 = 6 \\times (7.203)^2$ $= 311.299\\ldots$ m². The 6 is exact, so it doesn't limit anything. Round to 311.3 m².",
        "Volume $= a^3 = (7.203)^3$ $= 373.714\\ldots$ m³. Round to 373.7 m³.",
      ],
      answer: "Area 311.3 m²; volume 373.7 m³.",
    },
    {
      type: "explain-it",
      id: "sig-fig-arithmetic.explain-limit",
      prompt: "Why can't a calculated result have more significant figures than the least precise measurement used?",
      modelAnswer:
        "A calculation can't create information. Each measurement is only known up to its last (uncertain) significant figure. The uncertainty in the least precise measurement carries through to the result, so any digits beyond that precision are just noise from the arithmetic. Writing them would wrongly suggest the result is more precise than the measurements behind it.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "sig-fig-arithmetic.exam-density",
          question: "5.74 g of a substance occupies 1.2 cm³. Express its density with the correct significant figures.",
          modelAnswer: "Density = 5.74 ÷ 1.2 = 4.78… → 4.8 g cm⁻³ (two significant figures, set by 1.2 cm³).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "sig-fig-arithmetic.exam-ar-subtract",
          question:
            "**Assertion (A):** 12.9 g − 7.06 g should be reported as 5.8 g, not 5.84 g.\n**Reason (R):** In addition and subtraction, the result keeps as many decimal places as the number with the fewest decimal places.",
          options: ar(0, [
            "Correct. 12.9 has one decimal place, so the answer has one.",
            "R is the rule that gives A.",
            "R is true: decimal places, not significant figures, decide for addition and subtraction.",
            "A is true: 5.84 rounds to 5.8.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "sig-fig-arithmetic.exam-sheet",
          question:
            "A metal sheet is 4.234 m long, 1.005 m wide and 2.01 cm thick. Find its area and volume to the correct significant figures.",
          modelAnswer:
            "Area = 4.234 × 1.005 = 4.255 17 m² → 4.255 m² (four significant figures).\nVolume = 4.234 × 1.005 × 0.0201 = 0.085 53 m³ → 0.0855 m³ (three significant figures, set by 2.01 cm).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "sig-fig-arithmetic.exam-cube",
          question: "Each side of a cube is measured as 7.203 m. What is its volume to the correct significant figures?",
          options: [
            { text: "373.7 m³", correct: true, feedback: "Yes. $(7.203)^3 = 373.714\\ldots$, rounded to four significant figures." },
            { text: "373.714754 m³", feedback: "The side has four significant figures, so the volume should too." },
            { text: "374 m³", feedback: "That's three significant figures. The side was measured to four." },
            { text: "21.61 m³", feedback: "That's 3 × 7.203. Volume is the side cubed." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Rounding off", meaning: "Dropping the uncertain extra digits of a result so that it has the correct number of significant figures." },
      ],
      points: [
        "Multiplication/division: keep as many significant figures as the least precise value.",
        "Addition/subtraction: keep as many decimal places as the value with the fewest decimal places.",
        "Rounding: digit after the last kept digit > 5 → round up; < 5 → leave; exactly 5 → make the kept digit even.",
        "Round only the final answer; keep one extra digit in intermediate steps.",
        "Exact numbers (like 2 in $2\\pi r$) don't limit significant figures.",
      ],
      mistakes: [
        "Don't use the significant-figure rule for addition; use decimal places.",
        "Don't round at every step; round only the final answer.",
        "Don't let exact counting numbers limit precision.",
      ],
      examTips: [
        "State the rule you used (decimal places or significant figures) in short answers.",
        "Don't round $\\pi$ or $g$ to fewer figures than your data.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "sig-fig-arithmetic.p-round-two",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Round off each number to three significant figures: (a) 2.746 (b) 2.745",
      "modelAnswer": "(a) 2.75, because the dropped digit 6 is more than 5, so the last kept digit goes up.\n(b) 2.74, because the dropped digit is exactly 5 and the kept digit 4 is even, so it stays."
    },
    {
      "id": "sig-fig-arithmetic.p-add-masses",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Add 3.2 kg, 1.25 kg and 0.007 kg and give the result to the correct number of significant figures.",
      "modelAnswer": "The sum is 4.457 kg.\nIn addition the result keeps the fewest decimal places of the data (one, from 3.2 kg), so the answer is 4.5 kg."
    },
    {
      "id": "sig-fig-arithmetic.p-cube",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Each side of a cube is measured as $1.2 \\times 10^{-2}$ m. Find its total surface area and volume to the correct number of significant figures.",
      "modelAnswer": "Surface area $= 6a^2 = 6 \\times 1.44 \\times 10^{-4} = 8.64 \\times 10^{-4}$ m², which rounds to $8.6 \\times 10^{-4}$ m² (2 significant figures; 6 is an exact number).\nVolume $= a^3 = 1.728 \\times 10^{-6}$ m³, which rounds to $1.7 \\times 10^{-6}$ m³."
    },
    {
      "id": "sig-fig-arithmetic.p-rules-apply",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) State the rules for significant figures in (i) multiplication and division, (ii) addition and subtraction. (b) Evaluate with correct significant figures: (i) $2.5 \\times 3.14$ (ii) $12.11 + 18.0 + 1.013$.",
      "modelAnswer": "In multiplication or division, the result keeps as many significant figures as the least precise value.\nIn addition or subtraction, the result keeps as many decimal places as the value with the fewest decimal places.\n(i) 2.5 × 3.14 = 7.85; 2.5 has 2 significant figures, so the answer is 7.9.\n(ii) The sum is 31.123; 18.0 has one decimal place, so the answer is 31.1.\nRound only the final answer, not the intermediate steps."
    },
    {
      "id": "sig-fig-arithmetic.p-ar-add",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The sum $2.3 + 1.257$ should be written as 3.6.\n**Reason (R):** In addition, the result keeps as many decimal places as the value with the fewest decimal places.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. 3.557 rounded to one decimal place (from 2.3) is 3.6."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is the rule that gives the answer, so it does explain A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is the correct rule for addition."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "Both are true: $3.557 \\to 3.6$."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "sig-fig-arithmetic.p-case-arith",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "When measured values are combined, the result can't be more precise than the data. In multiplication and division, the answer keeps as many significant figures as the value with the fewest significant figures. In addition and subtraction, it keeps as many decimal places as the value with the fewest decimal places. When rounding, a dropped digit of exactly 5 leaves an even preceding digit unchanged and raises an odd one.",
      "parts": [
        {
          "kind": "mcq",
          "id": "sig-fig-arithmetic.p-case-arith-1",
          "question": "$4.2 \\times 2.36$, written correctly, is",
          "options": [
            {
              "text": "9.91",
              "feedback": "4.2 limits the answer to two significant figures."
            },
            {
              "text": "9.912",
              "feedback": "Too many figures: 4.2 has only two."
            },
            {
              "text": "9.9",
              "correct": true,
              "feedback": "9.912 to two significant figures (from 4.2)."
            },
            {
              "text": "10",
              "feedback": "That is only one significant figure."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "sig-fig-arithmetic.p-case-arith-2",
          "question": "$12.0 - 3.256$, written correctly, is",
          "options": [
            {
              "text": "8.744",
              "feedback": "12.0 has only one decimal place."
            },
            {
              "text": "9",
              "feedback": "That drops the decimal place 12.0 does have."
            },
            {
              "text": "8.74",
              "feedback": "Keep one decimal place."
            },
            {
              "text": "8.7",
              "correct": true,
              "feedback": "8.744 to one decimal place (from 12.0)."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "sig-fig-arithmetic.p-case-arith-3",
          "question": "2.35 rounded to two significant figures is",
          "options": [
            {
              "text": "2.35",
              "feedback": "That is still three significant figures."
            },
            {
              "text": "2.4",
              "correct": true,
              "feedback": "The dropped digit is 5 and the preceding 3 is odd, so it goes up."
            },
            {
              "text": "2.0",
              "feedback": "Only the last kept digit can change."
            },
            {
              "text": "2.3",
              "feedback": "The preceding digit 3 is odd, so it is raised."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "sig-fig-arithmetic.p-case-arith-4",
          "question": "A rectangle measures 2.5 m by 1.25 m. Its area is",
          "options": [
            {
              "text": "3.13 m²",
              "feedback": "Two significant figures, from 2.5."
            },
            {
              "text": "3.1 m²",
              "correct": true,
              "feedback": "3.125 to two significant figures."
            },
            {
              "text": "3.125 m²",
              "feedback": "2.5 has only two significant figures."
            },
            {
              "text": "3 m²",
              "feedback": "Keep two significant figures."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
