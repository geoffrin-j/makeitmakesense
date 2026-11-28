import type { Topic } from "../../schema";
import { ar } from "../shared";

export const cellEquilibriumGibbs: Topic = {
  id: "cell-equilibrium-gibbs",
  title: "Cell potential, equilibrium constant and Gibbs energy",
  summary: "A flat battery isn't empty: its reaction has reached equilibrium. One voltage reading tells you the Gibbs energy change and the equilibrium constant.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["A Daniell cell is left connected through a resistor until the voltmeter reads exactly 0 V. There's still plenty of zinc and plenty of Cu²⁺ left."],
      question: {
        kind: "mcq",
        id: "cell-equilibrium-gibbs.flat",
        question: "Why has the voltage dropped to zero?",
        options: [
          {
            text: "The cell reaction has reached equilibrium, so there is no driving force left",
            correct: true,
            feedback: "Yes. At equilibrium ΔG = 0, and E_cell = 0. The concentrations then fix the equilibrium constant.",
          },
          { text: "All the zinc has been used up", feedback: "There's still zinc left. The reaction has stopped because it's at equilibrium." },
          { text: "The salt bridge has dried out", feedback: "A working salt bridge isn't the issue: the reaction itself has nothing left to give." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "At equilibrium $E_{\\text{cell}} = 0$ and $Q$ becomes the equilibrium constant $K_c$. Put that into the Nernst equation: $0 = E^\\circ_{\\text{cell}} - \\dfrac{2.303RT}{nF}\\log K_c$.",
        "So a cell potential you can read off a voltmeter tells you the equilibrium constant, even when $K_c$ is far too big to measure from concentrations.",
      ],
    },
    {
      type: "derivation",
      title: "From E°cell to the equilibrium constant",
      steps: [
        "Nernst: $E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\dfrac{2.303RT}{nF}\\log Q$.",
        "At equilibrium, $E_{\\text{cell}} = 0$ and $Q = K_c$: $E^\\circ_{\\text{cell}} = \\dfrac{2.303RT}{nF}\\log K_c$.",
        "At 298 K, $\\dfrac{2.303RT}{F} = 0.059$ V.",
      ],
      result: "E^\\circ_{\\text{cell}} = \\dfrac{0.059}{n}\\log K_c",
    },
    {
      type: "chat",
      messages: [
        "Now Gibbs energy. The electrical work a cell can do is charge × voltage. For $n$ moles of electrons, the charge is $nF$, so the maximum work is $nFE_{\\text{cell}}$.",
        "The maximum useful work a reaction can do equals the decrease in its Gibbs energy. So $\\Delta_r G = -nFE_{\\text{cell}}$. A positive cell potential gives a negative $\\Delta_r G$: a spontaneous reaction.",
      ],
    },
    {
      type: "name-it",
      term: "Gibbs energy and cell potential",
      statement:
        "$\\Delta_r G = -nFE_{\\text{cell}}$, and under standard conditions $\\Delta_r G^\\circ = -nFE^\\circ_{\\text{cell}}$. Since also $\\Delta_r G^\\circ = -RT\\ln K$, the three are linked: $E^\\circ_{\\text{cell}} > 0$ ⇔ $\\Delta_r G^\\circ < 0$ ⇔ $K > 1$. $\\Delta_r G$ is extensive (it doubles when the equation is doubled, along with $n$); $E_{\\text{cell}}$ is intensive.",
    },
    {
      type: "predict",
      messages: ["A cell has $E^\\circ_{\\text{cell}} = -0.30$ V for the reaction as written."],
      question: {
        kind: "mcq",
        id: "cell-equilibrium-gibbs.negative",
        question: "Under standard conditions, the reaction as written is",
        options: [
          { text: "non-spontaneous, with ΔG° > 0 and K < 1", correct: true, feedback: "Yes. The reverse reaction is the spontaneous one." },
          { text: "spontaneous, with ΔG° < 0", feedback: "ΔG° = −nFE°: a negative E° gives a positive ΔG°." },
          { text: "at equilibrium", feedback: "At equilibrium E_cell is 0, not −0.30 V." },
        ],
      },
    },
    {
      type: "worked",
      problem: "For $\\ce{Fe(s) + Cu^2+(aq) -> Fe^2+(aq) + Cu(s)}$, $E^\\circ_{\\text{cell}} = 0.78$ V. Find $\\Delta_r G^\\circ$ and $K_c$ at 298 K. ($F$ = 96 487 C mol⁻¹)",
      steps: [
        "Two electrons are transferred, so $n = 2$.",
        "$\\Delta_r G^\\circ = -nFE^\\circ = -2 \\times 96\\,487 \\times 0.78$ $= -1.505 \\times 10^5$ J mol⁻¹ $= -150.5$ kJ mol⁻¹.",
        "$\\log K_c = \\dfrac{nE^\\circ}{0.059} = \\dfrac{2 \\times 0.78}{0.059}$ $= 26.44$.",
        "$K_c = 10^{26.44}$ $\\approx 2.8 \\times 10^{26}$.",
      ],
      answer: "$\\Delta_r G^\\circ \\approx -150.5$ kJ mol⁻¹ and $K_c \\approx 2.8 \\times 10^{26}$: the reaction goes essentially to completion.",
    },
    {
      type: "trap",
      messages: ["A student doubles the Daniell equation to $\\ce{2Zn + 2Cu^2+ -> 2Zn^2+ + 2Cu}$ and says ΔG° stays the same because E° does."],
      question: {
        kind: "mcq",
        id: "cell-equilibrium-gibbs.extensive",
        question: "What happens to ΔG°?",
        options: [
          { text: "It doubles, because n doubles from 2 to 4 while E° stays the same", correct: true, feedback: "Yes. ΔG° is extensive; E° is intensive." },
          { text: "It stays the same", feedback: "Twice the reaction releases twice the energy." },
          { text: "It halves", feedback: "More reaction means more Gibbs energy change, not less." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "cell-equilibrium-gibbs.explain",
      prompt: "Derive the relation between the standard cell potential and the equilibrium constant, and state how the standard Gibbs energy change is related to E°cell.",
      modelAnswer:
        "The Nernst equation for a cell is E = E°cell − (2.303RT/nF) log Q. When the cell reaction reaches equilibrium, the cell potential falls to zero and Q equals the equilibrium constant Kc. So 0 = E°cell − (2.303RT/nF) log Kc, which gives E°cell = (2.303RT/nF) log Kc, or E°cell = (0.059/n) log Kc at 298 K. The maximum electrical work a cell can do equals the decrease in Gibbs energy, so ΔrG° = −nFE°cell; a positive E°cell gives a negative ΔrG° and K greater than 1.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "cell-equilibrium-gibbs.exam-sign",
          question: "What is the sign of ΔG for a reaction whose cell potential is positive?",
          modelAnswer: "Negative, since ΔG = −nFE; the reaction is spontaneous.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "cell-equilibrium-gibbs.exam-ar",
          question:
            "**Assertion (A):** The cell potential of a cell becomes zero when its reaction reaches equilibrium.\n**Reason (R):** At equilibrium, ΔG of the cell reaction is zero.",
          options: ar(0, [
            "Correct. ΔG = −nFE, so ΔG = 0 means E = 0.",
            "R does explain A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "cell-equilibrium-gibbs.exam-dg",
          question: "Calculate ΔrG° for the Daniell cell reaction (E°cell = 1.10 V, F = 96 500 C mol⁻¹).",
          modelAnswer: "ΔrG° = −nFE° with n = 2: −2 × 96 500 × 1.10 = −2.123 × 10⁵ J mol⁻¹.\nSo ΔrG° ≈ −212 kJ mol⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "cell-equilibrium-gibbs.exam-k",
          question: "For a reaction with n = 1, E°cell = 0.236 V at 298 K. Its equilibrium constant is about",
          options: [
            { text: "1 × 10⁴", correct: true, feedback: "Yes. log K = 0.236 / 0.059 = 4." },
            { text: "4", feedback: "4 is log K; K = 10⁴." },
            { text: "1 × 10⁸", feedback: "That would need n = 2." },
            { text: "1 × 10⁻⁴", feedback: "E° is positive, so K > 1." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "\\Delta_r G^\\circ = -nFE^\\circ_{\\text{cell}}", note: "Also ΔrG = −nFE_cell.", units: "J mol⁻¹" },
        { tex: "E^\\circ_{\\text{cell}} = \\dfrac{0.059}{n}\\log K_c", note: "At 298 K." },
        { tex: "\\Delta_r G^\\circ = -RT\\ln K", note: "Links all three." },
      ],
      points: [
        "At equilibrium: E_cell = 0, ΔG = 0, Q = K.",
        "E° > 0 ⇔ ΔG° < 0 ⇔ K > 1 (spontaneous).",
        "ΔG is extensive (depends on n); E is intensive.",
      ],
      mistakes: ["Don't forget n in ΔG = −nFE.", "Convert J to kJ at the end.", "log K, not K, equals nE°/0.059."],
      examTips: ["Find n from the balanced equation before anything else."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "cell-equilibrium-gibbs.p-dg-050",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A cell reaction with n = 2 has E°cell = 0.50 V. Its ΔrG° is about (F = 96 500 C mol⁻¹)",
      "options": [
        {
          "text": "+96.5 kJ mol⁻¹",
          "feedback": "A positive E° gives a negative ΔG°."
        },
        {
          "text": "−96.5 kJ mol⁻¹",
          "correct": true,
          "feedback": "−2 × 96 500 × 0.50 J."
        },
        {
          "text": "−48.3 kJ mol⁻¹",
          "feedback": "Include n = 2."
        },
        {
          "text": "−193 kJ mol⁻¹",
          "feedback": "E° is 0.50, not 1.0 V."
        }
      ]
    },
    {
      "id": "cell-equilibrium-gibbs.p-ar-k",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** If E°cell of a reaction is positive, its equilibrium constant is greater than 1.\n**Reason (R):** E°cell = (0.059/n) log K at 298 K.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Positive E° makes log K positive."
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
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "cell-equilibrium-gibbs.p-dg-ni-ag",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Calculate ΔrG° for $\\ce{Ni(s) + 2Ag+(aq) -> Ni^2+(aq) + 2Ag(s)}$, given E°cell = 1.05 V. (F = 96 500 C mol⁻¹)",
      "modelAnswer": "Two electrons are transferred, so ΔrG° = −nFE° = −2 × 96 500 × 1.05.\nΔrG° = −2.03 × 10⁵ J mol⁻¹ = −202.7 kJ mol⁻¹."
    },
    {
      "id": "cell-equilibrium-gibbs.p-k-calc",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A cell reaction with n = 2 has E°cell = 0.30 V at 298 K. Calculate ΔrG° and the equilibrium constant. (F = 96 500 C mol⁻¹)",
      "modelAnswer": "ΔrG° = −nFE° = −2 × 96 500 × 0.30 = −5.79 × 10⁴ J mol⁻¹ = −57.9 kJ mol⁻¹.\nlog K = nE°/0.059 = (2 × 0.30) ÷ 0.059 = 10.17.\nK = 10¹⁰·¹⁷ ≈ 1.5 × 10¹⁰."
    },
    {
      "id": "cell-equilibrium-gibbs.p-case-gibbs",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "For the reaction $\\ce{2Fe^3+(aq) + 2I-(aq) -> 2Fe^2+(aq) + I2(s)}$, E°(Fe³⁺/Fe²⁺) = 0.77 V and E°(I₂/I⁻) = 0.54 V. Take F = 96 500 C mol⁻¹ and 2.303RT/F = 0.059 V.",
      "parts": [
        {
          "kind": "mcq",
          "id": "cell-equilibrium-gibbs.p-case-gibbs-1",
          "question": "E°cell is",
          "options": [
            {
              "text": "1.31 V",
              "feedback": "Subtract the anode (I₂/I⁻) from the cathode."
            },
            {
              "text": "0.23 V",
              "correct": true,
              "feedback": "0.77 − 0.54."
            },
            {
              "text": "0.46 V",
              "feedback": "E° isn't doubled."
            },
            {
              "text": "−0.23 V",
              "feedback": "Fe³⁺ is reduced: it's the cathode."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "cell-equilibrium-gibbs.p-case-gibbs-2",
          "question": "The number of electrons transferred, n, is",
          "options": [
            {
              "text": "4",
              "feedback": "Count: 2 I⁻ → I₂ + 2e⁻."
            },
            {
              "text": "3",
              "feedback": "It's 2."
            },
            {
              "text": "2",
              "correct": true,
              "feedback": "Two Fe³⁺ each gain one electron."
            },
            {
              "text": "1",
              "feedback": "The equation as written has 2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "cell-equilibrium-gibbs.p-case-gibbs-3",
          "question": "ΔrG° is about",
          "options": [
            {
              "text": "−22.2 kJ mol⁻¹",
              "feedback": "Use n = 2."
            },
            {
              "text": "+44.4 kJ mol⁻¹",
              "feedback": "Positive E° gives negative ΔG°."
            },
            {
              "text": "−126 kJ mol⁻¹",
              "feedback": "E°cell is 0.23 V, not 0.77 V."
            },
            {
              "text": "−44.4 kJ mol⁻¹",
              "correct": true,
              "feedback": "−2 × 96 500 × 0.23."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "cell-equilibrium-gibbs.p-case-gibbs-4",
          "question": "log K for the reaction is about",
          "options": [
            {
              "text": "7.8",
              "correct": true,
              "feedback": "2 × 0.23 ÷ 0.059."
            },
            {
              "text": "−7.8",
              "feedback": "E° is positive, so log K is positive."
            },
            {
              "text": "3.9",
              "feedback": "Include n = 2."
            },
            {
              "text": "0.23",
              "feedback": "That's E°."
            }
          ]
        }
      ]
    },
    {
      "id": "cell-equilibrium-gibbs.p-e-k-g",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Derive the relation between E°cell and the equilibrium constant. Write the relation between ΔrG° and E°cell. For a reaction with n = 2 and E°cell = 0.30 V, calculate ΔrG° and K, and comment on the extent of reaction.",
      "modelAnswer": "The Nernst equation is E = E°cell − (2.303RT/nF) log Q.\nAt equilibrium E = 0 and Q = Kc, so E°cell = (2.303RT/nF) log Kc = (0.059/n) log Kc at 298 K.\nThe Gibbs energy change is ΔrG° = −nFE°cell.\nΔrG° = −2 × 96 500 × 0.30 = −57.9 kJ mol⁻¹, and log K = 2 × 0.30 ÷ 0.059 = 10.17, so K ≈ 1.5 × 10¹⁰.\nThe large K and negative ΔrG° show that the reaction goes almost to completion."
    },
    {
      "id": "cell-equilibrium-gibbs.p-k-100",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "For a reaction with n = 2, E°cell = 0.059 V at 298 K. Its equilibrium constant is",
      "options": [
        {
          "text": "2",
          "feedback": "2 is log K."
        },
        {
          "text": "0.01",
          "feedback": "E° is positive, so K > 1."
        },
        {
          "text": "10",
          "feedback": "Include n = 2."
        },
        {
          "text": "100",
          "correct": true,
          "feedback": "log K = 2 × 0.059 / 0.059 = 2."
        }
      ]
    },
    {
      "id": "cell-equilibrium-gibbs.p-ar-double",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** When a cell reaction is doubled, both ΔrG° and E°cell double.\n**Reason (R):** ΔrG° is an extensive property.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: only ΔrG° doubles."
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
          "feedback": "Correct. A is false (E° is intensive); R is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "cell-equilibrium-gibbs.p-fe-iodide",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Using E°(Fe³⁺/Fe²⁺) = 0.77 V and E°(I₂/I⁻) = 0.54 V, predict whether Fe³⁺ ions can oxidise iodide ions, and calculate ΔrG° for $\\ce{Fe^3+ + I- -> Fe^2+ + 1/2 I2}$.",
      "modelAnswer": "E°cell = 0.77 − 0.54 = +0.23 V, which is positive, so Fe³⁺ can oxidise I⁻ spontaneously.\nFor one electron, ΔrG° = −nFE° = −1 × 96 500 × 0.23 = −22.2 kJ mol⁻¹."
    },
    {
      "id": "cell-equilibrium-gibbs.p-cr-fe",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "For $\\ce{2Cr(s) + 3Fe^2+(aq) -> 2Cr^3+(aq) + 3Fe(s)}$, E°(Cr³⁺/Cr) = −0.74 V and E°(Fe²⁺/Fe) = −0.44 V. Calculate E°cell, ΔrG° and log K at 298 K.",
      "modelAnswer": "E°cell = E°(cathode) − E°(anode) = −0.44 − (−0.74) = 0.30 V.\nSix electrons are transferred, so ΔrG° = −6 × 96 500 × 0.30 = −1.74 × 10⁵ J mol⁻¹ = −173.7 kJ mol⁻¹.\nlog K = nE°/0.059 = 6 × 0.30 ÷ 0.059 = 30.5, so K ≈ 3 × 10³⁰."
    },
    {
      "id": "cell-equilibrium-gibbs.p-case-equil-k",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Two possible reactions are considered at 298 K: (1) $\\ce{Cu(s) + 2Ag+(aq) -> Cu^2+(aq) + 2Ag(s)}$, using E°(Cu²⁺/Cu) = 0.34 V and E°(Ag⁺/Ag) = 0.80 V; (2) $\\ce{Cu^2+ + 2Fe^2+ -> Cu + 2Fe^3+}$, using E°(Fe³⁺/Fe²⁺) = 0.77 V.",
      "parts": [
        {
          "kind": "mcq",
          "id": "cell-equilibrium-gibbs.p-case-equil-k-1",
          "question": "E°cell for reaction (1) is",
          "options": [
            {
              "text": "−0.46 V",
              "feedback": "Ag⁺ is reduced: cathode."
            },
            {
              "text": "0.46 V",
              "correct": true,
              "feedback": "0.80 − 0.34."
            },
            {
              "text": "1.26 V",
              "feedback": "Don't double E° for silver."
            },
            {
              "text": "1.14 V",
              "feedback": "Subtract the anode."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "cell-equilibrium-gibbs.p-case-equil-k-2",
          "question": "E°cell for reaction (2) is",
          "options": [
            {
              "text": "1.11 V",
              "feedback": "Subtract, don't add."
            },
            {
              "text": "−0.43 V",
              "correct": true,
              "feedback": "0.34 − 0.77: Cu²⁺ would be the cathode."
            },
            {
              "text": "0 V",
              "feedback": "The potentials differ."
            },
            {
              "text": "+0.43 V",
              "feedback": "Cu²⁺ is reduced in (2): 0.34 − 0.77."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "cell-equilibrium-gibbs.p-case-equil-k-3",
          "question": "Which reaction has K > 1?",
          "options": [
            {
              "text": "Both",
              "feedback": "(2) has a negative E°."
            },
            {
              "text": "Reaction (2) only",
              "feedback": "Its E° is negative."
            },
            {
              "text": "Neither",
              "feedback": "(1) has a positive E°."
            },
            {
              "text": "Reaction (1) only",
              "correct": true,
              "feedback": "Positive E° means K > 1."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "cell-equilibrium-gibbs.p-case-equil-k-4",
          "question": "log K for reaction (1) is about",
          "options": [
            {
              "text": "31.2",
              "feedback": "n is 2, not 4."
            },
            {
              "text": "15.6",
              "correct": true,
              "feedback": "2 × 0.46 ÷ 0.059."
            },
            {
              "text": "0.46",
              "feedback": "That's E°."
            },
            {
              "text": "7.8",
              "feedback": "Include n = 2."
            }
          ]
        }
      ]
    },
    {
      "id": "cell-equilibrium-gibbs.p-thermo-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "For a cell reaction, show how ΔrG°, E°cell and K are related. For the reaction $\\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$ (E°cell = 1.10 V), calculate ΔrG° and log K. Explain why ΔrG° changes but E°cell does not if the equation is doubled.",
      "modelAnswer": "ΔrG° = −nFE°cell, and also ΔrG° = −RT ln K = −2.303RT log K.\nCombining them gives E°cell = (2.303RT/nF) log K = (0.059/n) log K at 298 K.\nWith n = 2, ΔrG° = −2 × 96 500 × 1.10 = −2.12 × 10⁵ J mol⁻¹ = −212 kJ mol⁻¹.\nlog K = 2 × 1.10 ÷ 0.059 = 37.3, so K ≈ 2 × 10³⁷.\nIf the equation is doubled, n and the amount of reaction double, so ΔrG° (extensive) doubles, but the energy per unit charge, E°cell, is unchanged."
    },
  ],
  // practice-bank:end
};
