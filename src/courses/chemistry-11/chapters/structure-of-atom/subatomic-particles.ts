import type { Topic } from "../../schema";
import { ar } from "../shared";

export const subatomicParticles: Topic = {
  id: "subatomic-particles",
  title: "Electrons, protons and neutrons",
  summary: "Dalton's 'indivisible' atom turned out to have parts. A glowing glass tube revealed the first one.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: [
        "In the 1800s, scientists sealed metal plates in a glass tube, pumped out most of the air and applied a very high voltage. A beam, called **cathode rays**, streamed from the negative plate (cathode).",
        "When the beam passed between two charged plates, it bent towards the positive plate.",
      ],
      question: {
        kind: "mcq",
        id: "subatomic-particles.cathode",
        question: "What does that tell you about cathode rays?",
        options: [
          { text: "They are negatively charged", correct: true, feedback: "Yes. Opposite charges attract, so the rays carry negative charge." },
          { text: "They are positively charged", feedback: "Positive particles would bend towards the negative plate." },
          { text: "They have no charge", feedback: "Uncharged particles wouldn't bend in an electric field." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Cathode rays travel in straight lines, carry negative charge, and behave the same whatever metal or gas is used. So these particles must be in **every** atom: **electrons**.",
        "In 1897, J. J. Thomson measured their charge-to-mass ratio by bending them with electric and magnetic fields: $e/m_e = 1.758820 \\times 10^{11}$ C kg⁻¹.",
      ],
    },
    {
      type: "predict",
      messages: [
        "In 1909, Millikan measured the charges on tiny oil drops. He found values like 3.2, 4.8 and 8.0 × 10⁻¹⁹ C, but never anything in between certain steps.",
      ],
      question: {
        kind: "mcq",
        id: "subatomic-particles.millikan",
        question: "What does that suggest?",
        options: [
          {
            text: "Charge comes in whole-number multiples of about 1.6 × 10⁻¹⁹ C",
            correct: true,
            feedback: "Yes. That smallest unit is the charge on one electron.",
          },
          { text: "Each drop has a random charge", feedback: "They all turn out to be multiples of one small unit: 2×, 3×, 5× 1.6 × 10⁻¹⁹ C." },
        ],
      },
    },
    {
      type: "name-it",
      term: "The electron",
      statement:
        "Charge $-1.602176 \\times 10^{-19}$ C (Millikan, oil drop experiment). Combined with Thomson's $e/m_e$, its mass is $9.1094 \\times 10^{-31}$ kg.",
      formula: "m_e = \\dfrac{e}{e/m_e} = \\dfrac{1.602176 \\times 10^{-19}}{1.758820 \\times 10^{11}} = 9.1094 \\times 10^{-31}\\ \\text{kg}",
    },
    {
      type: "chat",
      messages: [
        "Positive **canal (anode) rays** were found in modified discharge tubes. Their charge-to-mass ratio depends on the gas; the lightest, from hydrogen, is the **proton**: charge +1.602176 × 10⁻¹⁹ C, mass 1.67262 × 10⁻²⁷ kg.",
        "In 1932, Chadwick bombarded beryllium with α-particles and found neutral particles slightly heavier than protons: **neutrons** (1.67493 × 10⁻²⁷ kg).",
      ],
    },
    {
      type: "trap",
      messages: ["Charge-to-mass ratio, $e/m$, compares how much charge each kilogram carries."],
      question: {
        kind: "mcq",
        id: "subatomic-particles.em",
        question: "Which particle has the largest $e/m$?",
        options: [
          { text: "Electron", correct: true, feedback: "Yes. Same size of charge as a proton, but about 1836 times lighter." },
          { text: "Proton", feedback: "Same charge as the electron, but far heavier, so a smaller e/m." },
          { text: "Neutron", feedback: "Neutrons have no charge: e/m = 0." },
          { text: "α-particle", feedback: "Twice the charge, but about four times the proton's mass: smaller than the proton's e/m." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Thomson found $e/m_e = 1.759 \\times 10^{11}$ C kg⁻¹ for the electron, and Millikan found $e = 1.602 \\times 10^{-19}$ C. Use them to find the mass of an electron.",
      steps: [
        "Rearrange $e/m_e$ to get $m_e$: $m_e = e \\div (e/m_e)$.",
        "$m_e$ = (1.602 × 10⁻¹⁹ C) ÷ (1.759 × 10¹¹ C kg⁻¹).",
        "The coulombs cancel, leaving kilograms: 1.602 ÷ 1.759 = 0.9108, and 10⁻¹⁹ ÷ 10¹¹ = 10⁻³⁰.",
        "So $m_e$ = 0.9108 × 10⁻³⁰ = 9.108 × 10⁻³¹ kg, about 1/1837 of a proton's mass.",
      ],
      answer: "Mass of an electron ≈ 9.11 × 10⁻³¹ kg. Neither experiment alone could give it; together they do.",
    },
    {
      type: "explain-it",
      id: "subatomic-particles.explain-universal",
      prompt: "Why did scientists conclude that electrons are present in all atoms?",
      modelAnswer:
        "Cathode rays had the same properties (negative charge, same charge-to-mass ratio) no matter which metal was used for the cathode or which gas was in the tube. Since the particles came out the same from every material, electrons must be a basic constituent of all atoms.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "subatomic-particles.exam-neutron",
          question: "Who discovered the neutron, and how?",
          modelAnswer: "James Chadwick (1932), by bombarding a thin sheet of beryllium with α-particles; neutral particles slightly heavier than protons were emitted.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "subatomic-particles.exam-ar-cathode",
          question:
            "**Assertion (A):** The characteristics of cathode rays do not depend on the material of the electrodes or the gas in the tube.\n**Reason (R):** Electrons are a basic constituent of all atoms.",
          options: ar(0, [
            "Correct. Electrons are the same in every atom, so the rays are the same.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "subatomic-particles.exam-count",
          question: "How many electrons together have a mass of 1 mg? (mass of electron = 9.1094 × 10⁻³¹ kg)",
          modelAnswer: "1 mg = 10⁻⁶ kg. Number = 10⁻⁶ ÷ 9.1094 × 10⁻³¹ = 1.098 × 10²⁴ electrons.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "subatomic-particles.exam-water",
          question: "How many electrons are present in 1 mol of water molecules?",
          options: [
            { text: "6.022 × 10²⁴", correct: true, feedback: "Yes. Each H₂O has 1 + 1 + 8 = 10 electrons; 10 × 6.022 × 10²³." },
            { text: "6.022 × 10²³", feedback: "That's the number of molecules. Each has 10 electrons." },
            { text: "1.084 × 10²⁵", feedback: "That uses 18 (the mass number). Count electrons: 10 per molecule." },
            { text: "1.807 × 10²⁴", feedback: "That's 3 per molecule (the number of atoms). Count electrons instead." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Cathode rays", meaning: "Streams of electrons from the cathode in a discharge tube at low pressure and high voltage." },
        { term: "Canal (anode) rays", meaning: "Positively charged particles in a discharge tube; their e/m depends on the gas." },
      ],
      formulas: [
        { tex: "e/m_e = 1.758820 \\times 10^{11}\\ \\text{C kg}^{-1}", note: "J. J. Thomson (1897).", units: "C kg⁻¹" },
      ],
      points: [
        "Electron: charge −1.602176 × 10⁻¹⁹ C, mass 9.1094 × 10⁻³¹ kg.",
        "Proton: +1.602176 × 10⁻¹⁹ C, 1.67262 × 10⁻²⁷ kg.",
        "Neutron: 0 charge, 1.67493 × 10⁻²⁷ kg (Chadwick, 1932).",
        "Millikan's oil drop experiment (1909): charge is quantised.",
        "Cathode rays travel in straight lines, are negative, and don't depend on electrode material or gas.",
        "Proton is about 1836 times heavier than an electron.",
      ],
      mistakes: [
        "Don't say the neutron was discovered by Thomson; it was Chadwick (1932).",
        "Don't confuse $e/m$ (Thomson) with $e$ (Millikan).",
      ],
      examTips: [
        "Give the scientist and year with each discovery.",
        "Electrons in a molecule = sum of atomic numbers (H₂O: 10).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "subatomic-particles.p-neutron",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The neutron was discovered by",
      "options": [
        {
          "text": "Niels Bohr",
          "feedback": "Bohr proposed stationary orbits."
        },
        {
          "text": "Ernest Rutherford",
          "feedback": "Rutherford discovered the nucleus."
        },
        {
          "text": "James Chadwick",
          "correct": true,
          "feedback": "In 1932, by bombarding beryllium with α-particles."
        },
        {
          "text": "J. J. Thomson",
          "feedback": "Thomson discovered the electron."
        }
      ]
    },
    {
      "id": "subatomic-particles.p-compare",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Compare the electron, proton and neutron in terms of charge and mass.",
      "modelAnswer": "The electron has a charge of $-1.6 \\times 10^{-19}$ C and a mass of about $9.1 \\times 10^{-31}$ kg, about 1/1840 of a proton.\nThe proton has an equal positive charge, $+1.6 \\times 10^{-19}$ C, and a mass of about $1.67 \\times 10^{-27}$ kg.\nThe neutron has no charge and a mass slightly more than that of the proton."
    },
    {
      "id": "subatomic-particles.p-ar-cathode",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Cathode rays are deflected by electric and magnetic fields.\n**Reason (R):** Cathode rays travel in straight lines.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but it doesn't explain A: deflection happens because the particles are charged."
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
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
  ],
  // practice-bank:end
};
