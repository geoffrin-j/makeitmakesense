import type { Topic } from "../../schema";
import { ar } from "../shared";

export const kineticTemperature: Topic = {
  id: "kinetic-temperature",
  title: "Temperature and molecular speed",
  summary: "Air molecules in your room are zipping about at around 500 m/s, faster than a rifle bullet. Temperature is a measure of that motion.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Hydrogen and oxygen are mixed in a flask, both at 27 °C."],
      question: {
        kind: "mcq",
        id: "kinetic-temperature.mixture",
        question: "Which molecules have the larger average kinetic energy?",
        options: [
          {
            text: "Neither: at the same temperature, the average kinetic energy is the same",
            correct: true,
            feedback: "Yes. Average KE per molecule depends only on temperature. The light hydrogen molecules make up for their small mass with high speed.",
          },
          { text: "Oxygen: its molecules are heavier", feedback: "Heavier, but slower. At the same temperature, the average KE comes out equal." },
          { text: "Hydrogen: its molecules are faster", feedback: "Faster, but much lighter. The average KE is the same." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Kinetic theory gives $PV = \\frac{1}{3}Nm\\overline{v^2} = \\frac{2}{3}N\\left(\\frac{1}{2}m\\overline{v^2}\\right)$. The ideal gas law gives $PV = Nk_BT$.",
        "Put them side by side and the average kinetic energy of a molecule turns out to depend on nothing but $T$.",
      ],
    },
    {
      type: "name-it",
      term: "Kinetic interpretation of temperature",
      statement:
        "The average translational kinetic energy of a gas molecule is proportional to the absolute temperature, independent of pressure, volume or the kind of gas. The **root mean square speed** follows from it ($M_0$ = molar mass).",
      formula: "\\tfrac{1}{2}m\\overline{v^2} = \\tfrac{3}{2}k_B T, \\qquad v_{rms} = \\sqrt{\\frac{3k_BT}{m}} = \\sqrt{\\frac{3RT}{M_0}}",
    },
    {
      type: "derivation",
      title: "Average kinetic energy is proportional to $T$",
      steps: [
        "Multiply $P = \\tfrac13 nm\\overline{v^2}$ by the volume $V$. Since $nV = N$: $PV = \\tfrac13 Nm\\overline{v^2} = \\tfrac23 N\\left(\\tfrac12 m\\overline{v^2}\\right)$.",
        "The ideal gas law, written for molecules: $PV = Nk_BT$.",
        "Compare the two: $\\tfrac12 m\\overline{v^2} = \\tfrac32 k_BT$. The average KE of a molecule depends only on the temperature.",
        "So $v_{rms} = \\sqrt{\\overline{v^2}} = \\sqrt{\\frac{3k_BT}{m}}$.",
      ],
      result: "\\begin{gathered}\\tfrac12 m\\overline{v^2} = \\tfrac32 k_BT \\\\ v_{rms} = \\sqrt{\\frac{3k_BT}{m}}\\end{gathered}",
    },
    {
      type: "predict",
      messages: ["Nitrogen has $M_0 = 0.028$ kg mol⁻¹. Take $T = 300$ K, $R = 8.31$ J mol⁻¹ K⁻¹."],
      question: {
        kind: "mcq",
        id: "kinetic-temperature.nitrogen",
        question: "What is the rms speed of nitrogen molecules?",
        options: [
          { text: "About 517 m/s", correct: true, feedback: "Yes. $\\sqrt{3 \\times 8.31 \\times 300/0.028} \\approx 517$ m/s, similar to the speed of sound in air." },
          { text: "About 16 m/s", feedback: "Molar mass in kg mol⁻¹: 0.028, not 28." },
          { text: "About 300 m/s", feedback: "Include the factor 3: $\\sqrt{3RT/M_0}$." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["You want to double the rms speed of the molecules in a gas at 300 K."],
      question: {
        kind: "mcq",
        id: "kinetic-temperature.double",
        question: "What temperature is needed?",
        options: [
          { text: "1200 K", correct: true, feedback: "Yes. $v_{rms} \\propto \\sqrt{T}$, so twice the speed needs four times the absolute temperature." },
          { text: "600 K", feedback: "Doubling $T$ only raises $v_{rms}$ by $\\sqrt 2$." },
          { text: "327 °C", feedback: "That's 600 K, which gives only $\\sqrt 2$ times the speed." },
        ],
      },
      after: ["At the same temperature, lighter molecules are faster: $v_{rms} \\propto 1/\\sqrt{M_0}$. That small difference is used to separate uranium-235 from uranium-238 in UF₆ gas by diffusion."],
    },
    {
      type: "worked",
      problem: "Find the average kinetic energy of a gas molecule at 27 °C. Then compare the rms speeds of hydrogen ($M_0 = 2$ g/mol) and oxygen ($M_0 = 32$ g/mol) at that temperature.",
      steps: [
        "$\\tfrac12 m\\overline{v^2} = \\tfrac32 k_BT = 1.5 \\times 1.38 \\times 10^{-23} \\times 300$ $\\approx 6.2 \\times 10^{-21}$ J, the same for every gas.",
        "$v_{rms} \\propto \\frac{1}{\\sqrt{M_0}}$, so $\\frac{v_H}{v_O} = \\sqrt{\\frac{32}{2}} = \\sqrt{16}$.",
      ],
      answer: "$6.2 \\times 10^{-21}$ J; hydrogen molecules move 4 times faster.",
    },
    {
      type: "explain-it",
      id: "kinetic-temperature.explain-piston",
      prompt: "Using molecules bouncing off a moving piston, explain why a gas warms when it's compressed quickly.",
      modelAnswer:
        "When a molecule bounces off a stationary wall it keeps its speed. When the piston moves inward, a molecule hitting it is like a ball hitting a bat swung towards it: it rebounds faster than it arrived. So during compression, molecules gain kinetic energy at each hit. Since average kinetic energy is proportional to temperature, the gas gets hotter. (When the gas pushes the piston out, molecules rebound slower and the gas cools.)",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "kinetic-temperature.exam-ke",
          question: "Write the average kinetic energy of a molecule of an ideal gas at temperature $T$.",
          modelAnswer: "$\\frac{3}{2}k_BT$ (translational).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "kinetic-temperature.exam-ar-ratio",
          question:
            "**Assertion (A):** At the same temperature, hydrogen molecules have four times the rms speed of oxygen molecules.\n**Reason (R):** At a given temperature, $v_{rms} \\propto 1/\\sqrt{M_0}$, and oxygen is 16 times heavier than hydrogen.",
          options: ar(0, [
            "Correct. $\\sqrt{16} = 4$.",
            "R gives exactly the factor 4, so it does explain A.",
            "R is true: equal KE, so lighter means faster.",
            "A is true: about 1.9 km/s against 0.48 km/s at 300 K.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "kinetic-temperature.exam-ar-cl",
          question: "A flask holds argon (39.9 u) and chlorine (70.9 u) in a 2 : 1 mass ratio at 27 °C. Find the ratio, argon to chlorine, of (a) average KE per molecule, (b) rms speed.",
          modelAnswer:
            "(a) 1 : 1, since both are at the same temperature.\n(b) $v_{rms} \\propto 1/\\sqrt{M_0}$: $\\sqrt{70.9/39.9}$ $\\approx 1.33$. The 2 : 1 mass ratio doesn't matter.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "kinetic-temperature.exam-ke-value",
          question: "What is the average translational KE of a gas molecule at 27 °C? ($k_B = 1.38 \\times 10^{-23}$ J K⁻¹)",
          options: [
            { text: "$6.2 \\times 10^{-21}$ J", correct: true, feedback: "Yes. $\\frac{3}{2} \\times 1.38 \\times 10^{-23} \\times 300$." },
            { text: "$5.6 \\times 10^{-22}$ J", feedback: "Use $T$ in kelvin: 300 K, not 27." },
            { text: "$4.1 \\times 10^{-21}$ J", feedback: "That's $k_BT$. Multiply by $\\frac{3}{2}$." },
            { text: "3740 J", feedback: "That's $\\frac{3}{2}RT$, per mole. Per molecule, use $k_B$." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Kinetic interpretation of temperature", meaning: "The absolute temperature of a gas is proportional to the average translational kinetic energy of its molecules: $\\tfrac{1}{2}m\\overline{v^2} = \\tfrac{3}{2}k_BT$." },
        { term: "Root mean square speed", meaning: "The square root of the mean of the squares of the molecular speeds: $v_{rms} = \\sqrt{\\overline{v^2}}$." },
        { term: "Boltzmann constant ($k_B$)", meaning: "The gas constant per molecule: $k_B = R/N_A = 1.38 \\times 10^{-23}$ J K⁻¹." },
      ],
      formulas: [
        { tex: "\\tfrac{1}{2}m\\overline{v^2} = \\tfrac{3}{2}k_BT", note: "Average translational KE per molecule.", units: "J" },
        { tex: "v_{rms} = \\sqrt{\\frac{3k_BT}{m}} = \\sqrt{\\frac{3RT}{M_0}}", note: "Root mean square speed.", units: "m s⁻¹" },
      ],
      points: [
        "Average KE depends only on $T$, not on the gas.",
        "$v_{rms} \\propto \\sqrt{T}$ and $\\propto 1/\\sqrt{M_0}$.",
        "Air at 300 K: about 500 m s⁻¹; $H_2$ is 4 times faster than $O_2$.",
        "Internal energy of an ideal gas depends only on $T$.",
      ],
      mistakes: [
        "Don't think heavier gases have more average KE at the same $T$.",
        "Don't double $T$ to double $v_{rms}$; you need 4×.",
      ],
      examTips: [
        "Use $M_0$ in kg mol⁻¹.",
        "Mixtures at one $T$: same average KE, different speeds.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "kinetic-temperature.p-ke-depends",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The average kinetic energy of the molecules of an ideal gas depends only on its",
      "options": [
        {
          "text": "volume",
          "feedback": "Volume doesn't set the average kinetic energy; temperature does."
        },
        {
          "text": "absolute temperature",
          "correct": true,
          "feedback": "$\\bar K = \\tfrac32 k_BT$, the same for every gas."
        },
        {
          "text": "pressure",
          "feedback": "Pressure can change at the same temperature without changing the average kinetic energy."
        },
        {
          "text": "molar mass",
          "feedback": "Heavier molecules move slower, but their average kinetic energy is the same at a given temperature."
        }
      ]
    },
    {
      "id": "kinetic-temperature.p-vrms-4t",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "If the absolute temperature of a gas is made four times as large, its rms speed becomes",
      "options": [
        {
          "text": "four times as large",
          "feedback": "rms speed goes as the square root of temperature."
        },
        {
          "text": "sixteen times as large",
          "feedback": "That would be $T^2$; it is $\\sqrt T$."
        },
        {
          "text": "unchanged",
          "feedback": "Hotter gas has faster molecules."
        },
        {
          "text": "twice as large",
          "correct": true,
          "feedback": "$v_{rms} \\propto \\sqrt T$, and $\\sqrt 4 = 2$."
        }
      ]
    },
    {
      "id": "kinetic-temperature.p-zero-k",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "According to kinetic theory, the average kinetic energy of ideal-gas molecules at 0 K is",
      "options": [
        {
          "text": "the same as at 273 K",
          "feedback": "It's proportional to T."
        },
        {
          "text": "zero",
          "correct": true,
          "feedback": "$\\tfrac32 k_BT = 0$ at $T = 0$."
        },
        {
          "text": "$\\tfrac32 k_B$",
          "feedback": "Multiply by T = 0."
        },
        {
          "text": "infinite",
          "feedback": "It falls to zero."
        }
      ]
    },
    {
      "id": "kinetic-temperature.p-ke-27c",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Find the average translational kinetic energy of a gas molecule at 27 °C. Take $k_B = 1.38 \\times 10^{-23}$ J K⁻¹.",
      "modelAnswer": "The average translational kinetic energy of a molecule is $\\tfrac32 k_BT$, with $T = 300$ K.\nSo it is $1.5 \\times 1.38 \\times 10^{-23} \\times 300 \\approx 6.2 \\times 10^{-21}$ J, the same for every gas at this temperature."
    },
    {
      "id": "kinetic-temperature.p-o2-vrms",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Find the rms speed of oxygen molecules at 300 K. Molar mass of oxygen = 0.032 kg mol⁻¹, $R = 8.31$ J mol⁻¹ K⁻¹.",
      "modelAnswer": "The rms speed of the molecules is $v_{rms} = \\sqrt{\\dfrac{3RT}{M}}$, where $M$ is the molar mass in kg mol⁻¹.\nSubstituting the values gives $v_{rms} = \\sqrt{\\dfrac{3 \\times 8.31 \\times 300}{0.032}} \\approx 483$ m s⁻¹, faster than the speed of sound in air."
    },
    {
      "id": "kinetic-temperature.p-h2-o2",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Find the ratio of the rms speeds of hydrogen and oxygen molecules at the same temperature.",
      "modelAnswer": "At the same temperature, $v_{rms} = \\sqrt{3RT/M}$, so $v_{rms} \\propto 1/\\sqrt M$.\nSo the ratio is $\\dfrac{v_{H_2}}{v_{O_2}} = \\sqrt{\\dfrac{32}{2}} = 4$: hydrogen molecules move four times as fast."
    },
    {
      "id": "kinetic-temperature.p-derive-kt",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Starting from $P = \\tfrac13 nm\\overline{v^2}$, show that the average translational kinetic energy of a molecule is $\\tfrac32 k_BT$.",
      "modelAnswer": "For $N$ molecules in volume $V$, $n = N/V$, so $PV = \\tfrac13 Nm\\overline{v^2} = \\tfrac23 N\\left(\\tfrac12 m\\overline{v^2}\\right)$.\nThe ideal gas equation in molecular form is $PV = Nk_BT$.\nEquating the two gives $\\tfrac12 m\\overline{v^2} = \\tfrac32 k_BT$: the average kinetic energy is proportional to the absolute temperature."
    },
    {
      "id": "kinetic-temperature.p-h2-escape",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "At what temperature would the rms speed of hydrogen molecules equal the Earth's escape speed of 11.2 km s⁻¹? Why has the Earth lost most of its free hydrogen even though its air is much colder? ($M_{H_2} = 0.002$ kg mol⁻¹, $R = 8.31$ J mol⁻¹ K⁻¹)",
      "modelAnswer": "Setting $\\sqrt{3RT/M} = 1.12 \\times 10^4$ m s⁻¹ gives $T = \\dfrac{Mv^2}{3R} = \\dfrac{0.002 \\times (1.12 \\times 10^4)^2}{3 \\times 8.31}$.\nSo the temperature would be about $1 \\times 10^4$ K.\nMolecular speeds are spread out, so even at ordinary temperatures a small fraction of light hydrogen molecules exceed the escape speed, and over millions of years most of the hydrogen has leaked away."
    },
    {
      "id": "kinetic-temperature.p-double",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A gas is at 27 °C. To what temperature must it be heated (a) to double the rms speed of its molecules, (b) to double their average kinetic energy?",
      "modelAnswer": "The rms speed is proportional to $\\sqrt T$, so doubling it needs four times the absolute temperature.\n(a) So the gas must be heated to $4 \\times 300 = 1200$ K, which is 927 °C.\n(b) The average kinetic energy is proportional to $T$, so doubling it needs $2 \\times 300 = 600$ K, which is 327 °C."
    },
    {
      "id": "kinetic-temperature.p-temp-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Give the kinetic interpretation of temperature. (b) Write the rms speed in terms of temperature and molar mass. (c) Find the rms speed of nitrogen molecules at 300 K. (d) Why do lighter molecules move faster at the same temperature? ($M = 0.028$ kg mol⁻¹, $R = 8.31$ J mol⁻¹ K⁻¹)",
      "modelAnswer": "(a) The absolute temperature of a gas is a measure of the average translational kinetic energy of its molecules: $\\tfrac12 m\\overline{v^2} = \\tfrac32 k_BT$.\nSo at absolute zero the molecules would have no kinetic energy, and every gas at the same temperature has the same average kinetic energy per molecule.\n(b) The rms speed is $v_{rms} = \\sqrt{\\dfrac{3k_BT}{m}} = \\sqrt{\\dfrac{3RT}{M}}$.\n(c) For nitrogen at 300 K, $v_{rms} = \\sqrt{3 \\times 8.31 \\times 300/0.028} \\approx 517$ m s⁻¹.\n(d) All molecules at the same temperature have the same average kinetic energy, so lighter molecules must move faster."
    },
    {
      "id": "kinetic-temperature.p-he-ar",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A vessel contains equal masses of helium ($M = 4$ g mol⁻¹) and argon ($M = 40$ g mol⁻¹) at 300 K. Find the ratio, helium to argon, of (a) the average kinetic energy per atom, (b) the rms speed, (c) the number of atoms, (d) the partial pressures.",
      "modelAnswer": "(a) Both gases are at the same temperature, so the average kinetic energy per atom is the same: the ratio is 1 : 1.\n(b) The rms speed is proportional to $1/\\sqrt M$, so the ratio is $\\sqrt{40/4} = \\sqrt{10} \\approx 3.16$ : 1.\n(c) For equal masses, the number of atoms is inversely proportional to the molar mass, so the ratio is 10 : 1.\n(d) Each partial pressure is proportional to the number of atoms in the same volume at the same temperature.\nSo the ratio of partial pressures is also 10 : 1."
    },
    {
      "id": "kinetic-temperature.p-ar-same-ke",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** At the same temperature, hydrogen and oxygen molecules have the same average kinetic energy.\n**Reason (R):** The average kinetic energy of a molecule depends only on the absolute temperature.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. $\\tfrac32 k_BT$ for every gas."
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
      "id": "kinetic-temperature.p-ar-h2-faster",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** At the same temperature, hydrogen molecules move faster on average than oxygen molecules.\n**Reason (R):** At the same temperature, hydrogen molecules have more kinetic energy than oxygen molecules.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false, so it can't explain A."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false. Their average kinetic energies are equal; hydrogen is faster because it is lighter."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false. Their average kinetic energies are equal; hydrogen is faster because it is lighter."
        },
        {
          "text": "Both A and R are false.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "kinetic-temperature.p-case-ke",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Kinetic theory links temperature to molecular motion: the average translational kinetic energy of a molecule is $\\tfrac32 k_BT$, with $k_B = 1.38 \\times 10^{-23}$ J K⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "kinetic-temperature.p-case-ke-1",
          "question": "The average kinetic energy per molecule at 300 K is about",
          "options": [
            {
              "text": "$6.2 \\times 10^{-23}$ J",
              "feedback": "Multiply by 300."
            },
            {
              "text": "$300$ J",
              "feedback": "Molecular energies are tiny."
            },
            {
              "text": "$6.2 \\times 10^{-21}$ J",
              "correct": true,
              "feedback": "$1.5 \\times 1.38 \\times 10^{-23} \\times 300$."
            },
            {
              "text": "$4.1 \\times 10^{-21}$ J",
              "feedback": "Multiply by 1.5."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kinetic-temperature.p-case-ke-2",
          "question": "Doubling the absolute temperature makes the average kinetic energy",
          "options": [
            {
              "text": "unchanged",
              "feedback": "It depends on T."
            },
            {
              "text": "double",
              "correct": true,
              "feedback": "It's proportional to T."
            },
            {
              "text": "four times",
              "feedback": "It's linear in T."
            },
            {
              "text": "√2 times",
              "feedback": "That's for $v_{rms}$."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kinetic-temperature.p-case-ke-3",
          "question": "At the same temperature, the average kinetic energy of helium compared with nitrogen molecules is",
          "options": [
            {
              "text": "larger",
              "feedback": "Helium moves faster, but its KE is the same."
            },
            {
              "text": "seven times larger",
              "feedback": "It doesn't depend on mass."
            },
            {
              "text": "smaller",
              "feedback": "It's the same."
            },
            {
              "text": "the same",
              "correct": true,
              "feedback": "It depends only on T."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kinetic-temperature.p-case-ke-4",
          "question": "Temperature, in kinetic theory, is a measure of",
          "options": [
            {
              "text": "the pressure only",
              "feedback": "It's about kinetic energy."
            },
            {
              "text": "the size of molecules",
              "feedback": "It's about their motion."
            },
            {
              "text": "the average kinetic energy of the molecules",
              "correct": true,
              "feedback": "That's the kinetic interpretation."
            },
            {
              "text": "the number of molecules",
              "feedback": "That doesn't set the temperature."
            }
          ]
        }
      ]
    },
    {
      "id": "kinetic-temperature.p-case-vrms",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "The rms speed of gas molecules is $v_{rms} = \\sqrt{3RT/M}$, where $M$ is the molar mass in kg mol⁻¹. Take $R = 8.3$ J mol⁻¹ K⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "kinetic-temperature.p-case-vrms-1",
          "question": "The rms speed of nitrogen ($M = 0.028$) at 300 K is about",
          "options": [
            {
              "text": "1600 m s⁻¹",
              "feedback": "Too fast for nitrogen: 3 × 8.3 × 300 ÷ 0.028 ≈ 2.7 × 10⁵, whose square root is about 520."
            },
            {
              "text": "270 000 m s⁻¹",
              "feedback": "Take the square root."
            },
            {
              "text": "520 m s⁻¹",
              "correct": true,
              "feedback": "$\\sqrt{3 \\times 8.3 \\times 300/0.028}$."
            },
            {
              "text": "52 m s⁻¹",
              "feedback": "Check the arithmetic."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kinetic-temperature.p-case-vrms-2",
          "question": "At 1200 K, the rms speed of nitrogen is",
          "options": [
            {
              "text": "about 520 m s⁻¹",
              "feedback": "It rises with T."
            },
            {
              "text": "about 260 m s⁻¹",
              "feedback": "Hotter, faster."
            },
            {
              "text": "about 1030 m s⁻¹, double",
              "correct": true,
              "feedback": "4× T gives 2× speed."
            },
            {
              "text": "about 2080 m s⁻¹, four times",
              "feedback": "It goes as √T."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kinetic-temperature.p-case-vrms-3",
          "question": "The ratio of rms speeds of hydrogen ($M = 0.002$) and oxygen ($M = 0.032$) at the same temperature is",
          "options": [
            {
              "text": "16 : 1",
              "feedback": "Take the square root."
            },
            {
              "text": "4 : 1",
              "correct": true,
              "feedback": "$\\sqrt{32/2}$."
            },
            {
              "text": "1 : 4",
              "feedback": "Lighter is faster."
            },
            {
              "text": "1 : 1",
              "feedback": "They differ in mass."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "kinetic-temperature.p-case-vrms-4",
          "question": "Earth's atmosphere has little hydrogen mainly because",
          "options": [
            {
              "text": "hydrogen molecules have no kinetic energy",
              "feedback": "They move fastest."
            },
            {
              "text": "its light molecules move fast, and some exceed escape speed",
              "correct": true,
              "feedback": "Over time they leak away."
            },
            {
              "text": "hydrogen doesn't exist naturally",
              "feedback": "It escaped."
            },
            {
              "text": "hydrogen is heavier than air",
              "feedback": "It's the lightest gas."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
