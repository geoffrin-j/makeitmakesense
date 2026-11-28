import type { Topic } from "../../schema";
import { ar } from "../shared";

export const entropy: Topic = {
  id: "entropy",
  title: "Spontaneity and entropy",
  summary: "Ice melts on its own even though melting absorbs heat. Something besides energy decides direction.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Put one drop of food colour into a still glass of water. Within minutes, it has spread through the whole glass.",
        "Nobody stirred it. And you'll never see the colour gather itself back into a drop.",
      ],
      question: {
        kind: "mcq",
        id: "entropy.dye",
        question: "Why does the colour spread out?",
        options: [
          {
            text: "Spreading releases a lot of energy",
            feedback: "Mixing like this involves almost no energy change. Something else drives it.",
          },
          {
            text: "There are vastly more spread-out arrangements than gathered ones",
            correct: true,
            feedback: "Yes. Random motion almost always ends up in one of the far more numerous spread-out arrangements.",
          },
          {
            text: "Gravity pulls it down and around",
            feedback: "It spreads sideways and upwards too. Gravity isn't what's doing it.",
          },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **spontaneous** process happens on its own, without continuous help from outside. It doesn't have to be fast: iron rusting is spontaneous, just slow.",
        "Many spontaneous reactions are exothermic, like burning fuel. So maybe \"$\\Delta H$ negative\" decides direction?",
      ],
    },
    {
      type: "predict",
      messages: ["Test that idea. An ice cube sits on a plate at 25 °C. Melting absorbs heat: $\\Delta H$ is positive."],
      question: {
        kind: "mcq",
        id: "entropy.ice-melts",
        question: "Does the ice melt on its own?",
        options: [
          {
            text: "Yes",
            correct: true,
            feedback: "Of course it does. So an endothermic process can be spontaneous, and $\\Delta H$ alone can't decide direction.",
          },
          { text: "No, it needs heat supplied", feedback: "The warm room supplies the heat by itself. Nobody has to do anything: it's spontaneous." },
        ],
      },
    },
    {
      type: "name-it",
      intro: "The missing factor is a measure of how spread out, or disordered, things are.",
      term: "Entropy",
      statement:
        "Entropy, $S$, is a measure of the randomness or disorder of a system: the more ways its energy and particles can be arranged, the higher its entropy. For a reversible change at temperature $T$:",
      formula: "\\Delta S = \\dfrac{q_{rev}}{T}",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "entropy.same-heat",
        question: "1000 J of heat is added reversibly to one system at 100 K and to another at 500 K. Which has the larger $\\Delta S$?",
        options: [
          { text: "The one at 100 K", correct: true, feedback: "Yes. ΔS = q/T: 1000 ÷ 100 = 10 J K⁻¹, versus 1000 ÷ 500 = 2 J K⁻¹." },
          { text: "The one at 500 K", feedback: "ΔS = q/T, so a higher T gives a smaller ΔS: 2 J K⁻¹ at 500 K versus 10 J K⁻¹ at 100 K." },
          { text: "Both the same, since q is the same", feedback: "The same heat matters more to a cold system: ΔS = q/T is 10 J K⁻¹ at 100 K but 2 J K⁻¹ at 500 K." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Why divide by $T$? Shouting in a silent exam hall causes a huge disturbance; the same shout at a busy railway station barely matters.",
        "Heat added to a cold system makes a big difference to its disorder; the same heat added to a hot system makes less.",
        "Melting ice at 273 K: $\\Delta S = 6000 / 273 = 22.0$ J K⁻¹ mol⁻¹.",
      ],
    },
    {
      type: "trap",
      messages: ["Solid → liquid → gas: entropy rises. More moles of gas: entropy rises."],
      question: {
        kind: "mcq",
        id: "entropy.decrease",
        question: "Which process has a **decrease** in entropy?",
        options: [
          {
            text: "Water freezing into ice",
            correct: true,
            feedback: "Yes. Molecules lock into an ordered crystal, so disorder drops: $\\Delta S < 0$.",
          },
          { text: "Sugar dissolving in water", feedback: "The ordered crystal breaks up and spreads through the water. Entropy increases." },
          { text: "Dry ice (solid $\\ce{CO2}$) turning into gas", feedback: "Solid to gas is a big increase in disorder." },
          {
            text: "$\\ce{2NaHCO3(s) -> Na2CO3(s) + CO2(g) + H2O(g)}$",
            feedback: "A solid produces two gases. That's a large increase in entropy.",
          },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "So what really decides direction? The **total** entropy of the system plus its surroundings.",
        "**Second law:** in any spontaneous process, the entropy of the universe increases: $\\Delta S_{total} = \\Delta S_{sys} + \\Delta S_{surr} > 0$. At equilibrium, $\\Delta S_{total} = 0$.",
        "**Third law:** the entropy of a perfectly crystalline substance is zero at absolute zero (0 K). That lets us find absolute values of $S$.",
      ],
    },
    {
      type: "worked",
      problem: "Water's enthalpy of vaporisation is 40.79 kJ mol⁻¹ at its boiling point, 373 K. Find the entropy of vaporisation.",
      steps: [
        "At the boiling point, liquid and vapour are in equilibrium, so the change is reversible: $\\Delta S = q_{rev}/T = \\Delta_{vap}H/T$.",
        "Convert to joules: 40.79 kJ = 40 790 J.",
        "$\\Delta_{vap}S$ = 40 790 ÷ 373 = 109.4 J K⁻¹ mol⁻¹.",
      ],
      answer: "$\\Delta_{vap}S$ ≈ 109 J K⁻¹ mol⁻¹, five times the entropy of melting (22 J K⁻¹ mol⁻¹): a gas is far more disordered than a liquid.",
    },
    {
      type: "explain-it",
      id: "entropy.explain-temperature",
      prompt: "Why does the same amount of heat cause a bigger entropy change at a low temperature than at a high one?",
      modelAnswer:
        "ΔS = q_rev/T, so for the same heat, a lower T gives a bigger ΔS. A cold system has particles moving slowly and is quite ordered, so extra heat greatly increases its disorder. A hot system is already very disordered, so the same heat adds relatively little extra randomness.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "entropy.exam-third",
          question: "State the third law of thermodynamics.",
          modelAnswer: "The entropy of a perfectly crystalline substance approaches zero as the temperature approaches absolute zero.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "entropy.exam-ar-endo",
          question:
            "**Assertion (A):** Some endothermic processes are spontaneous.\n**Reason (R):** In a spontaneous process, the total entropy of the system and surroundings increases.",
          options: ar(0, [
            "Correct. An endothermic process can be spontaneous if it increases total entropy enough.",
            "R does explain A: the criterion is total entropy, not enthalpy.",
            "R is true: it's the second law.",
            "A is true. Ice melting at room temperature is endothermic and spontaneous.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "entropy.exam-vap",
          question:
            "Calculate the entropy change when 1 mol of water vaporises at 373 K. $\\Delta_{vap}H = 40.79$ kJ mol⁻¹.",
          modelAnswer:
            "$\\Delta S = \\dfrac{\\Delta_{vap}H}{T} = \\dfrac{40\\,790}{373} = 109.4$ J K⁻¹ mol⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "entropy.exam-isolated",
          question: "For a spontaneous process in an isolated system ($\\Delta U = 0$), $\\Delta S$ is:",
          options: [
            {
              text: "Greater than zero",
              correct: true,
              feedback: "Yes. An isolated system has no surroundings to exchange with, so its own entropy must rise.",
            },
            { text: "Less than zero", feedback: "Entropy of an isolated system never decreases in a spontaneous process." },
            { text: "Zero", feedback: "$\\Delta S = 0$ only at equilibrium. A spontaneous process increases it." },
            { text: "Cannot be predicted", feedback: "It can: the second law says it must increase." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        {
          term: "Spontaneous process",
          meaning: "A process that occurs on its own, without continuous outside help, once started. It may be fast or slow.",
        },
        { term: "Entropy ($S$)", meaning: "A measure of the degree of randomness or disorder of a system. A state function." },
        {
          term: "Second law",
          meaning: "The entropy of an isolated system (the universe) increases in a spontaneous process.",
        },
        {
          term: "Third law",
          meaning: "The entropy of a perfectly crystalline substance is zero at absolute zero (0 K).",
        },
      ],
      formulas: [
        { tex: "\\Delta S = \\dfrac{q_{rev}}{T}", note: "Entropy change for a reversible process at temperature $T$.", units: "J K⁻¹ mol⁻¹" },
        { tex: "\\Delta S_{total} = \\Delta S_{sys} + \\Delta S_{surr} > 0", note: "Condition for a spontaneous process." },
        { tex: "\\Delta S_{surr} = -\\dfrac{\\Delta H_{sys}}{T}", note: "Surroundings at constant temperature and pressure.", units: "J K⁻¹ mol⁻¹" },
      ],
      points: [
        "Entropy increases: solid → liquid → gas, dissolving, increase in moles of gas, heating.",
        "Melting ice (273 K): $\\Delta S$ = 22.0 J K⁻¹ mol⁻¹. Boiling water (373 K): 109.4 J K⁻¹ mol⁻¹.",
        "A negative $\\Delta H$ alone does not guarantee spontaneity.",
        "Isolated system: spontaneous if $\\Delta S > 0$; at equilibrium $\\Delta S = 0$.",
      ],
      mistakes: [
        "Don't divide kJ by K and call it J K⁻¹.",
        "Don't say every spontaneous process has $\\Delta S_{sys} > 0$; it's $\\Delta S_{total}$.",
      ],
      examTips: [
        "Entropy units are J K⁻¹ mol⁻¹. Convert kJ to J before dividing by $T$.",
        "To predict the sign of $\\Delta S$ for a reaction, compare moles of gas first.",
        "Spontaneous doesn't mean fast. Mention this if a question asks about rate.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "entropy.p-highest",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which of these has the highest entropy per mole?",
      "options": [
        {
          "text": "Water at 25 °C",
          "feedback": "Liquids are less disordered than gases."
        },
        {
          "text": "Water at 0 °C",
          "feedback": "A liquid has less entropy than a gas."
        },
        {
          "text": "Steam at 100 °C",
          "correct": true,
          "feedback": "Gas molecules are most disordered."
        },
        {
          "text": "Ice at 0 °C",
          "feedback": "Solids are most ordered."
        }
      ]
    },
    {
      "id": "entropy.p-define",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What is entropy? Give two processes in which the entropy of the system increases, and state the second law in terms of entropy.",
      "modelAnswer": "Entropy is a measure of the disorder or randomness of a system, and of how its energy is spread out; it is a state function.\nEntropy increases when ice melts or water evaporates, and when a solid such as sugar dissolves in water.\nThe second law: in a spontaneous process, the total entropy of the system and surroundings increases."
    },
    {
      "id": "entropy.p-case-entropy",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Entropy (S) measures disorder. Gases have much higher entropy than liquids, which have higher entropy than solids. Processes that increase the number of gas molecules or mix substances usually increase entropy.",
      "parts": [
        {
          "kind": "mcq",
          "id": "entropy.p-case-entropy-1",
          "question": "The order of entropy for a substance is",
          "options": [
            {
              "text": "solid > liquid > gas",
              "feedback": "Solids are most ordered."
            },
            {
              "text": "all equal",
              "feedback": "They differ greatly."
            },
            {
              "text": "liquid > gas > solid",
              "feedback": "Gases have the most."
            },
            {
              "text": "gas > liquid > solid",
              "correct": true,
              "feedback": "Gas particles are most disordered."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "entropy.p-case-entropy-2",
          "question": "When salt dissolves in water, the entropy",
          "options": [
            {
              "text": "becomes zero",
              "feedback": "It increases."
            },
            {
              "text": "decreases",
              "feedback": "The ions become more spread out."
            },
            {
              "text": "increases",
              "correct": true,
              "feedback": "Ions spread through the solution."
            },
            {
              "text": "stays the same",
              "feedback": "It increases."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "entropy.p-case-entropy-3",
          "question": "When steam condenses to water, the entropy of the water",
          "options": [
            {
              "text": "decreases",
              "correct": true,
              "feedback": "Gas becomes liquid."
            },
            {
              "text": "doubles",
              "feedback": "It falls."
            },
            {
              "text": "increases",
              "feedback": "Liquids are more ordered."
            },
            {
              "text": "stays the same",
              "feedback": "It falls."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "entropy.p-case-entropy-4",
          "question": "The SI unit of entropy is",
          "options": [
            {
              "text": "J",
              "feedback": "That's energy."
            },
            {
              "text": "J K⁻¹",
              "correct": true,
              "feedback": "Molar entropy is J K⁻¹ mol⁻¹."
            },
            {
              "text": "K",
              "feedback": "That's temperature."
            },
            {
              "text": "kJ mol⁻¹",
              "feedback": "That's enthalpy."
            }
          ]
        }
      ]
    },
    {
      "id": "entropy.p-melting",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The entropy of fusion at the melting point $T_m$ is",
      "options": [
        {
          "text": "$\\Delta_{fus}H/T_m$",
          "correct": true,
          "feedback": "$\\Delta S = q_{rev}/T$."
        },
        {
          "text": "zero",
          "feedback": "Melting increases entropy."
        },
        {
          "text": "$\\Delta_{fus}H \\times T_m$",
          "feedback": "Divide by temperature."
        },
        {
          "text": "$T_m/\\Delta_{fus}H$",
          "feedback": "Upside down."
        }
      ]
    },
    {
      "id": "entropy.p-ar-dissolve",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Entropy decreases when sugar dissolves in water.\n**Reason (R):** When a solid dissolves, its particles become more randomly distributed.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false: dissolving increases entropy."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false, but R is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "entropy.p-vap",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "The enthalpy of vaporisation of water is 40.7 kJ mol⁻¹ at its boiling point, 373 K. Find the entropy of vaporisation.",
      "modelAnswer": "At the boiling point the change is reversible, so the entropy change is $\\Delta S = \\Delta H/T$.\nSo the entropy of vaporisation is $40\\,700/373 \\approx 109$ J K⁻¹ mol⁻¹."
    },
    {
      "id": "entropy.p-case-second-law",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "The second law says that the total entropy of the universe increases in any spontaneous process: $\\Delta S_{total} = \\Delta S_{system} + \\Delta S_{surroundings} > 0$. At constant T and p, $\\Delta S_{surr} = -\\Delta H/T$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "entropy.p-case-second-law-1",
          "question": "An exothermic reaction makes the entropy of the surroundings",
          "options": [
            {
              "text": "become zero",
              "feedback": "It increases."
            },
            {
              "text": "stay the same",
              "feedback": "It increases."
            },
            {
              "text": "decrease",
              "feedback": "Heat released increases their disorder."
            },
            {
              "text": "increase",
              "correct": true,
              "feedback": "Heat released spreads into the surroundings."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "entropy.p-case-second-law-2",
          "question": "For a spontaneous process, $\\Delta S_{total}$ is",
          "options": [
            {
              "text": "equal to ΔH",
              "feedback": "It's positive."
            },
            {
              "text": "negative",
              "feedback": "That's a non-spontaneous process."
            },
            {
              "text": "zero",
              "feedback": "That's equilibrium."
            },
            {
              "text": "positive",
              "correct": true,
              "feedback": "Second law."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "entropy.p-case-second-law-3",
          "question": "At equilibrium, $\\Delta S_{total}$ is",
          "options": [
            {
              "text": "maximum and positive",
              "feedback": "Total entropy is at its maximum, so its change is zero."
            },
            {
              "text": "infinite",
              "feedback": "It's zero."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "No net change."
            },
            {
              "text": "negative",
              "feedback": "It's zero."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "entropy.p-case-second-law-4",
          "question": "A reaction with $\\Delta S_{system} < 0$ can still be spontaneous if",
          "options": [
            {
              "text": "it is at equilibrium",
              "feedback": "Then nothing happens."
            },
            {
              "text": "it is exothermic enough to raise the surroundings' entropy more",
              "correct": true,
              "feedback": "Then ΔS_total > 0."
            },
            {
              "text": "it is endothermic",
              "feedback": "Then ΔS_surr is negative too."
            },
            {
              "text": "never",
              "feedback": "It can, if ΔH is negative enough."
            }
          ]
        }
      ]
    },
    {
      "id": "entropy.p-entropy-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Define entropy and write the expression for the entropy change in a reversible process. (b) Predict the sign of ΔS for: (i) water freezing, (ii) $\\ce{NH4Cl(s) -> NH3(g) + HCl(g)}$, (iii) $\\ce{2SO2(g) + O2(g) -> 2SO3(g)}$. (c) State the second law of thermodynamics.",
      "modelAnswer": "(a) Entropy is a state function that measures the disorder of a system; for a reversible change at temperature T, $\\Delta S = q_{rev}/T$.\n(b)(i) When water freezes, the molecules become ordered in a crystal, so ΔS is negative.\n(ii) A solid gives two moles of gas, so ΔS is positive.\n(iii) Three moles of gas give two, so the disorder falls and ΔS is negative.\n(c) The total entropy of an isolated system (the universe) increases in every spontaneous process."
    },
    {
      "id": "entropy.p-ar-universe",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The entropy of the universe increases in every spontaneous process.\n**Reason (R):** Entropy is a measure of disorder.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but A is the second law; R just describes entropy."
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
    {
      "id": "entropy.p-signs",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Predict the sign of ΔS for (i) $\\ce{2SO2(g) + O2(g) -> 2SO3(g)}$ and (ii) $\\ce{NH4Cl(s) -> NH3(g) + HCl(g)}$, giving reasons.",
      "modelAnswer": "(i) Three moles of gas become two, so the system becomes more ordered and ΔS is negative.\n(ii) A solid produces two moles of gas, so disorder increases greatly and ΔS is positive."
    },
    {
      "id": "entropy.p-total",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A reaction at 300 K has $\\Delta H = -100$ kJ mol⁻¹ and $\\Delta S_{system} = -50$ J K⁻¹ mol⁻¹. (a) Find $\\Delta S_{surroundings}$. (b) Find $\\Delta S_{total}$ and say whether the reaction is spontaneous. (c) Check your answer using ΔG. (d) Is it spontaneous at 2500 K?",
      "modelAnswer": "(a) The heat released flows into the surroundings, so $\\Delta S_{surr} = -\\Delta H/T = 100\\,000/300 \\approx +333$ J K⁻¹ mol⁻¹.\n(b) The total entropy change is $\\Delta S_{total} = -50 + 333 = +283$ J K⁻¹ mol⁻¹, which is positive, so the reaction is spontaneous.\n(c) Using Gibbs energy, $\\Delta G = \\Delta H - T\\Delta S = -100 - 300 \\times (-0.050) = -85$ kJ mol⁻¹, which is negative, agreeing with (b).\n(d) At 2500 K, $\\Delta S_{surr} = 100\\,000/2500 = 40$ J K⁻¹ mol⁻¹.\nThe total is then $40 - 50 = -10$ J K⁻¹ mol⁻¹, so the reaction is not spontaneous at 2500 K."
    },
  ],
  // practice-bank:end
};
