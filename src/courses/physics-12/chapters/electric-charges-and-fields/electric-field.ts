import type { Topic } from "../../schema";
import { ar } from "../shared";

export const electricField: Topic = {
  id: "electric-field",
  title: "Electric field",
  summary: "A charge changes the space around it. Any other charge placed there feels a force: that's the electric field at work.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A charge Q sits alone. Nothing else is nearby. Later you bring a small test charge q close to it, and it is pushed away."],
      question: {
        kind: "mcq",
        id: "electric-field.before",
        question: "Was there anything at that point before q arrived?",
        options: [
          {
            text: "Yes: an electric field set up by Q, waiting to act on any charge placed there",
            correct: true,
            feedback: "Yes. The field exists whether or not a test charge is present. The test charge just reveals it.",
          },
          { text: "No: the force appears only when two charges meet", feedback: "Thinking of Q as filling space with a field explains forces at a distance, and how changes spread at the speed of light." },
          { text: "Only empty space with no properties", feedback: "Q gives every point around it an electric field." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Electric field",
      statement:
        "The electric field at a point is the force per unit positive test charge placed there (the test charge so small that it doesn't disturb the source charges). It is a vector; its SI unit is N C⁻¹ (= V m⁻¹).",
      formula: "\\vec E = \\lim_{q \\to 0}\\frac{\\vec F}{q}",
    },
    {
      type: "chat",
      messages: [
        "For a point charge Q, the force on q at distance r is $kQq/r^2$, so the field is $E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2}$, pointing radially **away** from a positive Q and **towards** a negative Q.",
        "Once you know $\\vec E$ at a point, the force on any charge q placed there is simply $\\vec F = q\\vec E$: along $\\vec E$ for positive q, opposite for negative q.",
      ],
    },
    {
      type: "name-it",
      term: "Field of a point charge and of a system of charges",
      statement:
        "For a point charge, $E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2}$ radially. For several charges, the field at a point is the **vector sum** of the fields due to each charge (superposition):",
      formula: "\\vec E = \\sum_i \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_i}{r_{iP}^2}\\hat r_{iP}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "electric-field.midpoint",
        question: "Charges +q and −q are a distance d apart. At the midpoint, the field is:",
        options: [
          {
            text: "2 × kq/(d/2)², pointing towards −q",
            correct: true,
            feedback: "Yes. Both fields point from + to − at the midpoint, so they add: 8kq/d².",
          },
          { text: "zero", feedback: "That's for two like charges. Here both fields point the same way." },
          { text: "kq/(d/2)², towards +q", feedback: "The fields add and point towards −q." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Why bother with fields? In electrostatics they're a convenient tool. But when charges move, their influence spreads at the speed of light, not instantly. The field carries the influence, and energy, through space: it is physically real.",
      ],
    },
    {
      type: "trap",
      messages: ["An electron is placed in a field of 10⁴ N C⁻¹ pointing east."],
      question: {
        kind: "mcq",
        id: "electric-field.electron",
        question: "Which way is the force on it?",
        options: [
          { text: "West", correct: true, feedback: "Yes. F = qE with q negative: opposite to E. Size 1.6 × 10⁻¹⁵ N." },
          { text: "East", feedback: "That's for a positive charge." },
          { text: "No force: the field is for positive charges only", feedback: "Any charge feels F = qE." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the electric field 20 cm from a point charge of +4.0 nC, and the force on a −2.0 μC charge placed there.",
      steps: [
        "$E = \\frac{9 \\times 10^9 \\times 4.0 \\times 10^{-9}}{(0.20)^2}$ $= \\frac{36}{0.04}$ $= 900$ N C⁻¹, pointing away from the charge.",
        "$F = qE = 2.0 \\times 10^{-6} \\times 900$ $= 1.8 \\times 10^{-3}$ N, directed towards the +4.0 nC charge (q is negative).",
      ],
      answer: "E = 900 N C⁻¹ outwards; F = 1.8 × 10⁻³ N towards the charge.",
    },
    {
      type: "explain-it",
      id: "electric-field.explain-test",
      prompt: "Why is the test charge used to define the electric field taken to be very small?",
      modelAnswer:
        "The test charge exerts forces on the source charges too. If it were large, it could move or redistribute the source charges (for example on a conductor) and so change the very field we want to measure. Taking the limit of a vanishingly small test charge ensures that the field measured, E = F/q, is the field of the source charges alone.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "electric-field.exam-unit",
          question: "Write the SI unit of electric field.",
          modelAnswer: "N C⁻¹ (equivalently V m⁻¹).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "electric-field.exam-ar-inverse",
          question:
            "**Assertion (A):** The field of a point charge falls to one ninth when the distance is tripled.\n**Reason (R):** The field of a point charge is inversely proportional to the distance.",
          options: ar(2, [
            "R is false: E ∝ 1/r².",
            "R is false.",
            "Correct. A is true (1/3² = 1/9); R is false: it's inversely proportional to r².",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "electric-field.exam-null",
          question: "Charges +9 μC and +4 μC are 10 cm apart. Where between them is the field zero?",
          modelAnswer: "At distance x from the 9 μC charge, 9/x² = 4/(0.10 − x)², so 3/x = 2/(0.10 − x).\nThis gives x = 0.06 m: 6 cm from the 9 μC charge (4 cm from the 4 μC charge).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "electric-field.exam-accel",
          question: "An electron is released from rest in a uniform field of 2 × 10⁴ N C⁻¹. Its acceleration is about (m_e = 9.1 × 10⁻³¹ kg):",
          options: [
            { text: "3.5 × 10¹⁵ m s⁻²", correct: true, feedback: "Yes. a = eE/m = 1.6 × 10⁻¹⁹ × 2 × 10⁴/9.1 × 10⁻³¹." },
            { text: "3.2 × 10⁻¹⁵ m s⁻²", feedback: "That's the force in N. Divide by the mass." },
            { text: "2 × 10⁴ m s⁻²", feedback: "Use a = eE/m." },
            { text: "1.9 × 10¹² m s⁻²", feedback: "That's for a proton." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Electric field", meaning: "The force per unit (vanishingly small) positive test charge at a point: E = F/q. A vector, unit N C⁻¹." }],
      formulas: [
        { tex: "E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2}", note: "Point charge; radially outwards for +Q." },
        { tex: "\\vec F = q\\vec E", note: "Force on a charge in a field." },
      ],
      points: [
        "Field of several charges: vector sum (superposition).",
        "Negative charges feel a force opposite to E.",
        "Fields carry influence at finite speed: they are physical.",
      ],
      mistakes: ["Don't use the test charge's value in E for a point charge Q.", "Don't forget direction for negative charges."],
      examTips: ["For null points between like charges, take square roots of the ratio."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "electric-field.p-unit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The SI unit of electric field is",
      "options": [
        {
          "text": "C m",
          "feedback": "That's dipole moment."
        },
        {
          "text": "N m² C⁻¹",
          "feedback": "That's flux."
        },
        {
          "text": "C N⁻¹",
          "feedback": "It's force per charge."
        },
        {
          "text": "N C⁻¹",
          "correct": true,
          "feedback": "Force per unit charge (also V m⁻¹)."
        }
      ]
    },
    {
      "id": "electric-field.p-point-field",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Find the electric field 30 cm from a point charge of 2 nC.",
      "modelAnswer": "E = kq/r² = 9 × 10⁹ × 2 × 10⁻⁹/(0.30)².\nSo E = 18/0.09 = 200 N C⁻¹, directed away from the charge."
    },
    {
      "id": "electric-field.p-ar-test",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The test charge used to measure an electric field should be very small.\n**Reason (R):** A large test charge could disturb the distribution of the source charges.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. It would change the field it measures."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R explains A."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "Both are true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "electric-field.p-near-charge",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Find the field 5 cm from a 5 nC charge, and the force on an electron placed there.",
      "modelAnswer": "E = kq/r² = 9 × 10⁹ × 5 × 10⁻⁹/(0.05)² = 1.8 × 10⁴ N C⁻¹, away from the charge.\nThe force on the electron is eE = 1.6 × 10⁻¹⁹ × 1.8 × 10⁴ ≈ 2.9 × 10⁻¹⁵ N, towards the charge."
    },
    {
      "id": "electric-field.p-case-oil",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "In an oil-drop experiment, a tiny oil drop carrying 3 extra electrons is held still between two horizontal plates. The field between the plates is 2 × 10⁴ N C⁻¹, directed downwards, so the force on the negative drop is upwards. Take g = 9.8 m s⁻².",
      "parts": [
        {
          "kind": "mcq",
          "id": "electric-field.p-case-oil-1",
          "question": "The charge on the drop is",
          "options": [
            {
              "text": "−1.6 × 10⁻¹⁹ C",
              "feedback": "There are three electrons."
            },
            {
              "text": "−3 C",
              "feedback": "Multiply by e."
            },
            {
              "text": "−4.8 × 10⁻¹⁹ C",
              "correct": true,
              "feedback": "3 × (−1.6 × 10⁻¹⁹)."
            },
            {
              "text": "+4.8 × 10⁻¹⁹ C",
              "feedback": "Extra electrons make it negative."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-field.p-case-oil-2",
          "question": "For the drop to be held still, the electric force must",
          "options": [
            {
              "text": "be zero",
              "feedback": "It must cancel gravity."
            },
            {
              "text": "act downwards",
              "feedback": "It must balance the weight."
            },
            {
              "text": "be twice the weight",
              "feedback": "They must be equal."
            },
            {
              "text": "balance its weight, acting upwards",
              "correct": true,
              "feedback": "qE = mg."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-field.p-case-oil-3",
          "question": "The electric force on the drop is",
          "options": [
            {
              "text": "2 × 10⁴ N",
              "feedback": "That's E."
            },
            {
              "text": "9.6 × 10⁻¹⁹ N",
              "feedback": "Multiply by 2 × 10⁴."
            },
            {
              "text": "4.8 × 10⁻¹⁵ N",
              "feedback": "Check: 4.8 × 2 = 9.6."
            },
            {
              "text": "9.6 × 10⁻¹⁵ N",
              "correct": true,
              "feedback": "4.8 × 10⁻¹⁹ × 2 × 10⁴."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "electric-field.p-case-oil-4",
          "question": "The mass of the drop is about",
          "options": [
            {
              "text": "1 × 10⁻¹⁰ kg",
              "feedback": "Check the powers of ten."
            },
            {
              "text": "4.9 × 10⁻¹⁶ kg",
              "feedback": "qE/g ≈ 9.8 × 10⁻¹⁶ kg."
            },
            {
              "text": "9.8 × 10⁻¹⁶ kg",
              "correct": true,
              "feedback": "qE/g = 9.6 × 10⁻¹⁵/9.8."
            },
            {
              "text": "9.6 × 10⁻¹⁵ kg",
              "feedback": "Divide the force by g."
            }
          ]
        }
      ]
    },
    {
      "id": "electric-field.p-electron-acc",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An electron is released in a uniform field of 1000 N C⁻¹. Its acceleration is about",
      "options": [
        {
          "text": "1.6 × 10⁻¹⁶ m s⁻²",
          "feedback": "That's the force in N."
        },
        {
          "text": "1.0 × 10¹¹ m s⁻²",
          "feedback": "That's closer to a proton's."
        },
        {
          "text": "9.8 m s⁻²",
          "feedback": "Gravity is negligible here."
        },
        {
          "text": "1.8 × 10¹⁴ m s⁻²",
          "correct": true,
          "feedback": "eE/m = 1.6 × 10⁻¹⁹ × 10³/9.1 × 10⁻³¹."
        }
      ]
    },
    {
      "id": "electric-field.p-two-charges",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Charges +4 μC and −1 μC are 30 cm apart. Find a point on the line joining them, other than at infinity, where the field is zero.",
      "modelAnswer": "Between the charges both fields point the same way (towards −1 μC), so the null point lies outside, beyond the smaller charge.\nAt distance x beyond the −1 μC charge: 4/(0.3 + x)² = 1/x², so 2x = 0.3 + x.\nSo x = 0.3 m: 30 cm beyond the −1 μC charge (60 cm from the +4 μC charge)."
    },
    {
      "id": "electric-field.p-superpose-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Define electric field. Charges +3 nC and −3 nC are at points 0.20 m apart. Find the field at the midpoint and at a point 0.20 m from each charge (equilateral position). (k = 9 × 10⁹ N m² C⁻²)",
      "modelAnswer": "The electric field at a point is the force per unit positive test charge placed there: E = F/q.\nAt the midpoint, each charge is 0.10 m away and gives E = 9 × 10⁹ × 3 × 10⁻⁹/0.01 = 2700 N C⁻¹, both pointing towards −3 nC.\nSo the field at the midpoint is 5400 N C⁻¹, directed towards the negative charge.\nAt the equilateral point, each field has size 9 × 10⁹ × 3 × 10⁻⁹/0.04 = 675 N C⁻¹, one away from +q and one towards −q, at 120° to each other.\nTheir resultant is 675 N C⁻¹, parallel to the line from +q to −q."
    },
  ],
  // practice-bank:end
};
