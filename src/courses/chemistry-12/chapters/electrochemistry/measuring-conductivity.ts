import type { Topic } from "../../schema";
import { ar } from "../shared";

export const measuringConductivity: Topic = {
  id: "measuring-conductivity",
  title: "Measuring conductivity",
  summary: "You can't measure the length and area of a liquid conductor with a ruler, so you calibrate the cell once with a known KCl solution: the cell constant.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["To measure a solution's resistance, a student connects a battery across two electrodes dipped in copper sulphate solution. After a while, copper starts building up on one electrode."],
      question: {
        kind: "mcq",
        id: "measuring-conductivity.dc",
        question: "Why is a direct current a bad idea here?",
        options: [
          {
            text: "DC electrolyses the solution, changing its composition and coating the electrodes",
            correct: true,
            feedback: "Yes. That's why conductivity is measured with alternating current, which reverses before any real electrolysis happens.",
          },
          { text: "DC is too weak to pass through solutions", feedback: "DC passes fine; the problem is that it decomposes the electrolyte." },
          { text: "DC makes the solution freeze", feedback: "The issue is electrolysis, not temperature." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Two problems with measuring a solution's resistance. First, **direct current** causes electrolysis, so an **alternating current** source is used. Second, the solution's \"wire\" has no measurable length or cross-section.",
        "The solution sits in a **conductivity cell**: two platinum electrodes coated with platinum black, a fixed distance $l$ apart, each of area $A$. Since $R = \\rho\\dfrac{l}{A} = \\dfrac{1}{\\kappa}\\cdot\\dfrac{l}{A}$, everything about the cell's shape is in one number, $l/A$.",
      ],
    },
    {
      type: "name-it",
      term: "Cell constant (G*)",
      statement:
        "The **cell constant** $G^* = \\dfrac{l}{A}$ (unit m⁻¹ or cm⁻¹) depends only on the conductivity cell. Then $\\kappa = \\dfrac{G^*}{R}$, or $G^* = R\\,\\kappa$. It is found by measuring the resistance of the cell filled with a solution of known conductivity, usually KCl of a known concentration at a known temperature.",
    },
    {
      type: "chat",
      messages: [
        "The resistance itself is found with a **Wheatstone bridge** fed by an AC oscillator. The conductivity cell is one arm. A detector (headphones, or an electronic detector) shows the balance point: no current through it.",
        "At balance, the unknown resistance follows from the other three arms. Then $\\kappa = G^*/R$ and $\\Lambda_m = \\kappa/c$.",
      ],
    },
    {
      type: "predict",
      messages: ["A conductivity cell has $G^*$ = 1.5 cm⁻¹. Filled with a solution, it shows a resistance of 300 Ω."],
      question: {
        kind: "mcq",
        id: "measuring-conductivity.kappa",
        question: "What is the solution's conductivity?",
        options: [
          { text: "0.005 S cm⁻¹", correct: true, feedback: "Yes. κ = G*/R = 1.5 / 300." },
          { text: "450 S cm⁻¹", feedback: "That's G* × R. Conductivity is G*/R." },
          { text: "200 S cm⁻¹", feedback: "Divide G* by R, not R by G*." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A conductivity cell filled with 0.010 M KCl (κ = 0.141 S m⁻¹ at 298 K) has a resistance of 85 Ω. Filled with a 0.0020 M solution of an electrolyte, its resistance is 520 Ω. Find the cell constant and the molar conductivity of the electrolyte.",
      steps: [
        "$G^* = R\\kappa = 85 \\times 0.141$ $= 12.0$ m⁻¹ (= 0.120 cm⁻¹).",
        "Electrolyte: $\\kappa = \\dfrac{G^*}{R} = \\dfrac{12.0}{520}$ $= 0.0231$ S m⁻¹.",
        "$c = 0.0020$ mol L⁻¹ $= 2.0$ mol m⁻³, so $\\Lambda_m = \\dfrac{\\kappa}{c} = \\dfrac{0.0231}{2.0}$ $= 1.15 \\times 10^{-2}$ S m² mol⁻¹.",
      ],
      answer: "$G^*$ = 12.0 m⁻¹; $\\Lambda_m$ ≈ 0.0115 S m² mol⁻¹ (115 S cm² mol⁻¹).",
    },
    {
      type: "trap",
      messages: ["In the SI calculation, a student divides κ (S m⁻¹) by c = 0.0020 mol L⁻¹ directly."],
      question: {
        kind: "mcq",
        id: "measuring-conductivity.units",
        question: "What's wrong?",
        options: [
          {
            text: "c must be in mol m⁻³ (× 1000) to match κ in S m⁻¹",
            correct: true,
            feedback: "Yes. 1 mol L⁻¹ = 1000 mol m⁻³. Mixing litres with metres gives an answer 1000 times too big.",
          },
          { text: "Nothing: units cancel automatically", feedback: "Litres and cubic metres differ by 1000; they don't cancel." },
          { text: "κ should be multiplied by c", feedback: "Λm = κ/c is right; the units of c are the problem." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "measuring-conductivity.explain",
      prompt: "What is the cell constant? Explain how the conductivity of an electrolyte solution is measured.",
      modelAnswer:
        "The cell constant G* is the ratio l/A of the distance between the electrodes of a conductivity cell to their area of cross-section; it depends only on the cell. It is found by filling the cell with a KCl solution of known conductivity and measuring its resistance: G* = Rκ. The cell is then filled with the solution under test and its resistance R is measured with a Wheatstone bridge fed by an alternating current, which avoids electrolysis, using a detector to find the balance point. The conductivity is then κ = G*/R, and the molar conductivity is Λm = κ/c.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "measuring-conductivity.exam-ac",
          question: "Why is alternating current used to measure the resistance of an electrolyte solution?",
          modelAnswer: "Direct current would electrolyse the solution, changing its concentration and the electrodes.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "measuring-conductivity.exam-ar",
          question:
            "**Assertion (A):** The cell constant of a conductivity cell depends on the solution placed in it.\n**Reason (R):** Cell constant is the ratio of the distance between the electrodes to their area of cross-section.",
          options: ar(3, [
            "A is false: G* depends only on the cell's geometry.",
            "A is false.",
            "A is false, R is true.",
            "Correct. A is false; R shows G* is purely geometric.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "measuring-conductivity.exam-calc",
          question: "A cell with cell constant 0.75 cm⁻¹ has a resistance of 1500 Ω when filled with 0.0050 M solution of a salt. Find κ and Λm.",
          modelAnswer: "κ = G*/R = 0.75 ÷ 1500 = 5.0 × 10⁻⁴ S cm⁻¹.\nΛm = 1000κ/c = 1000 × 5.0 × 10⁻⁴ ÷ 0.0050 = 100 S cm² mol⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "measuring-conductivity.exam-swap",
          question: "The same cell is filled first with solution X (R = 200 Ω) and then with Y (R = 800 Ω). The ratio κ(X) : κ(Y) is",
          options: [
            { text: "4 : 1", correct: true, feedback: "Yes. κ = G*/R with the same G*: lower resistance, higher conductivity." },
            { text: "1 : 4", feedback: "κ is inversely proportional to R." },
            { text: "1 : 1", feedback: "Different resistances mean different conductivities." },
            { text: "It depends on G*", feedback: "G* is the same cell, so it cancels in the ratio." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Cell constant (G*)", meaning: "The ratio l/A for a conductivity cell (distance between electrodes ÷ area); unit m⁻¹ or cm⁻¹." }],
      formulas: [
        { tex: "G^* = \\dfrac{l}{A} = R\\,\\kappa", note: "Found with a KCl solution of known κ." },
        { tex: "\\kappa = \\dfrac{G^*}{R}", note: "" },
      ],
      points: [
        "Use AC (not DC) to avoid electrolysis; Pt electrodes coated with platinum black.",
        "Resistance measured with a Wheatstone bridge, AC oscillator and detector.",
        "1 mol L⁻¹ = 1000 mol m⁻³.",
      ],
      mistakes: ["κ = G*/R, not G* × R.", "Match units: κ in S m⁻¹ needs c in mol m⁻³."],
      examTips: ["Find G* first from the standard KCl, then κ, then Λm."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "measuring-conductivity.p-cell-const",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Define the cell constant. A conductivity cell filled with a KCl solution of conductivity 0.0258 S cm⁻¹ has a resistance of 50 Ω. Find the cell constant.",
      "modelAnswer": "The cell constant G* of a conductivity cell is the ratio l/A of the distance between the electrodes to their area.\nG* = R × κ, since κ = G*/R.\nG* = 50 × 0.0258 = 1.29 cm⁻¹."
    },
    {
      "id": "measuring-conductivity.p-kappa-from",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A cell of constant 1.2 cm⁻¹ filled with a solution shows a resistance of 240 Ω. The conductivity is",
      "options": [
        {
          "text": "200 S cm⁻¹",
          "feedback": "Divide G* by R."
        },
        {
          "text": "5.0 × 10⁻² S cm⁻¹",
          "feedback": "1.2 ÷ 240 = 0.005."
        },
        {
          "text": "5.0 × 10⁻³ S cm⁻¹",
          "correct": true,
          "feedback": "κ = G*/R."
        },
        {
          "text": "288 S cm⁻¹",
          "feedback": "That's G* × R."
        }
      ]
    },
    {
      "id": "measuring-conductivity.p-ar-ac",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Alternating current is used to measure the resistance of an electrolyte solution.\n**Reason (R):** Direct current passes through a solution without causing any chemical change.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: DC causes electrolysis."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true precisely because DC would electrolyse the solution."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "measuring-conductivity.p-why-ac",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is the resistance of an electrolyte measured with alternating current, using electrodes coated with platinum black?",
      "modelAnswer": "Direct current would electrolyse the solution, changing its composition and depositing products on the electrodes.\nPlatinum is inert, and the platinum black coating gives a large surface that reduces the build-up of products (polarisation) at the electrodes."
    },
    {
      "id": "measuring-conductivity.p-case-cell",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A conductivity cell is calibrated with 0.10 M KCl, whose conductivity is 0.0129 S cm⁻¹ at 298 K; the resistance is 100 Ω. The same cell filled with 0.050 M NaCl shows a resistance of 222 Ω.",
      "parts": [
        {
          "kind": "mcq",
          "id": "measuring-conductivity.p-case-cell-1",
          "question": "The cell constant is",
          "options": [
            {
              "text": "1.29 cm⁻¹",
              "correct": true,
              "feedback": "G* = Rκ = 100 × 0.0129."
            },
            {
              "text": "7750 cm⁻¹",
              "feedback": "G* = Rκ, not R/κ."
            },
            {
              "text": "129 cm⁻¹",
              "feedback": "100 × 0.0129 = 1.29."
            },
            {
              "text": "0.0129 cm⁻¹",
              "feedback": "Multiply by R."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "measuring-conductivity.p-case-cell-2",
          "question": "The conductivity of the NaCl solution is about",
          "options": [
            {
              "text": "0.0129 S cm⁻¹",
              "feedback": "That's the KCl."
            },
            {
              "text": "5.81 × 10⁻³ S cm⁻¹",
              "correct": true,
              "feedback": "1.29 ÷ 222."
            },
            {
              "text": "286 S cm⁻¹",
              "feedback": "κ = G*/R."
            },
            {
              "text": "1.29 S cm⁻¹",
              "feedback": "Divide by R."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "measuring-conductivity.p-case-cell-3",
          "question": "Its molar conductivity is about",
          "options": [
            {
              "text": "5.81 S cm² mol⁻¹",
              "feedback": "Multiply by 1000 and divide by c."
            },
            {
              "text": "2.9 × 10⁻⁴ S cm² mol⁻¹",
              "feedback": "Divide by c, don't multiply."
            },
            {
              "text": "0.116 S cm² mol⁻¹",
              "feedback": "Check the factor 1000."
            },
            {
              "text": "116 S cm² mol⁻¹",
              "correct": true,
              "feedback": "1000 × 5.81 × 10⁻³ ÷ 0.050."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "measuring-conductivity.p-case-cell-4",
          "question": "The molar conductivity of the 0.10 M KCl standard is",
          "options": [
            {
              "text": "12.9 S cm² mol⁻¹",
              "feedback": "Check the factor 1000."
            },
            {
              "text": "1.29 S cm² mol⁻¹",
              "feedback": "That's the cell constant's number."
            },
            {
              "text": "1290 S cm² mol⁻¹",
              "feedback": "Divide by 0.10, giving 129."
            },
            {
              "text": "129 S cm² mol⁻¹",
              "correct": true,
              "feedback": "1000 × 0.0129 ÷ 0.10."
            }
          ]
        }
      ]
    },
    {
      "id": "measuring-conductivity.p-lam-100",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A cell with constant 1.0 cm⁻¹ filled with a 0.10 M solution has a resistance of 100 Ω. Λm of the solution is",
      "options": [
        {
          "text": "100 S cm² mol⁻¹",
          "correct": true,
          "feedback": "κ = 0.010 S cm⁻¹; Λm = 1000 × 0.010 / 0.10."
        },
        {
          "text": "1000 S cm² mol⁻¹",
          "feedback": "κ = G*/R = 0.010, not 0.10."
        },
        {
          "text": "10 S cm² mol⁻¹",
          "feedback": "Check the factor 1000."
        },
        {
          "text": "0.010 S cm² mol⁻¹",
          "feedback": "That's κ, in S cm⁻¹."
        }
      ]
    },
    {
      "id": "measuring-conductivity.p-same-cell",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "The same conductivity cell has a resistance of 520 Ω with a KCl solution of κ = 0.0025 S cm⁻¹, and 260 Ω with a solution X. Find the conductivity of X.",
      "modelAnswer": "With the same cell, G* = R × κ is constant, so κ(X) × 260 = 0.0025 × 520.\nκ(X) = 0.0025 × 520 ÷ 260 = 0.0050 S cm⁻¹."
    },
  ],
  // practice-bank:end
};
