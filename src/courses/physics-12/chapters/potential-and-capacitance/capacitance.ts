import type { Topic } from "../../schema";
import { ar } from "../shared";

export const capacitance: Topic = {
  id: "capacitance",
  title: "Capacitors and capacitance",
  summary: "A camera flash stores charge for a few seconds, then dumps it in a millisecond. The part that stores it is a capacitor.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Two metal plates are connected to the terminals of a 9 V battery and then disconnected. They stay charged, +Q and −Q."],
      question: {
        kind: "mcq",
        id: "capacitance.store",
        question: "If you had connected a 18 V battery instead, how much charge would they store?",
        options: [
          { text: "2Q", correct: true, feedback: "Yes. Charge is proportional to the potential difference: Q = CV." },
          { text: "Q", feedback: "A larger voltage pushes more charge on." },
          { text: "4Q", feedback: "Q ∝ V, not V²." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Capacitor and capacitance",
      statement:
        "A **capacitor** is a system of two conductors separated by an insulator, carrying equal and opposite charges +Q and −Q. The ratio of the charge to the potential difference between them is constant: the **capacitance**. Its SI unit is the **farad** (1 F = 1 C V⁻¹); practical values are in μF, nF and pF.",
      formula: "C = \\frac{Q}{V}",
    },
    {
      type: "chat",
      messages: [
        "Capacitance depends only on the conductors' **sizes, shapes and separation** and on the **insulator** between them, not on Q or V. A large capacitance stores a lot of charge at a small voltage.",
        "Why bother? A strong field could break down the insulator; with a large C, you store charge at a safe voltage. Capacitors smooth power supplies, tune radios, store energy for camera flashes and defibrillators.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "capacitance.farad",
        question: "Is 1 F a large or small capacitance in practice?",
        options: [
          { text: "Very large: most capacitors are microfarads or smaller", correct: true, feedback: "Yes. A parallel plate capacitor with 1 mm gap would need plates about 10 km on a side for 1 F." },
          { text: "Very small", feedback: "1 F is a huge capacitance for ordinary capacitors." },
          { text: "Typical of everyday capacitors", feedback: "Typical ones are μF, nF, pF." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A capacitor's charge is doubled by connecting it to a higher voltage."],
      question: {
        kind: "mcq",
        id: "capacitance.constant",
        question: "What happens to its capacitance?",
        options: [
          { text: "It stays the same", correct: true, feedback: "Yes. V doubles too, so Q/V is unchanged: C depends on geometry and the dielectric." },
          { text: "It doubles", feedback: "C isn't set by Q or V." },
          { text: "It halves", feedback: "C is fixed by the capacitor's construction." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A 4.7 μF capacitor is connected across a 12 V supply. Find the charge stored. What voltage would store 100 μC?",
      steps: [
        "$Q = CV = 4.7 \\times 10^{-6} \\times 12$ $= 5.64 \\times 10^{-5}$ C ≈ 56 μC.",
        "$V = \\frac{Q}{C} = \\frac{100 \\times 10^{-6}}{4.7 \\times 10^{-6}}$ $\\approx 21$ V.",
      ],
      answer: "About 56 μC; about 21 V.",
    },
    {
      type: "explain-it",
      id: "capacitance.explain",
      prompt: "What is a capacitor and on what does its capacitance depend?",
      modelAnswer:
        "A capacitor is a pair of conductors separated by an insulator (dielectric), holding equal and opposite charges. Its capacitance is the ratio of the charge on either conductor to the potential difference between them, C = Q/V, measured in farads. It does not depend on the charge or the voltage, only on the size and shape of the conductors, the distance between them and the dielectric constant of the insulator between them.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "capacitance.exam-define",
          question: "Define capacitance and give its SI unit.",
          modelAnswer: "The ratio of the charge on a conductor to its potential (or of charge to potential difference for a capacitor): C = Q/V; unit farad (F).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "capacitance.exam-ar-dep",
          question:
            "**Assertion (A):** The capacitance of a capacitor doesn't change when the voltage across it is changed.\n**Reason (R):** The charge on a capacitor is proportional to the voltage across it.",
          options: ar(0, [
            "Correct. Q/V stays constant.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "capacitance.exam-num",
          question: "A capacitor stores 60 μC at 20 V. Find its capacitance and the charge at 50 V.",
          modelAnswer: "C = Q/V = 60 × 10⁻⁶/20 = 3 × 10⁻⁶ F = 3 μF.\nAt 50 V, Q = CV = 3 × 10⁻⁶ × 50 = 150 μC.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "capacitance.exam-graph",
          question: "A graph of charge Q against voltage V for a capacitor is a straight line through the origin. Its slope is:",
          options: [
            { text: "the capacitance", correct: true, feedback: "Yes. Q = CV." },
            { text: "the energy stored", feedback: "Energy is the area under the V–Q graph." },
            { text: "1/C", feedback: "Q against V has slope C." },
            { text: "the current", feedback: "Not here." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Capacitor", meaning: "Two conductors separated by an insulator, carrying charges +Q and −Q." },
        { term: "Capacitance", meaning: "C = Q/V; unit farad (F = C V⁻¹)." },
      ],
      formulas: [{ tex: "C = \\frac{Q}{V}", note: "Depends on geometry and dielectric only." }],
      points: ["1 F is huge: typical values μF, nF, pF.", "Large C stores charge at a lower, safer voltage.", "Uses: smoothing, tuning, flash units, defibrillators."],
      mistakes: ["Don't say C depends on Q or V."],
      examTips: ["Convert μF to F before calculating."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "capacitance.p-farad",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "One farad is equal to",
      "options": [
        {
          "text": "one coulomb per metre",
          "feedback": "That's a linear charge density."
        },
        {
          "text": "one joule per coulomb",
          "feedback": "That's the volt."
        },
        {
          "text": "one coulomb per volt",
          "correct": true,
          "feedback": "C = Q/V."
        },
        {
          "text": "one volt per coulomb",
          "feedback": "That's the inverse."
        }
      ]
    },
    {
      "id": "capacitance.p-ar-charge",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The capacitance of a capacitor is unchanged when the charge on it is doubled.\n**Reason (R):** Capacitance is proportional to the charge stored on a capacitor.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: C depends only on geometry and the dielectric."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true (V doubles too); R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "capacitance.p-define-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Define the capacitance of a capacitor. Name two factors on which it depends.",
      "modelAnswer": "Capacitance is the ratio of the charge on either conductor to the potential difference between them, C = Q/V.\nIt depends on the size and separation of the conductors and on the dielectric between them."
    },
  ],
  // practice-bank:end
};
