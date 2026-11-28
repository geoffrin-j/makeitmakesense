import type { Topic } from "../../schema";
import { ar } from "../shared";

export const transformers: Topic = {
  id: "transformers",
  title: "Transformers",
  summary: "Two coils on one iron core can change 230 V into 12 V for a charger, or 11 kV into 400 kV for a power line. The ratio of their turns does it all.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["A transformer's primary coil is connected to a 12 V battery (steady DC)."],
      question: {
        kind: "mcq",
        id: "transformers.dc",
        question: "What voltage appears across the secondary coil, once the current is steady?",
        options: [
          {
            text: "Zero: a steady current gives a steady flux, which induces nothing",
            correct: true,
            feedback: "Yes. Transformers need alternating current.",
          },
          { text: "12 V times the turns ratio", feedback: "That's for AC; DC gives no changing flux." },
          { text: "12 V", feedback: "With DC, no emf is induced in the secondary." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A transformer has two coils wound on a soft iron core: the **primary** (N_p turns), connected to the AC supply, and the **secondary** (N_s turns), connected to the load.",
        "The alternating current in the primary creates an alternating flux in the core. The core carries this flux through the secondary, inducing an alternating emf in it: mutual induction.",
      ],
    },
    {
      type: "derivation",
      title: "Voltage and current ratios",
      steps: [
        "Assume an ideal transformer: all the flux Φ links both coils, and the coils have negligible resistance.",
        "Each turn has the same emf, $-\\frac{d\\Phi}{dt}$. So $\\varepsilon_s = -N_s\\frac{d\\Phi}{dt}$ and the back emf in the primary is $\\varepsilon_p = -N_p\\frac{d\\Phi}{dt}$.",
        "With negligible resistance, $v_p = \\varepsilon_p$ and $v_s = \\varepsilon_s$, so $\\frac{v_s}{v_p} = \\frac{N_s}{N_p}$.",
        "If no energy is lost, power in = power out: $i_pv_p = i_sv_s$, so $\\frac{i_s}{i_p} = \\frac{N_p}{N_s}$.",
      ],
      result: "\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "transformers.stepup",
        question: "A step-up transformer raises the voltage 10 times. What happens to the current?",
        options: [
          { text: "It falls to one tenth (ideally)", correct: true, feedback: "Yes. Power in = power out." },
          { text: "It rises 10 times", feedback: "That would create energy." },
          { text: "It stays the same", feedback: "VI must stay the same." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Energy losses in real transformers",
      statement:
        "**Flux leakage:** not all the primary flux passes through the secondary (reduced by winding one coil over the other). **Resistance of the windings:** I²R heating (reduced with thick wire). **Eddy currents:** induced in the iron core, heating it (reduced with a laminated core). **Hysteresis:** energy lost as the core is magnetised back and forth (reduced with low-hysteresis material).",
    },
    {
      type: "trap",
      messages: ["A student says a step-up transformer gives you more energy, since the voltage goes up."],
      question: {
        kind: "mcq",
        id: "transformers.energy",
        question: "What's wrong with this?",
        options: [
          {
            text: "The current goes down in the same ratio, so the power out is at most the power in",
            correct: true,
            feedback: "Yes. A transformer trades voltage for current; it can't create energy.",
          },
          { text: "Nothing: higher voltage means more energy", feedback: "Power is VI; I drops." },
          { text: "Step-up transformers lower the voltage", feedback: "They raise it, and lower the current." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A transformer steps 220 V down to 11 V for a lamp rated 44 W. The primary has 2000 turns. Assuming it is ideal, find the number of secondary turns, the secondary current and the primary current.",
      steps: [
        "$N_s = N_p\\frac{V_s}{V_p} = 2000 \\times \\frac{11}{220}$ $= 100$ turns.",
        "$I_s = \\frac{P}{V_s} = \\frac{44}{11}$ $= 4$ A.",
        "$I_p = \\frac{P}{V_p} = \\frac{44}{220}$ $= 0.2$ A.",
      ],
      answer: "100 turns; 4 A; 0.2 A.",
    },
    {
      type: "explain-it",
      id: "transformers.explain",
      prompt: "Explain the principle and working of a transformer and derive the relation between the voltages and currents. State two sources of energy loss and how each is reduced.",
      modelAnswer:
        "A transformer works on mutual induction. An alternating current in the primary coil produces an alternating magnetic flux in the soft iron core, which links the secondary coil and induces an alternating emf in it. In an ideal transformer, the same flux Φ links each turn of both coils, so the emfs are ε_p = −N_p dΦ/dt and ε_s = −N_s dΦ/dt, giving V_s/V_p = N_s/N_p. If there are no losses, the input power equals the output power, V_pI_p = V_sI_s, so I_s/I_p = N_p/N_s. Eddy currents in the core waste energy as heat; they are reduced by using a laminated core. Resistance of the windings causes I²R losses, reduced by using thick copper wire.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "transformers.exam-principle",
          question: "On what principle does a transformer work?",
          modelAnswer: "Mutual induction.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "transformers.exam-ar-laminated",
          question:
            "**Assertion (A):** The core of a transformer is laminated.\n**Reason (R):** Laminating the core reduces energy losses due to eddy currents.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "Both are true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "transformers.exam-eff",
          question: "A transformer takes 5 A at 220 V and delivers 2 A at 500 V. Find its efficiency.",
          modelAnswer: "Input power = 220 × 5 = 1100 W; output power = 500 × 2 = 1000 W.\nEfficiency = 1000/1100 ≈ 0.91, or about 91 %.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "transformers.exam-grid",
          question: "Power is stepped up to 400 kV for transmission and stepped down near towns. The main reason is:",
          options: [
            { text: "the small current at high voltage greatly reduces I²R losses in the lines", correct: true, feedback: "Yes. For the same power, loss ∝ 1/V²." },
            { text: "high voltage travels faster", feedback: "The speed isn't the point." },
            { text: "transformers produce extra energy at high voltage", feedback: "They can't create energy." },
            { text: "towns need 400 kV", feedback: "It's stepped down before use." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [
        { tex: "\\frac{V_s}{V_p} = \\frac{N_s}{N_p}", note: "Voltage ratio = turns ratio." },
        { tex: "\\frac{I_s}{I_p} = \\frac{N_p}{N_s}", note: "Ideal: V_pI_p = V_sI_s." },
      ],
      points: [
        "Works by mutual induction; needs AC.",
        "Step-up: N_s > N_p, voltage up, current down. Step-down: the reverse.",
        "Losses: flux leakage, winding resistance, eddy currents (laminate), hysteresis.",
        "Used to transmit power at high voltage with low losses.",
      ],
      mistakes: ["A transformer can't increase power."],
      examTips: ["Efficiency = output power/input power."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "transformers.p-principle",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A transformer works on the principle of",
      "options": [
        {
          "text": "electrostatic induction",
          "feedback": "It's magnetic induction."
        },
        {
          "text": "the photoelectric effect",
          "feedback": "It's electromagnetic induction."
        },
        {
          "text": "mutual induction",
          "correct": true,
          "feedback": "Changing flux from the primary induces an emf in the secondary."
        },
        {
          "text": "self-induction",
          "feedback": "It's the coupling between two coils."
        }
      ]
    },
    {
      "id": "transformers.p-ar-stepdown",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A step-down transformer increases the current in the secondary circuit.\n**Reason (R):** A transformer works only with alternating current.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are true, but R doesn't explain A. A follows from V_pI_p = V_sI_s."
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
      "id": "transformers.p-turns-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "A transformer has 500 turns in its primary and 50 in its secondary. The primary is connected to 230 V AC. Find the secondary voltage and state the type of transformer.",
      "modelAnswer": "V_s = V_p × N_s/N_p = 230 × 50/500 = 23 V.\nSince N_s < N_p, it is a step-down transformer."
    },
    {
      "id": "transformers.p-charger-e",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A phone charger contains a transformer that takes 230 V AC and gives 5 V AC (which is then converted to DC). Its secondary has 100 turns. It delivers 10 W. Assume it is ideal.",
      "parts": [
        {
          "kind": "mcq",
          "id": "transformers.p-charger-e-1",
          "question": "The number of primary turns is",
          "options": [
            {
              "text": "2",
              "feedback": "The primary has more turns for a step-down."
            },
            {
              "text": "115 000",
              "feedback": "N_p/N_s = V_p/V_s = 46."
            },
            {
              "text": "4600",
              "correct": true,
              "feedback": "N_p = N_s × V_p/V_s = 100 × 46."
            },
            {
              "text": "460",
              "feedback": "230/5 = 46, times 100."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transformers.p-charger-e-2",
          "question": "The secondary current is",
          "options": [
            {
              "text": "0.043 A",
              "feedback": "That's the primary current."
            },
            {
              "text": "50 A",
              "feedback": "I = P/V."
            },
            {
              "text": "2 A",
              "correct": true,
              "feedback": "P/V_s = 10/5."
            },
            {
              "text": "0.5 A",
              "feedback": "10/5 = 2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transformers.p-charger-e-3",
          "question": "The primary current is about",
          "options": [
            {
              "text": "46 A",
              "feedback": "The primary current is smaller."
            },
            {
              "text": "0.043 A",
              "correct": true,
              "feedback": "10/230."
            },
            {
              "text": "2 A",
              "feedback": "That's the secondary."
            },
            {
              "text": "0.43 A",
              "feedback": "10/230 ≈ 0.043."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transformers.p-charger-e-4",
          "question": "If the charger were connected to a 230 V DC supply, its output would be",
          "options": [
            {
              "text": "zero (after the first moment)",
              "correct": true,
              "feedback": "Steady DC gives no changing flux."
            },
            {
              "text": "5 V DC",
              "feedback": "Transformers need AC."
            },
            {
              "text": "230 V",
              "feedback": "No emf is induced with steady DC."
            },
            {
              "text": "5 V AC",
              "feedback": "There's no changing flux."
            }
          ]
        }
      ]
    },
    {
      "id": "transformers.p-derive-e",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Explain the working of a transformer. Derive the relations between the primary and secondary voltages and currents for an ideal transformer. Give two causes of energy loss.",
      "modelAnswer": "An alternating current in the primary coil produces an alternating flux in the soft iron core, which links the secondary coil and induces an alternating emf in it (mutual induction).\nIn an ideal transformer, the same flux Φ links every turn, so ε_p = −N_p dΦ/dt and ε_s = −N_s dΦ/dt, giving V_s/V_p = N_s/N_p.\nWith no losses, the input power equals the output power: V_pI_p = V_sI_s, so I_s/I_p = N_p/N_s.\nEddy currents in the core waste energy as heat; they are reduced by laminating the core.\nThe resistance of the windings causes I²R losses; flux leakage and hysteresis also waste energy."
    },
    {
      "id": "transformers.p-ar-both",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** An ideal transformer can increase both the voltage and the current.\n**Reason (R):** A transformer works equally well with DC.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "Both are false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: if V rises, I falls."
        },
        {
          "text": "Both A and R are false.",
          "correct": true,
          "feedback": "Correct. Energy conservation forbids A, and DC gives no changing flux."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "transformers.p-eff-m",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A transformer takes 2000 W from a 230 V supply and delivers 9 A at 200 V. Find the primary current, the output power and the efficiency.",
      "modelAnswer": "The primary current is I_p = P/V_p = 2000/230 ≈ 8.7 A.\nThe output power is V_sI_s = 200 × 9 = 1800 W.\nThe efficiency is 1800/2000 = 0.9, or 90 %."
    },
    {
      "id": "transformers.p-current",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An ideal transformer has turns ratio N_p : N_s = 1 : 20. If the primary current is 4 A, the secondary current is",
      "options": [
        {
          "text": "5 A",
          "feedback": "4/20 = 0.2."
        },
        {
          "text": "4 A",
          "feedback": "Currents are in the inverse turns ratio."
        },
        {
          "text": "80 A",
          "feedback": "Step-up: current goes down."
        },
        {
          "text": "0.2 A",
          "correct": true,
          "feedback": "I_s = I_p N_p/N_s."
        }
      ]
    },
    {
      "id": "transformers.p-grid-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A station sends 1 MW through lines of total resistance 10 Ω. Compare the power lost when it is sent at 20 kV and when a transformer first steps it up to 200 kV.",
      "modelAnswer": "At 20 kV, the current is 10⁶/(2 × 10⁴) = 50 A, so the loss is I²R = 2500 × 10 = 25 kW.\nAt 200 kV, the current is 5 A, so the loss is 25 × 10 = 250 W.\nStepping up the voltage 10 times cuts the current 10 times and the loss 100 times, which is why transformers are used in power transmission."
    },
    {
      "id": "transformers.p-losses-d",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A transformer takes 1500 W from the mains and delivers 1350 W to its load. Its designer considers several improvements.",
      "parts": [
        {
          "kind": "mcq",
          "id": "transformers.p-losses-d-1",
          "question": "Its efficiency is",
          "options": [
            {
              "text": "10 %",
              "feedback": "That's the fraction lost."
            },
            {
              "text": "150 %",
              "feedback": "Efficiency can't exceed 100 %."
            },
            {
              "text": "90 %",
              "correct": true,
              "feedback": "1350/1500."
            },
            {
              "text": "111 %",
              "feedback": "Output divided by input."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transformers.p-losses-d-2",
          "question": "Making the core from thin insulated sheets (laminations) reduces",
          "options": [
            {
              "text": "winding resistance",
              "feedback": "That needs thicker wire."
            },
            {
              "text": "flux leakage",
              "feedback": "That's reduced by winding the coils together."
            },
            {
              "text": "eddy-current losses",
              "correct": true,
              "feedback": "The sheets break up the eddy-current paths."
            },
            {
              "text": "the turns ratio",
              "feedback": "It's about losses, not ratio."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transformers.p-losses-d-3",
          "question": "Using a core material that is easy to magnetise and demagnetise reduces",
          "options": [
            {
              "text": "copper loss",
              "feedback": "That's winding resistance."
            },
            {
              "text": "hysteresis loss",
              "correct": true,
              "feedback": "Less energy is lost each time the magnetisation reverses."
            },
            {
              "text": "eddy currents",
              "feedback": "That's lamination."
            },
            {
              "text": "the output voltage",
              "feedback": "It's about losses."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "transformers.p-losses-d-4",
          "question": "Using thicker copper wire for the windings reduces",
          "options": [
            {
              "text": "eddy currents in the core",
              "feedback": "That's lamination."
            },
            {
              "text": "the frequency",
              "feedback": "Frequency is set by the supply."
            },
            {
              "text": "hysteresis loss",
              "feedback": "That's the core."
            },
            {
              "text": "I²R losses in the windings",
              "correct": true,
              "feedback": "Lower resistance."
            }
          ]
        }
      ]
    },
    {
      "id": "transformers.p-full-d",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Derive the voltage and current ratios of an ideal transformer. A transformer steps 230 V up to 4600 V and has 100 primary turns. Find the secondary turns, and the primary current if the secondary supplies 0.5 A, assuming an efficiency of 100 %. Why are real transformers less efficient?",
      "modelAnswer": "In an ideal transformer, the same changing flux Φ links every turn of both coils, so ε_p = −N_p dΦ/dt and ε_s = −N_s dΦ/dt, and V_s/V_p = N_s/N_p.\nWith no losses, V_pI_p = V_sI_s, so I_s/I_p = N_p/N_s.\nHere N_s = 100 × 4600/230 = 2000 turns.\nThe primary current is I_p = I_sV_s/V_p = 0.5 × 4600/230 = 10 A.\nReal transformers lose energy through flux leakage, resistance of the windings, eddy currents in the core and hysteresis."
    },
  ],
  // practice-bank:end
};
