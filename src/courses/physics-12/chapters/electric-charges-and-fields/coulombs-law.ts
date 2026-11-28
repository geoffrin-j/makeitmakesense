import type { Topic } from "../../schema";
import { ar } from "../shared";

export const coulombsLaw: Topic = {
  id: "coulombs-law",
  title: "Coulomb's law",
  summary: "Double the distance between two charges and the force drops to a quarter. The same inverse-square rule as gravity, but vastly stronger.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Two small charged spheres repel each other with a force of 8 mN. You move them twice as far apart."],
      question: {
        kind: "mcq",
        id: "coulombs-law.double",
        question: "What is the force now?",
        options: [
          { text: "2 mN", correct: true, feedback: "Yes. F ∝ 1/r²: twice the distance gives a quarter of the force." },
          { text: "4 mN", feedback: "That would be F ∝ 1/r. Electric force falls as 1/r²." },
          { text: "16 mN", feedback: "Moving apart weakens the force." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Coulomb's law",
      statement:
        "The force between two point charges is directly proportional to the product of the charges and inversely proportional to the square of the distance between them, and acts along the line joining them. In vacuum, with $\\varepsilon_0 = 8.854 \\times 10^{-12}$ C² N⁻¹ m⁻² (permittivity of free space):",
      formula: "F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{r^2}, \\qquad \\frac{1}{4\\pi\\varepsilon_0} = k \\approx 9 \\times 10^9\\ \\text{N m}^2\\text{C}^{-2}",
    },
    {
      type: "chat",
      messages: [
        "In vector form, the force on $q_2$ due to $q_1$ is $\\vec F_{21} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{r_{21}^2}\\hat r_{21}$, where $\\hat r_{21}$ points from $q_1$ to $q_2$. If $q_1q_2 > 0$ the force pushes $q_2$ away (repulsion); if negative, towards $q_1$ (attraction).",
        "And $\\vec F_{12} = -\\vec F_{21}$: the two forces are equal and opposite, consistent with Newton's third law.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "coulombs-law.one-coulomb",
        question: "What does the definition of 1 C mean physically?",
        options: [
          {
            text: "Two 1 C charges 1 m apart in vacuum repel with a force of about 9 × 10⁹ N",
            correct: true,
            feedback: "Yes. An enormous force: one coulomb is a huge charge, which is why we usually meet μC and nC.",
          },
          { text: "1 C is the charge on one electron", feedback: "That's 1.6 × 10⁻¹⁹ C." },
          { text: "Two 1 C charges 1 m apart repel with 1 N", feedback: "It's k ≈ 9 × 10⁹ N." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Compare with gravity: between two protons, the electric force is about 10³⁶ times the gravitational force. In a medium, the force is reduced: $F_{medium} = F_{vacuum}/K$, where K is the dielectric constant (relative permittivity) of the medium.",
      ],
    },
    {
      type: "trap",
      messages: ["Two charges +2 μC and +8 μC are placed 3 cm apart. Which feels the larger force?"],
      question: {
        kind: "mcq",
        id: "coulombs-law.third-law",
        question: "Choose:",
        options: [
          { text: "Both feel the same size of force, in opposite directions", correct: true, feedback: "Yes. F depends on the product q₁q₂; Newton's third law applies." },
          { text: "The +8 μC charge", feedback: "The force on each is k q₁q₂/r²: the same size." },
          { text: "The +2 μC charge", feedback: "Equal and opposite forces." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the force between charges of +2.0 μC and −3.0 μC placed 30 cm apart in air.",
      steps: [
        "$F = \\frac{9 \\times 10^9 \\times 2.0 \\times 10^{-6} \\times 3.0 \\times 10^{-6}}{(0.30)^2}$.",
        "$F = \\frac{5.4 \\times 10^{-2}}{0.09}$ $= 0.60$ N.",
      ],
      answer: "0.60 N, attractive (opposite charges).",
    },
    {
      type: "explain-it",
      id: "coulombs-law.explain",
      prompt: "State Coulomb's law in vector form and show that it obeys Newton's third law.",
      modelAnswer:
        "The force on charge q₂ due to q₁ separated by r₂₁ is F₂₁ = (1/4πε₀)(q₁q₂/r₂₁²) r̂₂₁, where r̂₂₁ is the unit vector from q₁ to q₂. Similarly F₁₂ = (1/4πε₀)(q₁q₂/r₁₂²) r̂₁₂. Since r₁₂ = r₂₁ and r̂₁₂ = −r̂₂₁, F₁₂ = −F₂₁: the forces are equal in magnitude and opposite in direction, as Newton's third law requires.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "coulombs-law.exam-epsilon",
          question: "What is the value of 1/4πε₀ in SI units?",
          modelAnswer: "About 9 × 10⁹ N m² C⁻².",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "coulombs-law.exam-ar-medium",
          question:
            "**Assertion (A):** The force between two charges is less in water than in air.\n**Reason (R):** Water has a large dielectric constant (about 80).",
          options: ar(0, [
            "Correct. F_medium = F_vacuum/K.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "coulombs-law.exam-find-r",
          question: "Two equal charges of 4 μC repel each other with a force of 1.6 N. Find their separation.",
          modelAnswer: "r² = kq²/F = 9 × 10⁹ × (4 × 10⁻⁶)²/1.6 = 0.09 m².\nSo r = 0.3 m.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "coulombs-law.exam-share",
          question: "Two identical metal spheres have charges +6 μC and −2 μC. They are touched and returned to the same separation. The force between them becomes:",
          options: [
            { text: "1/3 of the original, and repulsive", correct: true, feedback: "Yes. Each gets +2 μC: F ∝ 2 × 2 = 4, against 6 × 2 = 12 before." },
            { text: "the same, but repulsive", feedback: "After sharing, each has +2 μC: 4 vs 12." },
            { text: "zero", feedback: "Total +4 μC is shared: +2 μC each." },
            { text: "3 times the original", feedback: "It decreases: 4/12." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{r^2}", note: "Coulomb's law (vacuum)." },
        { tex: "\\varepsilon_0 = 8.854 \\times 10^{-12}\\ \\text{C}^2\\text{N}^{-1}\\text{m}^{-2}", note: "Permittivity of free space; $k = 9 \\times 10^9$ N m² C⁻²." },
        { tex: "F_{medium} = \\frac{F_{vacuum}}{K}", note: "K = dielectric constant." },
      ],
      points: [
        "Acts along the line joining the charges; obeys Newton's third law.",
        "Valid for point charges (sizes much less than separation).",
        "Electric force between protons ≈ 10³⁶ × gravity.",
      ],
      mistakes: ["Don't forget to square r.", "Don't use cm or μC without converting to SI."],
      examTips: ["State direction (attractive/repulsive) with the magnitude."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "coulombs-law.p-triple",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "If the distance between two point charges is tripled, the force between them becomes",
      "options": [
        {
          "text": "1/9 of its value",
          "correct": true,
          "feedback": "F ∝ 1/r²."
        },
        {
          "text": "9 times its value",
          "feedback": "It decreases."
        },
        {
          "text": "3 times its value",
          "feedback": "Larger distance, weaker force."
        },
        {
          "text": "1/3 of its value",
          "feedback": "Square the factor."
        }
      ]
    },
    {
      "id": "coulombs-law.p-ar-water",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Two charges attract each other less strongly in water than in air.\n**Reason (R):** Water is a good conductor of heat.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but heat conduction doesn't explain the weaker force (water's high dielectric constant does)."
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
      "id": "coulombs-law.p-force",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Two point charges of +5 μC and +2 μC are 10 cm apart in air. Find the force between them. What happens to the force if the distance is halved?",
      "modelAnswer": "F = kq₁q₂/r² = 9 × 10⁹ × 5 × 10⁻⁶ × 2 × 10⁻⁶/(0.1)².\nSo F = 0.09/0.01 = 9.0 N, repulsive.\nIf the distance is halved, the force becomes four times as large: 36 N."
    },
    {
      "id": "coulombs-law.p-case-spheres",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Two small identical metal spheres carry charges +4 μC and +1 μC and are placed 20 cm apart in air (k = 9 × 10⁹ N m² C⁻²). The figure shows the arrangement.",
      "parts": [
        {
          "kind": "mcq",
          "id": "coulombs-law.p-case-spheres-1",
          "question": "The force between them is",
          "options": [
            {
              "text": "0.9 N, attractive",
              "feedback": "Like charges repel."
            },
            {
              "text": "0.18 N, repulsive",
              "feedback": "Use r² not r."
            },
            {
              "text": "9 N, repulsive",
              "feedback": "Check r² = 0.04 m²."
            },
            {
              "text": "0.9 N, repulsive",
              "correct": true,
              "feedback": "9 × 10⁹ × 4 × 10⁻¹²/0.04."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "coulombs-law.p-case-spheres-2",
          "question": "The force on the +1 μC sphere compared with that on the +4 μC sphere is",
          "options": [
            {
              "text": "zero",
              "feedback": "Both feel the force."
            },
            {
              "text": "4 times smaller",
              "feedback": "The forces are equal in size."
            },
            {
              "text": "4 times larger",
              "feedback": "Equal in size."
            },
            {
              "text": "equal and opposite",
              "correct": true,
              "feedback": "Newton's third law."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "coulombs-law.p-case-spheres-3",
          "question": "If they touch and are put back 20 cm apart, each charge is",
          "options": [
            {
              "text": "+4 μC and +1 μC",
              "feedback": "Identical spheres share charge equally."
            },
            {
              "text": "+5 μC",
              "feedback": "The total is shared."
            },
            {
              "text": "+2.5 μC",
              "correct": true,
              "feedback": "Total +5 μC shared equally."
            },
            {
              "text": "zero",
              "feedback": "They keep the total +5 μC."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "coulombs-law.p-case-spheres-4",
          "question": "The new force is",
          "options": [
            {
              "text": "0.9 N",
              "feedback": "2.5 × 2.5 = 6.25 > 4."
            },
            {
              "text": "zero",
              "feedback": "Both are still charged."
            },
            {
              "text": "2.25 N",
              "feedback": "Check: 5.625 × 10⁻²/0.04."
            },
            {
              "text": "about 1.4 N",
              "correct": true,
              "feedback": "9 × 10⁹ × 6.25 × 10⁻¹²/0.04."
            }
          ]
        }
      ],
      "figure": {
        "alt": "Two small spheres 20 cm apart: the left one carries +4 μC and the right one +1 μC.",
        "panels": [
          {
            "type": "scene",
            "w": 260,
            "h": 110,
            "items": [
              {
                "circle": [
                  60,
                  50,
                  16
                ],
                "fill": "soft"
              },
              {
                "circle": [
                  200,
                  50,
                  12
                ],
                "fill": "soft"
              },
              {
                "text": "+4 μC",
                "at": [
                  60,
                  22
                ],
                "anchor": "middle"
              },
              {
                "text": "+1 μC",
                "at": [
                  200,
                  26
                ],
                "anchor": "middle"
              },
              {
                "line": [
                  60,
                  88,
                  200,
                  88
                ],
                "arrow": true,
                "thin": true
              },
              {
                "line": [
                  200,
                  88,
                  60,
                  88
                ],
                "arrow": true,
                "thin": true
              },
              {
                "text": "20 cm",
                "at": [
                  130,
                  104
                ],
                "anchor": "middle"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "coulombs-law.p-null",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Charges +16 μC and +4 μC are 60 cm apart. Where on the line joining them must a third charge be placed so that it feels no net force?",
      "modelAnswer": "The point must lie between the charges, where the forces are opposite; let it be x from the 16 μC charge.\nFor balance, 16/x² = 4/(0.6 − x)², so 4/x = 2/(0.6 − x), giving 2.4 − 4x = 2x.\nSo x = 0.4 m: 40 cm from the 16 μC charge (20 cm from the 4 μC charge), whatever the third charge is."
    },
    {
      "id": "coulombs-law.p-coulomb-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "State Coulomb's law in scalar and vector form. Show that the forces obey Newton's third law. How does the force change in a medium of dielectric constant K? Compare it with gravity.",
      "modelAnswer": "Coulomb's law: the force between two point charges is proportional to the product of the charges and inversely proportional to the square of the distance: F = (1/4πε₀)q₁q₂/r².\nIn vector form, the force on q₂ due to q₁ is F₂₁ = (1/4πε₀)(q₁q₂/r²) r̂₂₁, where r̂₂₁ points from q₁ to q₂.\nSince r̂₁₂ = −r̂₂₁, F₁₂ = −F₂₁: the forces are equal and opposite, as Newton's third law requires.\nIn a medium of dielectric constant K, the force is reduced to F/K.\nThe electric force between two protons is about 10³⁶ times their gravitational attraction."
    },
    {
      "id": "coulombs-law.p-share",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Two identical spheres with charges +8 μC and −2 μC attract with force F. After touching and returning to the same separation, the force is",
      "options": [
        {
          "text": "F, repulsive",
          "feedback": "Charges change: 3 × 3 = 9."
        },
        {
          "text": "9F/16, attractive",
          "feedback": "Both are now positive."
        },
        {
          "text": "zero",
          "feedback": "Total +6 μC is shared."
        },
        {
          "text": "9F/16, repulsive",
          "correct": true,
          "feedback": "Each gets +3 μC: 9 vs 16."
        }
      ]
    },
    {
      "id": "coulombs-law.p-tension",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Two small balls each carrying +1 μC are 4 cm apart, and a third ball carrying +4 μC is placed midway between them. Find (a) the net force on the 4 μC ball, (b) the force between the two 1 μC balls, (c) the force on each 1 μC ball due to the 4 μC ball.",
      "modelAnswer": "(a) The 4 μC ball is 2 cm from each 1 μC ball; the two repulsions are equal and opposite, so the net force on it is zero.\n(b) The force between the two 1 μC balls is kq²/r² = 9 × 10⁹ × 10⁻¹²/(0.04)² ≈ 5.6 N.\n(c) Each 1 μC ball is pushed outwards by the 4 μC ball with force 9 × 10⁹ × 4 × 10⁻¹²/(0.02)² = 90 N."
    },
  ],
  // practice-bank:end
};
