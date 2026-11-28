import type { Topic } from "../../schema";
import { ar } from "../shared";

export const fusion: Topic = {
  id: "fusion",
  title: "Nuclear fusion",
  summary: "The Sun is a fusion reactor held together by its own gravity. Making fusion work on Earth means confining a gas hotter than the Sun's core.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Two deuterium nuclei (both positive) must get within a few femtometres of each other to fuse."],
      question: {
        kind: "mcq",
        id: "fusion.barrier",
        question: "What stands in the way?",
        options: [
          {
            text: "Their electric repulsion (the Coulomb barrier), which they need a lot of kinetic energy to overcome",
            correct: true,
            feedback: "Yes. The nuclear force only grabs them at very short range; until then, they repel. For two protons the barrier is about 400 keV.",
          },
          { text: "Nothing: nuclei attract each other", feedback: "At a distance they only feel electric repulsion." },
          { text: "Gravity pulls them apart", feedback: "Gravity is attractive and negligible here." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Nuclear fusion",
      statement:
        "The joining of light nuclei to form a heavier, more tightly bound nucleus, releasing energy. Examples:",
      formula: "^1_1\\text{H} + {}^1_1\\text{H} \\to {}^2_1\\text{H} + e^+ + \\nu + 0.42\\ \\text{MeV};\\quad {}^2_1\\text{H} + {}^2_1\\text{H} \\to {}^3_2\\text{He} + \\text{n} + 3.27\\ \\text{MeV}",
    },
    {
      type: "chat",
      messages: [
        "To overcome the Coulomb barrier, the nuclei need very high kinetic energy. Making it thermal: $\\frac32 kT \\approx 400$ keV gives $T \\sim 3 \\times 10^9$ K. Fusion produced by raising the temperature is called **thermonuclear fusion**.",
        "The Sun's core is 'only' about 1.5 × 10⁷ K. Fusion still happens there because a small fraction of protons have energies far above the average.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "fusion.sun",
        question: "What powers the Sun and other stars?",
        options: [
          {
            text: "Thermonuclear fusion of hydrogen into helium",
            correct: true,
            feedback: "Yes. In the Sun, four protons in effect combine into a helium-4 nucleus, releasing about 26.7 MeV.",
          },
          { text: "Fission of uranium", feedback: "Stars are mostly hydrogen and helium: fusion." },
          { text: "Burning of hydrogen gas with oxygen", feedback: "Chemical burning releases a million times too little energy." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Controlled thermonuclear fusion** aims to heat fuel to about 10⁸ K, where it becomes a **plasma** of ions and electrons. No material container can withstand that temperature, so the plasma must be confined by other means, such as magnetic fields. Several countries, including India, are developing such reactors. If they succeed, fusion could supply almost unlimited power.",
      ],
    },
    {
      type: "trap",
      messages: ["Per reaction, fission of U-235 gives about 200 MeV while D–D fusion gives only about 3–4 MeV."],
      question: {
        kind: "mcq",
        id: "fusion.per-mass",
        question: "So is fission the better source per kilogram of fuel?",
        options: [
          {
            text: "Not necessarily: compare energy per nucleon, and hydrogen-to-helium fusion wins easily",
            correct: true,
            feedback: "Yes. Fission gives 200/236 ≈ 0.85 MeV per nucleon and D–D fusion 3.27/4 ≈ 0.8, about the same, but hydrogen fusing to helium gives 26.7/4 ≈ 6.7 MeV per nucleon.",
          },
          { text: "Yes: 200 MeV is more than 3 MeV", feedback: "Compare per nucleon: the fusion fuel has far fewer nucleons per reaction." },
          { text: "They're always equal", feedback: "Hydrogen fusion gives several times more energy per nucleon." },
        ],
      },
    },
    {
      type: "worked",
      problem: "In the reaction $^2_1\\text{H} + {}^2_1\\text{H} \\to {}^3_2\\text{He} + \\text{n}$, the masses are ²H 2.014102 u, ³He 3.016029 u and n 1.008665 u. Find the energy released per reaction, and the energy released if 1.0 g of deuterium all reacts this way (1 u = 931.5 MeV/c²).",
      steps: [
        "Mass before: $2 \\times 2.014102$ $= 4.028204$ u. Mass after: $3.016029 + 1.008665$ $= 4.024694$ u.",
        "$\\Delta m = 0.003510$ u, so $Q = 0.003510 \\times 931.5$ $\\approx 3.27$ MeV.",
        "1.0 g of ²H is 0.5 mol: $0.5 \\times 6.02 \\times 10^{23}$ $= 3.01 \\times 10^{23}$ nuclei, giving $1.51 \\times 10^{23}$ reactions (two nuclei each).",
        "$E = 1.51 \\times 10^{23} \\times 3.27 \\times 1.602 \\times 10^{-13}$ $\\approx 7.9 \\times 10^{10}$ J.",
      ],
      answer: "3.27 MeV per reaction; about 7.9 × 10¹⁰ J from 1 g of deuterium.",
    },
    {
      type: "explain-it",
      id: "fusion.explain",
      prompt: "Why are very high temperatures needed for nuclear fusion, and why is controlled fusion so difficult to achieve?",
      modelAnswer:
        "Fusing nuclei are both positively charged, so they repel each other electrically. They must come within a few femtometres for the short-range nuclear force to bind them, which means overcoming the Coulomb barrier (about 400 keV for two protons). Only at extremely high temperatures (millions to billions of kelvin) do the nuclei move fast enough. At these temperatures the fuel is a plasma that would destroy any material container, so it must be confined in other ways, such as by magnetic fields, which is very difficult to do steadily.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "fusion.exam-define",
          question: "What is thermonuclear fusion?",
          modelAnswer: "Fusion of light nuclei achieved by raising the temperature so high that they have enough kinetic energy to overcome their Coulomb repulsion.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "fusion.exam-ar-heavier",
          question:
            "**Assertion (A):** Fusion of light nuclei releases energy.\n**Reason (R):** The product nucleus has a higher binding energy per nucleon than the light nuclei.",
          options: ar(0, [
            "Correct. More tightly bound products, so energy is released.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "fusion.exam-compare",
          question: "Give two differences between nuclear fission and nuclear fusion.",
          modelAnswer: "Fission splits a heavy nucleus into lighter ones; fusion joins light nuclei into a heavier one.\nFission can be started by slow neutrons at ordinary temperatures, while fusion needs extremely high temperatures (to overcome Coulomb repulsion); fusion gives more energy per nucleon.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "fusion.exam-temp",
          question: "Using (3/2)kT = 400 keV for the Coulomb barrier between two protons (k = 8.62 × 10⁻⁵ eV/K), the temperature needed is about:",
          options: [
            { text: "3 × 10⁹ K", correct: true, feedback: "Yes. T = 2 × 4 × 10⁵/(3 × 8.62 × 10⁻⁵) ≈ 3.1 × 10⁹ K." },
            { text: "1.5 × 10⁷ K", feedback: "That's the Sun's core." },
            { text: "3 × 10⁵ K", feedback: "Use 400 keV = 4 × 10⁵ eV, divided by k." },
            { text: "10⁸ K", feedback: "That's the controlled-fusion target." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Nuclear fusion", meaning: "Joining of light nuclei into a heavier, more tightly bound nucleus, with release of energy." },
        { term: "Thermonuclear fusion", meaning: "Fusion achieved by very high temperatures that let nuclei overcome their Coulomb repulsion." },
      ],
      formulas: [
        { tex: "^2_1\\text{H} + {}^2_1\\text{H} \\to {}^3_2\\text{He} + \\text{n} + 3.27\\ \\text{MeV}", note: "D–D fusion." },
        { tex: "^2_1\\text{H} + {}^2_1\\text{H} \\to {}^3_1\\text{H} + {}^1_1\\text{H} + 4.03\\ \\text{MeV}", note: "Another D–D branch." },
      ],
      points: [
        "Coulomb barrier for two protons ≈ 400 keV → T ~ 3 × 10⁹ K on average; the Sun's core (1.5 × 10⁷ K) fuses the fastest protons.",
        "Stars shine by fusing hydrogen into helium.",
        "Controlled fusion: plasma at ~10⁸ K must be confined (e.g. magnetically); India is among the countries working on it.",
      ],
      mistakes: ["Don't say the Sun runs on fission."],
      examTips: ["Explain why high temperature is needed in terms of the Coulomb barrier."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "fusion.p-ar-sun",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The Sun's energy comes from nuclear fusion.\n**Reason (R):** The Sun is made mostly of uranium.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: the Sun is mostly hydrogen and helium."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "fusion.p-full-fusion",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "What is nuclear fusion? Why does it need very high temperatures? Explain how fusion powers the Sun and why controlled fusion is hard to achieve.",
      "modelAnswer": "Nuclear fusion is the joining of light nuclei into a heavier, more tightly bound nucleus, with the release of energy.\nThe nuclei are positively charged and repel each other, so they need very high kinetic energies to overcome this Coulomb barrier and come within range of the nuclear force.\nSuch energies are reached only at extremely high temperatures (thermonuclear fusion).\nIn the Sun's core (about 1.5 × 10⁷ K) the fastest protons fuse, converting hydrogen into helium and releasing energy.\nOn Earth the fuel must be heated to about 10⁸ K, forming a plasma that no material container can hold, so it must be confined in other ways."
    },
    {
      "id": "fusion.p-ar-temp",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Fusion needs extremely high temperatures.\n**Reason (R):** Light nuclei attract each other electrically.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: both are positive and repel."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false: the nuclei repel, which is why high energies are needed."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "fusion.p-compare",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Give three differences between nuclear fission and nuclear fusion.",
      "modelAnswer": "Fission splits a heavy nucleus into lighter ones, while fusion joins light nuclei into a heavier one.\nFission can be started by slow neutrons at ordinary temperatures, while fusion needs extremely high temperatures.\nFusion releases more energy per nucleon (hydrogen to helium ≈ 6.7 MeV per nucleon, against ≈ 0.85 MeV for fission), and it leaves far less long-lived radioactive waste."
    },
    {
      "id": "fusion.p-case-sun",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "In the Sun, protons fuse in steps; overall, four protons become one helium-4 nucleus, releasing about 26.7 MeV. The core temperature is about 1.5 × 10⁷ K. One step is ¹H + ¹H → ²H + e⁺ + ν + 0.42 MeV.",
      "parts": [
        {
          "kind": "mcq",
          "id": "fusion.p-case-sun-1",
          "question": "The energy released per nucleon in hydrogen-to-helium fusion is about",
          "options": [
            {
              "text": "26.7 MeV",
              "feedback": "Divide by 4 nucleons."
            },
            {
              "text": "6.7 MeV",
              "correct": true,
              "feedback": "26.7/4."
            },
            {
              "text": "0.42 MeV",
              "feedback": "That's one step."
            },
            {
              "text": "0.85 MeV",
              "feedback": "That's fission."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "fusion.p-case-sun-2",
          "question": "e⁺ in the first step is",
          "options": [
            {
              "text": "a proton",
              "feedback": "It's a positron."
            },
            {
              "text": "a positron",
              "correct": true,
              "feedback": "Charge +e, mass of an electron."
            },
            {
              "text": "a photon",
              "feedback": "It's charged."
            },
            {
              "text": "an electron",
              "feedback": "It's positive."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "fusion.p-case-sun-3",
          "question": "Fusion occurs at 1.5 × 10⁷ K, below the ~3 × 10⁹ K average estimate, because",
          "options": [
            {
              "text": "a small fraction of protons have energies far above the average",
              "correct": true,
              "feedback": "The fastest ones fuse."
            },
            {
              "text": "protons attract each other",
              "feedback": "They repel."
            },
            {
              "text": "the Sun is hotter than measured",
              "feedback": "The core is about 1.5 × 10⁷ K."
            },
            {
              "text": "gravity overcomes the repulsion",
              "feedback": "Gravity confines the gas, but fusing protons still need high energies."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "fusion.p-case-sun-4",
          "question": "This process makes the Sun",
          "options": [
            {
              "text": "grow its uranium supply",
              "feedback": "It makes helium."
            },
            {
              "text": "lose mass as it shines",
              "correct": true,
              "feedback": "Energy radiated carries away mass (E = mc²)."
            },
            {
              "text": "cool down quickly",
              "feedback": "It shines for billions of years."
            },
            {
              "text": "gain mass",
              "feedback": "Energy leaves."
            }
          ]
        }
      ]
    },
    {
      "id": "fusion.p-temperature",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Estimate the temperature at which protons would on average have enough kinetic energy, 400 keV, to overcome their Coulomb barrier (k = 8.62 × 10⁻⁵ eV/K).",
      "modelAnswer": "Setting (3/2)kT = 4 × 10⁵ eV gives T = 2 × 4 × 10⁵/(3 × 8.62 × 10⁻⁵).\nWorking this out gives a temperature of about 3 × 10⁹ K, far hotter than the Sun's core."
    },
    {
      "id": "fusion.p-full-fu-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Compare the energy released per nucleon in fission of uranium and in fusion of hydrogen into helium. Explain why fusion needs about 10⁷–10⁹ K, and why controlled fusion would be valuable but is difficult.",
      "modelAnswer": "Fission of uranium releases about 200 MeV for 236 nucleons, about 0.85 MeV per nucleon.\nFusion of four protons into helium-4 releases about 26.7 MeV, about 6.7 MeV per nucleon, nearly eight times more.\nFusing nuclei must overcome their Coulomb repulsion (about 400 keV for two protons), which needs extremely high temperatures (the fastest particles fuse at 10⁷ K; the average reaches the barrier near 3 × 10⁹ K).\nControlled fusion would give almost unlimited power from abundant fuel, with little long-lived radioactive waste.\nIt is difficult because the fuel must be kept as a plasma at about 10⁸ K, which no material container can hold, so it must be confined by other means such as magnetic fields."
    },
  ],
  // practice-bank:end
};
