import type { Topic } from "../../schema";
import { ar } from "../shared";

export const gibbsEnergy: Topic = {
  id: "gibbs-energy",
  title: "Gibbs energy and equilibrium",
  summary: "Why limestone needs a kiln at 900 °C to turn into lime: one equation for direction and temperature.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Limestone ($\\ce{CaCO3}$) is heated in kilns to make lime ($\\ce{CaO}$), the chuna used in whitewash.",
        "A lump of limestone in your garden never turns into lime on its own. In a kiln at about 900 °C, it does.",
      ],
      question: {
        kind: "mcq",
        id: "gibbs-energy.kiln",
        question: "What does the high temperature change?",
        options: [
          {
            text: "Only how fast it happens",
            feedback: "Heat does speed reactions up, but here it does more: at room temperature the decomposition isn't spontaneous at all.",
          },
          {
            text: "Whether the reaction is spontaneous at all",
            correct: true,
            feedback: "Yes. Temperature can switch a reaction from non-spontaneous to spontaneous.",
          },
          { text: "Nothing; the kiln adds a catalyst", feedback: "There's no catalyst. Temperature alone changes the outcome." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The decomposition is endothermic ($\\Delta H = +178.3$ kJ mol⁻¹), which works against it. But it releases $\\ce{CO2}$ gas, a big entropy increase ($\\Delta S = +160.6$ J K⁻¹ mol⁻¹), which works for it.",
        "We need one quantity that weighs the two against each other, and temperature decides how much the entropy term counts.",
      ],
    },
    {
      type: "name-it",
      term: "Gibbs energy",
      statement:
        "Gibbs energy, $G = H - TS$, is a state function. At constant temperature and pressure, a process is spontaneous if $\\Delta G < 0$, non-spontaneous if $\\Delta G > 0$, and at equilibrium if $\\Delta G = 0$.",
      formula: "\\Delta G = \\Delta H - T\\Delta S",
    },
    {
      type: "predict",
      messages: ["Use the equation to reason, without numbers."],
      question: {
        kind: "mcq",
        id: "gibbs-energy.signs",
        question: "A reaction has $\\Delta H < 0$ and $\\Delta S > 0$. When is it spontaneous?",
        options: [
          {
            text: "At all temperatures",
            correct: true,
            feedback: "Yes. $\\Delta H$ is negative and $-T\\Delta S$ is negative too, so $\\Delta G < 0$ at every $T$.",
          },
          { text: "Only at high temperatures", feedback: "That's the pattern when $\\Delta H > 0$ and $\\Delta S > 0$. Here both terms already favour it." },
          { text: "Only at low temperatures", feedback: "That's the pattern when both $\\Delta H$ and $\\Delta S$ are negative." },
        ],
      },
    },
    {
      type: "visual",
      visual: "gibbs-temperature",
      caption:
        "It starts on limestone's values. ΔG falls as temperature rises, and crosses zero near 1110 K. Move the sliders to see all four sign combinations.",
    },
    {
      type: "trap",
      messages: [
        "Find the temperature where limestone starts decomposing: set $\\Delta G = 0$, so $T = \\Delta H / \\Delta S$.",
        "$\\Delta H = +178.3$ kJ mol⁻¹, $\\Delta S = +160.6$ J K⁻¹ mol⁻¹.",
      ],
      question: {
        kind: "mcq",
        id: "gibbs-energy.limestone",
        question: "Above what temperature is the decomposition spontaneous?",
        options: [
          {
            text: "About 1110 K",
            correct: true,
            feedback: "Yes. $T = 178\\,300 / 160.6 \\approx 1110$ K, about 837 °C. That's why kilns run at around 900 °C.",
          },
          {
            text: "About 1.11 K",
            feedback: "Units! $\\Delta H$ is in kJ and $\\Delta S$ in J. Convert 178.3 kJ to 178 300 J first.",
          },
          { text: "298 K", feedback: "At 298 K, $\\Delta G = 178.3 - 298 \\times 0.1606 = +130$ kJ: not spontaneous." },
          {
            text: "Never, because $\\Delta H$ is positive",
            feedback: "A positive $\\Delta H$ can be beaten by a large enough $T\\Delta S$. That's the whole point of the kiln.",
          },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Gibbs energy also connects to equilibrium. For a reaction with equilibrium constant $K$:",
        "$\\Delta_r G^\\ominus = -RT\\ln K = -2.303\\,RT\\log K$.",
        "If $K > 1$, $\\Delta_r G^\\ominus$ is negative and products are favoured. If $K < 1$, it's positive and reactants are favoured. You'll use this a lot in the Equilibrium chapter.",
      ],
    },
    {
      type: "worked",
      problem: "For limestone, $\\Delta H$ = +178.3 kJ mol⁻¹ and $\\Delta S$ = +160.6 J K⁻¹ mol⁻¹. Is decomposition spontaneous at 298 K?",
      steps: [
        "Use the same units: $\\Delta S$ = 0.1606 kJ K⁻¹ mol⁻¹.",
        "$T\\Delta S$ = 298 × 0.1606 = 47.9 kJ mol⁻¹.",
        "$\\Delta G = \\Delta H - T\\Delta S$ = 178.3 − 47.9 = +130.4 kJ mol⁻¹.",
      ],
      answer: "$\\Delta G$ = +130.4 kJ mol⁻¹ > 0: not spontaneous at room temperature. Limestone is safe in your garden.",
    },
    {
      type: "worked",
      problem: "A reaction has $\\Delta_r G^\\ominus$ = −13.6 kJ mol⁻¹ at 298 K. Find its equilibrium constant. ($R$ = 8.314 J K⁻¹ mol⁻¹)",
      steps: [
        "$\\Delta_r G^\\ominus = -2.303\\,RT\\log K$, so $\\log K = -\\Delta_r G^\\ominus / (2.303\\,RT)$.",
        "2.303 × 8.314 × 298 = 5706 J mol⁻¹.",
        "$\\log K$ = 13 600 ÷ 5706 = 2.38.",
        "$K$ = 10²·³⁸ ≈ 2.4 × 10².",
      ],
      answer: "$K$ ≈ 240. A negative $\\Delta_r G^\\ominus$ means $K > 1$: products are favoured.",
    },
    {
      type: "explain-it",
      id: "gibbs-energy.explain-positive-dh",
      prompt: "How can a reaction with a positive ΔH still be spontaneous? Use ΔG = ΔH − TΔS in your answer.",
      modelAnswer:
        "Spontaneity depends on ΔG, not ΔH alone. If ΔS is positive, the term −TΔS is negative, and at a high enough temperature it becomes larger than ΔH. Then ΔG = ΔH − TΔS is negative and the reaction is spontaneous. Limestone decomposing above about 1110 K is an example.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "gibbs-energy.exam-eq",
          question: "What is the value of $\\Delta G$ for a system at equilibrium?",
          modelAnswer: "Zero ($\\Delta G = 0$).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "gibbs-energy.exam-ar-all-t",
          question:
            "**Assertion (A):** A reaction with $\\Delta H < 0$ and $\\Delta S > 0$ is spontaneous at all temperatures.\n**Reason (R):** For such a reaction, both $\\Delta H$ and $-T\\Delta S$ are negative, so $\\Delta G$ is always negative.",
          options: ar(0, [
            "Correct. Both terms push $\\Delta G$ below zero at every temperature.",
            "R is the full explanation of A.",
            "R is true: a positive $\\Delta S$ makes $-T\\Delta S$ negative.",
            "A is true. Nothing can make $\\Delta G$ positive here.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "gibbs-energy.exam-k",
          question:
            "The equilibrium constant of a reaction is 100 at 298 K. Calculate $\\Delta_r G^\\ominus$. ($R = 8.314$ J K⁻¹ mol⁻¹)",
          modelAnswer:
            "$\\Delta_r G^\\ominus = -2.303\\,RT\\log K = -2.303 \\times 8.314 \\times 298 \\times \\log 100$\n$= -2.303 \\times 8.314 \\times 298 \\times 2 \\approx -11\\,412$ J mol⁻¹ $\\approx -11.4$ kJ mol⁻¹.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "gibbs-energy.exam-cutoff",
          question:
            "For a reaction, $\\Delta H = -10$ kJ mol⁻¹ and $\\Delta S = -20$ J K⁻¹ mol⁻¹. Above what temperature does it stop being spontaneous?",
          options: [
            { text: "500 K", correct: true, feedback: "Yes. $T = \\Delta H/\\Delta S = 10\\,000/20 = 500$ K. Above this, $-T\\Delta S$ outweighs $\\Delta H$." },
            { text: "0.5 K", feedback: "Convert kJ to J: 10 kJ = 10 000 J." },
            { text: "200 K", feedback: "$T = \\Delta H/\\Delta S = 10\\,000 \\div 20$, which is 500 K." },
            { text: "It is spontaneous at all temperatures", feedback: "A negative $\\Delta S$ makes $-T\\Delta S$ positive, and at high $T$ it wins." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Gibbs energy ($G$)", meaning: "$G = H - TS$. A state function whose change predicts spontaneity at constant $T$ and $p$." },
        { term: "Spontaneity criterion", meaning: "$\\Delta G < 0$: spontaneous. $\\Delta G > 0$: non-spontaneous. $\\Delta G = 0$: equilibrium." },
      ],
      formulas: [
        { tex: "\\Delta G = \\Delta H - T\\Delta S", note: "Gibbs equation (constant $T$, $p$).", units: "kJ mol⁻¹" },
        { tex: "\\Delta_r G^\\ominus = -RT\\ln K = -2.303\\,RT\\log K", note: "Links standard Gibbs energy change to the equilibrium constant.", units: "kJ mol⁻¹" },
        { tex: "T = \\dfrac{\\Delta H}{\\Delta S}", note: "Temperature at which $\\Delta G = 0$ (spontaneity switches).", units: "K" },
      ],
      points: [
        "$\\Delta H -$, $\\Delta S +$: spontaneous at all temperatures.",
        "$\\Delta H +$, $\\Delta S -$: never spontaneous.",
        "$\\Delta H -$, $\\Delta S -$: spontaneous at low temperature.",
        "$\\Delta H +$, $\\Delta S +$: spontaneous at high temperature (e.g. $\\ce{CaCO3}$ above ~1110 K).",
        "$K > 1$ ⇔ $\\Delta_r G^\\ominus < 0$; $K < 1$ ⇔ $\\Delta_r G^\\ominus > 0$.",
        "$-\\Delta G$ equals the maximum useful (non-expansion) work obtainable.",
      ],
      mistakes: [
        "Don't mix kJ ($\\Delta H$) with J ($\\Delta S$).",
        "Don't use °C for $T$.",
      ],
      examTips: [
        "Convert $\\Delta H$ to J (or $\\Delta S$ to kJ) before using $\\Delta G = \\Delta H - T\\Delta S$. This is the most common lost mark.",
        "Temperatures must be in kelvin.",
        "Learn the four-case sign table; it appears as MCQs and assertion–reason every year.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "gibbs-energy.p-gibbs-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "(a) Define Gibbs energy and write the Gibbs equation. (b) State the criterion for spontaneity in terms of ΔG. (c) Explain how the signs of ΔH and ΔS decide spontaneity, covering all four combinations.",
      "modelAnswer": "(a) Gibbs energy is $G = H - TS$, and for a change at constant temperature and pressure $\\Delta G = \\Delta H - T\\Delta S$.\n(b) A process is spontaneous if $\\Delta G < 0$, non-spontaneous if $\\Delta G > 0$, and at equilibrium if $\\Delta G = 0$.\n(c) If ΔH is negative and ΔS positive, ΔG is negative at all temperatures: always spontaneous.\nIf ΔH is positive and ΔS negative, ΔG is always positive: never spontaneous.\nIf both are negative, the reaction is spontaneous at low temperatures; if both are positive, it is spontaneous at high temperatures."
    },
    {
      "id": "gibbs-energy.p-always",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A reaction is spontaneous at all temperatures if",
      "options": [
        {
          "text": "$\\Delta H < 0$ and $\\Delta S < 0$",
          "feedback": "Only at low temperatures."
        },
        {
          "text": "$\\Delta H > 0$ and $\\Delta S < 0$",
          "feedback": "Never spontaneous."
        },
        {
          "text": "$\\Delta H > 0$ and $\\Delta S > 0$",
          "feedback": "Only at high temperatures."
        },
        {
          "text": "$\\Delta H < 0$ and $\\Delta S > 0$",
          "correct": true,
          "feedback": "Then ΔG is always negative."
        }
      ]
    },
    {
      "id": "gibbs-energy.p-ar-exothermic",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** All exothermic reactions are spontaneous.\n**Reason (R):** $\\Delta G = \\Delta H - T\\Delta S$.",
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
          "feedback": "A is false: if ΔS is negative, ΔG can be positive at high T."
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
      "id": "gibbs-energy.p-dg-calc",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "For a reaction at 300 K, $\\Delta H = -40$ kJ mol⁻¹ and $\\Delta S = -100$ J K⁻¹ mol⁻¹. Find ΔG and say whether it is spontaneous. Above what temperature does it stop being spontaneous?",
      "modelAnswer": "$\\Delta G = \\Delta H - T\\Delta S = -40 - 300 \\times (-0.100) = -10$ kJ mol⁻¹, so it is spontaneous at 300 K.\nΔG becomes zero at $T = \\Delta H/\\Delta S = 40/0.100 = 400$ K; above 400 K it is not spontaneous."
    },
    {
      "id": "gibbs-energy.p-case-limestone",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "For $\\ce{CaCO3(s) -> CaO(s) + CO2(g)}$, $\\Delta H = +178$ kJ mol⁻¹ and $\\Delta S = +160$ J K⁻¹ mol⁻¹.",
      "parts": [
        {
          "kind": "mcq",
          "id": "gibbs-energy.p-case-limestone-1",
          "question": "ΔS is positive mainly because",
          "options": [
            {
              "text": "the reaction is endothermic",
              "feedback": "That's ΔH."
            },
            {
              "text": "a gas is produced from a solid",
              "correct": true,
              "feedback": "Gases have high entropy."
            },
            {
              "text": "CaO is a solid",
              "feedback": "It's the gas that matters."
            },
            {
              "text": "the temperature rises",
              "feedback": "It's the gas formed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gibbs-energy.p-case-limestone-2",
          "question": "At 298 K, ΔG is about",
          "options": [
            {
              "text": "−130 kJ mol⁻¹, spontaneous",
              "feedback": "ΔH is large and positive."
            },
            {
              "text": "+130 kJ mol⁻¹, so not spontaneous",
              "correct": true,
              "feedback": "178 − 298 × 0.160."
            },
            {
              "text": "+178 kJ mol⁻¹",
              "feedback": "Subtract TΔS."
            },
            {
              "text": "0",
              "feedback": "Not at 298 K."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gibbs-energy.p-case-limestone-3",
          "question": "The reaction becomes spontaneous above about",
          "options": [
            {
              "text": "1600 K",
              "feedback": "178/0.160 ≈ 1112."
            },
            {
              "text": "298 K",
              "feedback": "It's not spontaneous there."
            },
            {
              "text": "178 K",
              "feedback": "Divide by ΔS in kJ: 178/0.160."
            },
            {
              "text": "1112 K",
              "correct": true,
              "feedback": "T = ΔH/ΔS = 178 000/160."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gibbs-energy.p-case-limestone-4",
          "question": "This is why limestone is decomposed in a",
          "options": [
            {
              "text": "vacuum at room temperature",
              "feedback": "It needs high temperature."
            },
            {
              "text": "cold room",
              "feedback": "Low T makes ΔG positive."
            },
            {
              "text": "very hot kiln",
              "correct": true,
              "feedback": "High temperature makes TΔS win."
            },
            {
              "text": "water bath",
              "feedback": "It needs about 1100 K."
            }
          ]
        }
      ]
    },
    {
      "id": "gibbs-energy.p-dg-k",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Write the relation between $\\Delta_rG^\\circ$ and the equilibrium constant K. (b) Find K at 298 K for a reaction with $\\Delta_rG^\\circ = -11.4$ kJ mol⁻¹. (c) What is $\\Delta_rG^\\circ$ when K = 1? (d) What does a large K tell you? ($R = 8.314$ J K⁻¹ mol⁻¹)",
      "modelAnswer": "(a) The relation is $\\Delta_rG^\\circ = -RT\\ln K = -2.303RT\\log K$.\n(b) Rearranging the relation, $\\log K = \\dfrac{11\\,400}{2.303 \\times 8.314 \\times 298}$, which works out to about 2.0.\nTaking the antilog, the equilibrium constant at 298 K is about $10^2$, that is K ≈ 100.\n(c) When $K = 1$, $\\log K = 0$, so $\\Delta_rG^\\circ = 0$.\n(d) A large K means $\\Delta_rG^\\circ$ is strongly negative, so the reaction goes nearly to completion, with products favoured."
    },
    {
      "id": "gibbs-energy.p-high-t",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A reaction with ΔH > 0 and ΔS > 0 is spontaneous",
      "options": [
        {
          "text": "at all temperatures",
          "feedback": "Only when T is high enough."
        },
        {
          "text": "never",
          "feedback": "It is at high temperature."
        },
        {
          "text": "at low temperatures",
          "feedback": "Then ΔH wins and ΔG > 0."
        },
        {
          "text": "at high temperatures",
          "correct": true,
          "feedback": "When TΔS exceeds ΔH."
        }
      ]
    },
    {
      "id": "gibbs-energy.p-switch-t",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A reaction has ΔH = +30 kJ mol⁻¹ and ΔS = +100 J K⁻¹ mol⁻¹. Above what temperature is it spontaneous?",
      "modelAnswer": "The reaction becomes spontaneous when $\\Delta G = \\Delta H - T\\Delta S < 0$, i.e. when $T > \\Delta H/\\Delta S$.\nSo it is spontaneous above $T = 30\\,000/100 = 300$ K."
    },
    {
      "id": "gibbs-energy.p-k-small",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "For a reaction at 298 K, $\\Delta_rG^\\circ = +5.7$ kJ mol⁻¹. Find K and comment on how far the reaction goes. ($R = 8.314$ J K⁻¹ mol⁻¹)",
      "modelAnswer": "Using $\\Delta_rG^\\circ = -2.303RT\\log K$, we get $\\log K = -\\dfrac{5700}{2.303 \\times 8.314 \\times 298}$, which is about −1.0.\nTaking the antilog, the equilibrium constant at 298 K is about $10^{-1}$, that is K ≈ 0.1.\nSince K is less than 1, the reactants are favoured at equilibrium and the reaction goes only a little way."
    },
    {
      "id": "gibbs-energy.p-case-dg-k",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The standard Gibbs energy change and the equilibrium constant are linked by $\\Delta_rG^\\circ = -RT\\ln K$. At any moment, $\\Delta_rG = \\Delta_rG^\\circ + RT\\ln Q$.",
      "parts": [
        {
          "kind": "mcq",
          "id": "gibbs-energy.p-case-dg-k-1",
          "question": "If K > 1, then $\\Delta_rG^\\circ$ is",
          "options": [
            {
              "text": "zero",
              "feedback": "That's K = 1."
            },
            {
              "text": "negative",
              "correct": true,
              "feedback": "ln K > 0."
            },
            {
              "text": "infinite",
              "feedback": "It's negative."
            },
            {
              "text": "positive",
              "feedback": "ln K is positive."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gibbs-energy.p-case-dg-k-2",
          "question": "At equilibrium, $\\Delta_rG$ is",
          "options": [
            {
              "text": "equal to $\\Delta_rG^\\circ$",
              "feedback": "Only if Q = 1."
            },
            {
              "text": "positive",
              "feedback": "It's zero."
            },
            {
              "text": "zero",
              "correct": true,
              "feedback": "No driving force either way."
            },
            {
              "text": "negative",
              "feedback": "It's zero."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gibbs-energy.p-case-dg-k-3",
          "question": "For an endothermic reaction, raising the temperature makes K",
          "options": [
            {
              "text": "larger",
              "correct": true,
              "feedback": "Heat acts like a reactant (Le Chatelier)."
            },
            {
              "text": "unchanged",
              "feedback": "K depends on T."
            },
            {
              "text": "smaller",
              "feedback": "That's exothermic."
            },
            {
              "text": "zero",
              "feedback": "It increases."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "gibbs-energy.p-case-dg-k-4",
          "question": "If $Q < K$, the reaction",
          "options": [
            {
              "text": "is at equilibrium",
              "feedback": "That's Q = K."
            },
            {
              "text": "stops",
              "feedback": "It moves forward."
            },
            {
              "text": "moves backward",
              "feedback": "That's when Q > K."
            },
            {
              "text": "moves forward to make more products",
              "correct": true,
              "feedback": "ΔG < 0 then."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
