import type { Topic } from "../../schema";
import { ar } from "../shared";

export const vitamins: Topic = {
  id: "vitamins",
  title: "Vitamins",
  summary: "Small amounts of these organic compounds keep us healthy; missing one causes a specific disease. Whether a vitamin dissolves in fat or water decides whether the body can store it.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["On long sea voyages in the 1700s, sailors' gums bled and wounds wouldn't heal. Adding lemons and limes to their diet cured them."],
      question: {
        kind: "mcq",
        id: "vitamins.scurvy",
        question: "Which vitamin was missing?",
        options: [
          { text: "Vitamin C (ascorbic acid)", correct: true, feedback: "Its deficiency causes scurvy (bleeding gums)." },
          { text: "Vitamin D", feedback: "Its deficiency causes rickets." },
          { text: "Vitamin A", feedback: "Its deficiency affects the eyes." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Vitamins",
      statement:
        "Vitamins are **organic compounds required in the diet in small amounts** to perform specific biological functions for normal maintenance of optimum growth and health. Most can't be made in our body (plants can make almost all), so they are **essential food factors**, though gut bacteria make some. They are named A, B, C, D, E, K, with subgroups such as B₁, B₂, B₆, B₁₂. The name comes from 'vital amine', but most don't contain amino groups, so the final 'e' was dropped. **Excess vitamins are also harmful.**",
    },
    {
      type: "chat",
      messages: [
        "**Fat-soluble vitamins**: **A, D, E and K**: soluble in fats and oils, insoluble in water; **stored in the liver and adipose (fat-storing) tissue**.",
        "**Water-soluble vitamins**: the **B group and C**: they're **excreted in urine** and can't be stored (except **B₁₂**), so they must be supplied regularly in the diet.",
      ],
    },
    {
      type: "name-it",
      term: "Sources and deficiency diseases",
      statement:
        "**A**: fish liver oil, carrots, butter, milk → **xerophthalmia** (hardening of the cornea) and **night blindness**. **B₁ (thiamine)**: yeast, milk, green vegetables, cereals → **beriberi** (loss of appetite, retarded growth). **B₂ (riboflavin)**: milk, egg white, liver, kidney → **cheilosis** (fissuring at corners of the mouth and lips), digestive disorders, burning skin. **B₆ (pyridoxine)**: yeast, milk, egg yolk, cereals, grams → **convulsions**. **B₁₂**: meat, fish, egg, curd → **pernicious anaemia**. **C (ascorbic acid)**: citrus fruits, amla, green leafy vegetables → **scurvy** (bleeding gums). **D**: sunlight, fish, egg yolk → **rickets** in children, **osteomalacia** in adults. **E**: vegetable oils (wheat germ, sunflower) → fragile red blood cells and muscular weakness. **K**: green leafy vegetables → increased **blood clotting time**.",
    },
    {
      type: "predict",
      messages: ["A strict vegan diet with no animal products at all."],
      question: {
        kind: "mcq",
        id: "vitamins.b12",
        question: "Which vitamin is most at risk of deficiency, from the sources listed?",
        options: [
          { text: "B₁₂ (meat, fish, egg, curd)", correct: true, feedback: "Its listed sources are all animal products; deficiency causes pernicious anaemia." },
          { text: "C", feedback: "Plentiful in fruit and vegetables." },
          { text: "K", feedback: "Green leafy vegetables supply it." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says: \"Vitamin C can be stored in the liver, so one large dose a month is enough.\""],
      question: {
        kind: "mcq",
        id: "vitamins.storage",
        question: "What's wrong?",
        options: [
          {
            text: "Vitamin C is water-soluble and is excreted in urine, so it must be taken regularly",
            correct: true,
            feedback: "Yes. Only the fat-soluble vitamins (and B₁₂) are stored.",
          },
          { text: "Nothing", feedback: "Vitamin C isn't stored." },
          { text: "Vitamin C is fat-soluble", feedback: "It's water-soluble." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Classify as fat- or water-soluble, and give the deficiency disease: (a) vitamin D, (b) vitamin B₁, (c) vitamin K, (d) vitamin B₂.",
      steps: [
        "(a) D: fat-soluble; rickets (children), osteomalacia (adults).",
        "(b) B₁ (thiamine): water-soluble; beriberi.",
        "(c) K: fat-soluble; increased blood clotting time.",
        "(d) B₂ (riboflavin): water-soluble; cheilosis, digestive disorders, burning skin.",
      ],
      answer: "D and K fat-soluble; B₁ and B₂ water-soluble.",
    },
    {
      type: "explain-it",
      id: "vitamins.explain",
      prompt: "What are vitamins? How are they classified? Explain why water-soluble vitamins must be supplied regularly in the diet.",
      modelAnswer:
        "Vitamins are organic compounds required in small amounts in the diet to perform specific biological functions for the normal maintenance of growth and health; most cannot be made in the body. They are classified by solubility. Fat-soluble vitamins, A, D, E and K, dissolve in fats and oils but not in water and are stored in the liver and adipose tissue. Water-soluble vitamins, the B group and vitamin C, dissolve in water. Because they are readily excreted in urine and cannot be stored in the body (except vitamin B₁₂), water-soluble vitamins must be supplied regularly in the diet.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "vitamins.exam-rickets",
          question: "Deficiency of which vitamin causes rickets?",
          modelAnswer: "Vitamin D.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "vitamins.exam-ar",
          question:
            "**Assertion (A):** Vitamin A can be stored in the body.\n**Reason (R):** Vitamin A is fat-soluble and is stored in the liver and adipose tissue.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "vitamins.exam-two",
          question: "Name the vitamin whose deficiency causes (a) scurvy and (b) pernicious anaemia, with one source of each.",
          modelAnswer: "(a) Scurvy is caused by deficiency of vitamin C, found in citrus fruits and amla.\n(b) Pernicious anaemia is caused by deficiency of vitamin B₁₂, found in meat, fish, eggs and curd.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "vitamins.exam-clotting",
          question: "Increased blood clotting time is caused by deficiency of",
          options: [
            { text: "vitamin K", correct: true, feedback: "From green leafy vegetables." },
            { text: "vitamin E", feedback: "That affects red blood cells and muscles." },
            { text: "vitamin C", feedback: "Scurvy." },
            { text: "vitamin B₆", feedback: "Convulsions." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Vitamins", meaning: "Organic compounds needed in small amounts in the diet for specific biological functions and normal growth and health." }],
      points: [
        "Fat-soluble: A, D, E, K (stored in liver, adipose tissue). Water-soluble: B group, C (excreted; not stored except B₁₂).",
        "A: xerophthalmia, night blindness. B₁: beriberi. B₂: cheilosis. B₆: convulsions. B₁₂: pernicious anaemia.",
        "C: scurvy. D: rickets, osteomalacia. E: fragile RBCs, muscular weakness. K: increased clotting time.",
        "Excess vitamins are harmful; 'vitamine' → 'vitamin' as most lack amino groups.",
      ],
      mistakes: ["B₁₂ is the water-soluble vitamin that can be stored."],
      examTips: ["Learn vitamin → source → disease as triples."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "vitamins.p-scurvy",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Deficiency of vitamin C causes",
      "options": [
        {
          "text": "beriberi",
          "feedback": "Vitamin B₁."
        },
        {
          "text": "scurvy",
          "correct": true,
          "feedback": "Bleeding gums."
        },
        {
          "text": "rickets",
          "feedback": "Vitamin D."
        },
        {
          "text": "night blindness",
          "feedback": "Vitamin A."
        }
      ]
    },
    {
      "id": "vitamins.p-ar-vitc",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Vitamin C can be stored in the body for months.\n**Reason (R):** Vitamin C is water-soluble and is excreted in urine.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false, R is true."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false, because of R."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "vitamins.p-classify",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Classify vitamins on the basis of solubility, with examples, and explain why water-soluble vitamins must be taken regularly.",
      "modelAnswer": "Fat-soluble vitamins, A, D, E and K, dissolve in fats and oils and are stored in the liver and adipose tissue.\nWater-soluble vitamins are the B group and vitamin C.\nThey are excreted in urine and cannot be stored (except B₁₂), so they must be supplied regularly in the diet."
    },
    {
      "id": "vitamins.p-case-diet",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A school health camp in a village finds several children with bowed legs, some adults with bleeding gums, and a few people who cannot see well in dim light.",
      "parts": [
        {
          "kind": "mcq",
          "id": "vitamins.p-case-diet-1",
          "question": "Bowed legs in children suggest deficiency of",
          "options": [
            {
              "text": "vitamin D",
              "correct": true,
              "feedback": "Rickets."
            },
            {
              "text": "vitamin K",
              "feedback": "Clotting."
            },
            {
              "text": "vitamin A",
              "feedback": "Eyes."
            },
            {
              "text": "vitamin C",
              "feedback": "Scurvy."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vitamins.p-case-diet-2",
          "question": "Bleeding gums suggest deficiency of",
          "options": [
            {
              "text": "vitamin B₁",
              "feedback": "Beriberi."
            },
            {
              "text": "vitamin E",
              "feedback": "No."
            },
            {
              "text": "vitamin D",
              "feedback": "No."
            },
            {
              "text": "vitamin C",
              "correct": true,
              "feedback": "Scurvy."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vitamins.p-case-diet-3",
          "question": "Poor vision in dim light suggests deficiency of",
          "options": [
            {
              "text": "vitamin B₁₂",
              "feedback": "Anaemia."
            },
            {
              "text": "vitamin A",
              "correct": true,
              "feedback": "Night blindness."
            },
            {
              "text": "vitamin K",
              "feedback": "No."
            },
            {
              "text": "vitamin C",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "vitamins.p-case-diet-4",
          "question": "A good source for the first deficiency, besides food, is",
          "options": [
            {
              "text": "citrus fruit",
              "feedback": "That's vitamin C."
            },
            {
              "text": "carrots",
              "feedback": "Vitamin A."
            },
            {
              "text": "green leafy vegetables",
              "feedback": "Vitamin K."
            },
            {
              "text": "exposure to sunlight",
              "correct": true,
              "feedback": "Vitamin D forms in the skin."
            }
          ]
        }
      ]
    },
    {
      "id": "vitamins.p-vitamin-table",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Give one source and one deficiency disease for vitamins A, B₁, C, D and K.",
      "modelAnswer": "Vitamin A: fish liver oil or carrots; night blindness or xerophthalmia.\nVitamin B₁ (thiamine): yeast, milk, cereals; beriberi.\nVitamin C: citrus fruits, amla; scurvy.\nVitamin D: sunlight, fish, egg yolk; rickets in children, osteomalacia in adults.\nVitamin K: green leafy vegetables; increased blood clotting time."
    },
    {
      "id": "vitamins.p-b12",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which water-soluble vitamin can be stored in the body?",
      "options": [
        {
          "text": "C",
          "feedback": "Excreted."
        },
        {
          "text": "B₆",
          "feedback": "Excreted."
        },
        {
          "text": "B₁₂",
          "correct": true,
          "feedback": "The exception."
        },
        {
          "text": "B₁",
          "feedback": "Excreted."
        }
      ]
    },
    {
      "id": "vitamins.p-excess",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why should vitamin pills not be taken without medical advice? Which vitamins are most risky in excess, and why?",
      "modelAnswer": "Excess vitamins are also harmful, so supplements should be taken only when needed.\nThe fat-soluble vitamins (A, D, E, K) are most risky.\nThey are stored in the liver and fat tissue rather than excreted, so excess can build up to harmful levels."
    },
  ],
  // practice-bank:end
};
