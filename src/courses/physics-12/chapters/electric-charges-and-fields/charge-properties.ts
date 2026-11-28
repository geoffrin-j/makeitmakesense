import type { Topic } from "../../schema";
import { ar } from "../shared";

export const chargeProperties: Topic = {
  id: "charge-properties",
  title: "Additivity, conservation and quantisation of charge",
  summary: "Charge adds like numbers, can't be created or destroyed, and always comes in whole-number multiples of one tiny amount.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A lab report says a tiny oil drop carries a charge of 2.4 × 10⁻¹⁹ C."],
      question: {
        kind: "mcq",
        id: "charge-properties.oil",
        question: "Why should you suspect the measurement?",
        options: [
          {
            text: "Charge must be a whole-number multiple of 1.6 × 10⁻¹⁹ C, and 2.4 × 10⁻¹⁹ C is 1.5 times that",
            correct: true,
            feedback: "Yes. Every observed charge is ne with n an integer. Half an electron's charge is never found on its own.",
          },
          { text: "Oil drops can't be charged", feedback: "They can: Millikan used charged oil drops. It's the value that's suspect." },
          { text: "The value is too large", feedback: "It's tiny. The problem is that it's not a whole multiple of e." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Additivity of charge",
      statement:
        "Charges are **scalars** that add algebraically, with their signs: a system with charges q₁, q₂, …, qₙ has total charge q₁ + q₂ + … + qₙ. For example, +1, +2, −3 and +5 units together make +5 units.",
    },
    {
      type: "name-it",
      term: "Conservation of charge",
      statement:
        "The total charge of an isolated system remains constant. Charge can be transferred from one body to another, but cannot be created or destroyed. Even when particles are created or destroyed, as when a neutron turns into a proton and an electron, the total charge before and after is the same.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "charge-properties.neutron",
        question: "A neutron decays into a proton, an electron and an antineutrino. What is the charge of the antineutrino?",
        options: [
          { text: "Zero", correct: true, feedback: "Yes. Before: 0. After: +e − e + q = 0, so q = 0." },
          { text: "+e", feedback: "Total charge is conserved: 0 = e − e + q." },
          { text: "−e", feedback: "The proton and electron already cancel." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Quantisation of charge",
      statement:
        "The charge on any body is an integral multiple of a basic unit, the magnitude of the electron's charge, $e = 1.602 \\times 10^{-19}$ C. Charge is transferred only in whole electrons.",
      formula: "q = ne, \\quad n = 0, \\pm1, \\pm2, \\dots",
    },
    {
      type: "chat",
      messages: [
        "Because e is so tiny, everyday charges involve huge numbers of electrons. A charge of 1 μC is about 6 × 10¹² electrons. At that scale the 'steps' of size e are invisible, so for large charges we can treat charge as continuous.",
      ],
    },
    {
      type: "trap",
      messages: ["A student needs to give a body exactly 1 C of charge by adding electrons."],
      question: {
        kind: "mcq",
        id: "charge-properties.one-coulomb",
        question: "About how many electrons is that?",
        options: [
          { text: "6.25 × 10¹⁸", correct: true, feedback: "Yes. n = q/e = 1/(1.6 × 10⁻¹⁹)." },
          { text: "1.6 × 10¹⁹", feedback: "Divide 1 by 1.6 × 10⁻¹⁹." },
          { text: "1.6 × 10⁻¹⁹", feedback: "That's the charge of one electron." },
        ],
      },
    },
    {
      type: "worked",
      problem: "How many electrons must be removed from a neutral body to give it a charge of +3.2 × 10⁻⁷ C? If you removed 10⁹ electrons every second, how long would it take?",
      steps: [
        "$n = \\frac{q}{e} = \\frac{3.2 \\times 10^{-7}}{1.6 \\times 10^{-19}}$ $= 2 \\times 10^{12}$ electrons.",
        "Time $= \\frac{2 \\times 10^{12}}{10^9}$ $= 2000$ s.",
      ],
      answer: "2 × 10¹² electrons; about 2000 s (33 minutes).",
    },
    {
      type: "explain-it",
      id: "charge-properties.explain",
      prompt: "State the three basic properties of electric charge, with an example of each.",
      modelAnswer:
        "Charge is additive: the total charge of a system is the algebraic sum of the individual charges, e.g. +2 C and −5 C make −3 C. Charge is conserved: the total charge of an isolated system stays constant; rubbing glass with silk gives them equal and opposite charges. Charge is quantised: any charge is an integral multiple of e = 1.6 × 10⁻¹⁹ C, written q = ne, because charge is transferred only in whole electrons.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "charge-properties.exam-quant",
          question: "What is meant by quantisation of charge?",
          modelAnswer: "The charge on any body is an integral multiple of the electronic charge: q = ne, n an integer.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "charge-properties.exam-ar-macro",
          question:
            "**Assertion (A):** Quantisation of charge can usually be ignored for large-scale charges.\n**Reason (R):** The basic unit of charge e is extremely small compared with everyday charges.",
          options: ar(0, [
            "Correct. Steps of 1.6 × 10⁻¹⁹ C are invisible in microcoulombs.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "charge-properties.exam-n",
          question: "A metal sphere has a charge of −4.8 × 10⁻¹⁸ C. How many excess electrons does it have?",
          modelAnswer: "n = q/e = 4.8 × 10⁻¹⁸/1.6 × 10⁻¹⁹.\n= 30 excess electrons.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "charge-properties.exam-possible",
          question: "Which of these is a possible charge on a body?",
          options: [
            { text: "4.8 × 10⁻¹⁹ C", correct: true, feedback: "Yes: 3e." },
            { text: "2.4 × 10⁻¹⁹ C", feedback: "That's 1.5e." },
            { text: "1.0 × 10⁻¹⁹ C", feedback: "Less than e." },
            { text: "3.0 × 10⁻¹⁹ C", feedback: "That's about 1.9e: not a whole number." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Additivity", meaning: "Total charge is the algebraic sum of individual charges." },
        { term: "Conservation", meaning: "The total charge of an isolated system is constant; charge is neither created nor destroyed." },
        { term: "Quantisation", meaning: "Any charge is an integral multiple of e: q = ne." },
      ],
      formulas: [{ tex: "q = ne", note: "$e = 1.602 \\times 10^{-19}$ C." }],
      points: ["1 C ≈ 6.25 × 10¹⁸ electrons.", "Charge is a scalar.", "For large charges, quantisation can be ignored."],
      mistakes: ["Don't forget charge signs when adding."],
      examTips: ["Check n is a whole number when asked whether a charge is possible."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "charge-properties.p-ar-quant",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A body can carry a charge of 4.8 × 10⁻¹⁹ C.\n**Reason (R):** The charge on any body must be less than the charge of one electron.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: charges are whole multiples of e, so they can be much larger than e."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true (3e); R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "charge-properties.p-electrons",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A body has a charge of +8 × 10⁻⁷ C. How many electrons has it lost?",
      "modelAnswer": "n = q/e = 8 × 10⁻⁷/1.6 × 10⁻¹⁹.\nSo n = 5 × 10¹² electrons have been removed."
    },
    {
      "id": "charge-properties.p-possible",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which of these charges is possible on an oil drop?",
      "options": [
        {
          "text": "5.6 × 10⁻¹⁹ C",
          "feedback": "3.5e."
        },
        {
          "text": "2.4 × 10⁻¹⁹ C",
          "feedback": "1.5e."
        },
        {
          "text": "4.8 × 10⁻¹⁹ C",
          "correct": true,
          "feedback": "3e."
        },
        {
          "text": "0.8 × 10⁻¹⁹ C",
          "feedback": "0.5e."
        }
      ]
    },
    {
      "id": "charge-properties.p-ar-conserve",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** In the decay of a neutron into a proton and an electron (and an antineutrino), charge is conserved.\n**Reason (R):** The total charge of an isolated system remains constant even when particles are created or destroyed.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. 0 = +e − e + 0."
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
  ],
  // practice-bank:end
};
