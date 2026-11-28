import type { Topic } from "../../schema";
import { ar } from "../shared";

export const multipleCharges: Topic = {
  id: "multiple-charges",
  title: "Forces between multiple charges",
  summary: "With three or more charges, each pair acts as if the others weren't there. Add the forces as vectors.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Charges +q are fixed at two corners of an equilateral triangle, and a third charge +q sits at the third corner."],
      question: {
        kind: "mcq",
        id: "multiple-charges.triangle",
        question: "How do you find the force on the third charge?",
        options: [
          {
            text: "Find the force from each of the other two separately, then add them as vectors",
            correct: true,
            feedback: "Yes. That's the superposition principle. Here the two forces are equal and 60° apart.",
          },
          { text: "Add the two charges and use Coulomb's law once", feedback: "The two charges are in different places: forces must be added as vectors." },
          { text: "The forces cancel, so it's zero", feedback: "They're 60° apart, not opposite." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Principle of superposition",
      statement:
        "The force on any charge due to a number of other charges is the vector sum of the forces due to each of them, each calculated as if the others were absent:",
      formula: "\\vec F_1 = \\vec F_{12} + \\vec F_{13} + \\dots + \\vec F_{1n}",
    },
    {
      type: "predict",
      messages: ["In the triangle above, each force has magnitude F and they are 60° apart."],
      question: {
        kind: "mcq",
        id: "multiple-charges.resultant",
        question: "What is the magnitude of the resultant?",
        options: [
          { text: "√3 F", correct: true, feedback: "Yes. |R| = √(F² + F² + 2F²cos 60°) = √3 F." },
          { text: "2F", feedback: "They aren't in the same direction." },
          { text: "F", feedback: "That's for 120° between them." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Charges +4 μC at x = 0 and +1 μC at x = 3 m. Where on the line can a third charge feel zero force?"],
      question: {
        kind: "mcq",
        id: "multiple-charges.null",
        question: "Choose:",
        options: [
          { text: "At x = 2 m, between them, closer to the smaller charge", correct: true, feedback: "Yes. 4/x² = 1/(3 − x)² gives x = 2 m." },
          { text: "At x = 1.5 m, halfway", feedback: "The charges differ: the balance point is nearer the smaller one." },
          { text: "Outside them, beyond the 1 μC charge", feedback: "For like charges, the forces only oppose between them." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Charges q₁ = +1 μC at A and q₂ = −1 μC at B, 1 m apart. Find the force on q₃ = +1 μC placed at C, where ABC is an equilateral triangle of side 1 m.",
      steps: [
        "Each force has size $F = \\frac{9 \\times 10^9 \\times (10^{-6})^2}{1^2} = 9 \\times 10^{-3}$ N.",
        "From A (repulsive) along AC, away from A; from B (attractive) along CB, towards B.",
        "The two forces are at 120° to each other, so $|R| = \\sqrt{F^2 + F^2 + 2F^2\\cos 120°} = F$.",
        "By symmetry, the resultant is parallel to AB, pointing from A towards B.",
      ],
      answer: "9 × 10⁻³ N, parallel to AB (from A towards B).",
    },
    {
      type: "explain-it",
      id: "multiple-charges.explain",
      prompt: "State the superposition principle for electrostatic forces and explain how it is used.",
      modelAnswer:
        "The superposition principle states that the force on a charge due to several other charges is the vector sum of the individual forces that each of the other charges would exert on it alone. To use it, calculate the force due to each charge separately with Coulomb's law, find its direction (along the line joining the pair, attractive or repulsive), and then add all the force vectors, for example by resolving them into components.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "multiple-charges.exam-state",
          question: "State the principle of superposition of electrostatic forces.",
          modelAnswer: "The net force on a charge is the vector sum of the forces due to each of the other charges acting independently.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "multiple-charges.exam-ar",
          question:
            "**Assertion (A):** The force between two charges is unaffected by the presence of a third charge.\n**Reason (R):** Electrostatic forces obey the superposition principle.",
          options: ar(0, [
            "Correct. Each pair interacts independently.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "multiple-charges.exam-line",
          question: "Charges +3 μC, −3 μC and +3 μC are placed at x = 0, 1 m and 2 m. Find the net force on the middle charge.",
          modelAnswer:
            "The charge at 0 attracts the middle charge towards −x with F = 9 × 10⁹ × 9 × 10⁻¹²/1 = 0.081 N; the charge at 2 m attracts it towards +x with the same force.\nThe forces cancel, so the net force is zero.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "multiple-charges.exam-square",
          question: "Four equal charges +q sit at the corners of a square. The net force on a charge placed at the centre is:",
          options: [
            { text: "zero", correct: true, feedback: "Yes: opposite corners cancel in pairs." },
            { text: "4 times one force", feedback: "They point in opposite directions in pairs." },
            { text: "√2 times one force", feedback: "By symmetry, it's zero." },
            { text: "directed towards one corner", feedback: "Symmetry: no preferred corner." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "\\vec F_1 = \\sum_{j} \\vec F_{1j}", note: "Superposition." },
        { tex: "|R| = \\sqrt{F_1^2 + F_2^2 + 2F_1F_2\\cos\\theta}", note: "Two forces at angle θ." },
      ],
      points: [
        "Each pair interacts as if the others were absent.",
        "Add forces as vectors: resolve into components for many charges.",
        "For like charges, a null point lies between them, nearer the smaller charge.",
      ],
      mistakes: ["Don't add magnitudes when the forces aren't parallel."],
      examTips: ["Draw a force diagram with directions before adding."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "multiple-charges.p-ar-superpose",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The net force on a charge due to several charges is found by vector addition.\n**Reason (R):** The force between two charges depends on the medium between them.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but the medium's effect doesn't explain vector addition (superposition does)."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "multiple-charges.p-triangle",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Three charges of +1 μC each are at the corners of an equilateral triangle of side 10 cm. Find the force on any one of them.",
      "modelAnswer": "Each of the other two exerts F = kq²/r² = 9 × 10⁹ × 10⁻¹²/0.01 = 0.9 N, and the two forces are at 60° to each other.\nThe resultant is √3 F = √3 × 0.9 ≈ 1.56 N, directed away from the centre of the triangle."
    },
    {
      "id": "multiple-charges.p-square",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Charges +q, +q, +q and +q sit at the corners of a square, and a charge Q is at its centre. What is the net force on Q? What if one corner charge is removed?",
      "modelAnswer": "With all four, the forces on Q from opposite corners cancel in pairs, so the net force is zero.\nWith one removed, the net force equals the force the missing charge would have exerted, reversed: kqQ/(a²/2) directed towards the empty corner (for like charges)."
    },
    {
      "id": "multiple-charges.p-case-triangle",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Charges q_A = +2 μC, q_B = −2 μC and q_C = +1 μC are at the corners A, B and C of an equilateral triangle of side 30 cm. The figure shows the triangle.",
      "parts": [
        {
          "kind": "mcq",
          "id": "multiple-charges.p-case-triangle-1",
          "question": "The force on C due to A is",
          "options": [
            {
              "text": "0.6 N",
              "feedback": "r² = 0.09."
            },
            {
              "text": "2 N",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "0.2 N, towards A",
              "feedback": "Like charges repel."
            },
            {
              "text": "0.2 N, away from A",
              "correct": true,
              "feedback": "9 × 10⁹ × 2 × 10⁻¹²/0.09."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "multiple-charges.p-case-triangle-2",
          "question": "The force on C due to B is",
          "options": [
            {
              "text": "0.2 N, away from B",
              "feedback": "They attract."
            },
            {
              "text": "zero",
              "feedback": "B is charged."
            },
            {
              "text": "0.2 N, towards B",
              "correct": true,
              "feedback": "Opposite charges attract."
            },
            {
              "text": "0.4 N",
              "feedback": "Same distance and size of charge as A."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "multiple-charges.p-case-triangle-3",
          "question": "The angle between these two forces is",
          "options": [
            {
              "text": "60°",
              "feedback": "One is away, one is towards."
            },
            {
              "text": "90°",
              "feedback": "It's 120°."
            },
            {
              "text": "120°",
              "correct": true,
              "feedback": "Away from A and towards B."
            },
            {
              "text": "180°",
              "feedback": "Not opposite."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "multiple-charges.p-case-triangle-4",
          "question": "The resultant force on C is",
          "options": [
            {
              "text": "0.4 N",
              "feedback": "They're 120° apart."
            },
            {
              "text": "0.35 N",
              "feedback": "That's for 60°."
            },
            {
              "text": "zero",
              "feedback": "They don't cancel."
            },
            {
              "text": "0.2 N, parallel to AB",
              "correct": true,
              "feedback": "Two equal forces at 120° give the same magnitude."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Equilateral triangle of side 30 cm: A (+2 μC) at bottom left, B (−2 μC) at bottom right and C (+1 μC) at the top.",
        "panels": [
          {
            "type": "scene",
            "w": 280,
            "h": 200,
            "items": [
              {
                "poly": [
                  [
                    50,
                    170
                  ],
                  [
                    230,
                    170
                  ],
                  [
                    140,
                    14
                  ]
                ],
                "closed": true
              },
              {
                "circle": [
                  50,
                  170,
                  5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  230,
                  170,
                  5
                ],
                "fill": "solid"
              },
              {
                "circle": [
                  140,
                  14,
                  5
                ],
                "fill": "solid"
              },
              {
                "text": "A +2 μC",
                "at": [
                  44,
                  192
                ],
                "anchor": "start"
              },
              {
                "text": "B −2 μC",
                "at": [
                  236,
                  192
                ],
                "anchor": "end"
              },
              {
                "text": "C +1 μC",
                "at": [
                  152,
                  20
                ]
              },
              {
                "text": "30 cm",
                "at": [
                  140,
                  162
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
  ],
  // practice-bank:end
};
