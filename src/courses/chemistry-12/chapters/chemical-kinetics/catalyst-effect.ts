import type { Topic } from "../../schema";
import { ar } from "../shared";

export const catalystEffect: Topic = {
  id: "catalyst-effect",
  title: "Effect of a catalyst",
  summary: "A catalyst is a shortcut through the mountains: same start, same finish, but a lower pass to climb. It speeds up both directions and doesn't change where equilibrium lies.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Hydrogen peroxide decomposes very slowly on its own. Add a pinch of manganese dioxide and it fizzes vigorously, releasing oxygen. At the end, the MnO₂ is still there, unchanged."],
      question: {
        kind: "mcq",
        id: "catalyst-effect.mno2",
        question: "How does MnO₂ speed up the reaction?",
        options: [
          {
            text: "It provides an alternative pathway with a lower activation energy",
            correct: true,
            feedback: "Yes. It takes part in the steps but is regenerated at the end.",
          },
          { text: "It supplies energy to the reaction", feedback: "A catalyst supplies no energy; it lowers the barrier." },
          { text: "It reacts with H₂O₂ and is used up", feedback: "The MnO₂ is recovered unchanged." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Catalyst",
      statement:
        "A **catalyst** is a substance that increases the rate of a reaction without itself undergoing any permanent chemical change. It works by providing an **alternative pathway** (often through an intermediate complex with the reactants) with a **lower activation energy**. A substance that slows a reaction is better called an **inhibitor**, not a negative catalyst.",
    },
    {
      type: "chat",
      messages: [
        "By the **intermediate complex theory**, the catalyst briefly combines with reactants to form a temporary complex that has a lower energy barrier, then breaks up into products and releases the catalyst.",
        "A small amount of catalyst can work for a huge amount of reactant. In $\\ce{2SO2 + O2 -> 2SO3}$, the contact process uses V₂O₅; ammonia synthesis uses iron.",
      ],
    },
    {
      type: "visual",
      visual: "maxwell-boltzmann",
      caption: "Switch the catalyst on. Ea moves to a lower energy, so many more molecules can react at the same temperature.",
    },
    {
      type: "predict",
      messages: ["A catalyst lowers the activation energy for the forward reaction of an equilibrium."],
      question: {
        kind: "mcq",
        id: "catalyst-effect.equilibrium",
        question: "What happens to the equilibrium?",
        options: [
          {
            text: "It's reached sooner, but its position and K are unchanged",
            correct: true,
            feedback: "Yes. The catalyst lowers the barrier equally for the forward and reverse reactions, so both speed up by the same factor.",
          },
          { text: "It shifts towards products", feedback: "Forward and reverse are sped up equally, so the position doesn't change." },
          { text: "K increases", feedback: "K depends on ΔG°, which the catalyst doesn't change." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A catalyst does **not** change ΔG of a reaction: the start and end points stay the same. So it can only catalyse reactions that are already spontaneous; it can't make a non-spontaneous reaction happen.",
        "It also doesn't change the equilibrium constant. It only helps the system reach equilibrium faster.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"With a good enough catalyst, we could make any reaction go, even one with a positive ΔG.\""],
      question: {
        kind: "mcq",
        id: "catalyst-effect.dg",
        question: "Is that right?",
        options: [
          {
            text: "No: a catalyst doesn't change ΔG, so it can only speed up reactions that are already spontaneous",
            correct: true,
            feedback: "Yes. It lowers the hill between the valleys, but it can't make the far valley lower than the near one.",
          },
          { text: "Yes, catalysts can make any reaction feasible", feedback: "Feasibility is decided by ΔG, which the catalyst leaves alone." },
          { text: "Yes, if the catalyst is used up", feedback: "Then it wouldn't be a catalyst, and ΔG still decides feasibility." },
        ],
      },
    },
    {
      type: "worked",
      problem: "At 300 K, a catalyst lowers the activation energy of a reaction from 100 kJ mol⁻¹ to 80 kJ mol⁻¹. Assuming A is unchanged, by what factor does the rate constant increase? (R = 8.314 J K⁻¹ mol⁻¹)",
      steps: [
        "$\\dfrac{k_{\\text{cat}}}{k} = \\dfrac{A e^{-80\\,000/RT}}{A e^{-100\\,000/RT}} = e^{20\\,000/RT}$.",
        "$\\dfrac{20\\,000}{8.314 \\times 300}$ $= 8.02$.",
        "$e^{8.02}$ $\\approx 3.0 \\times 10^3$.",
      ],
      answer: "About 3000 times faster, from a drop of only 20 kJ mol⁻¹.",
    },
    {
      type: "explain-it",
      id: "catalyst-effect.explain",
      prompt: "How does a catalyst increase the rate of a reaction? Explain why it does not change the equilibrium constant or the Gibbs energy change of the reaction.",
      modelAnswer:
        "A catalyst provides an alternative pathway for the reaction, often by forming a temporary intermediate complex with the reactants, which has a lower activation energy. At the same temperature, many more molecules then have energy at least equal to the activation energy, so the rate increases; the catalyst is regenerated at the end. Because the energies of the reactants and products are unchanged, ΔG of the reaction is unchanged, so a catalyst can only speed up a spontaneous reaction. It lowers the activation energy of the forward and reverse reactions by the same amount, so both rates increase equally and the equilibrium constant is unchanged; equilibrium is simply reached sooner.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "catalyst-effect.exam-ea",
          question: "How does a catalyst affect the activation energy of a reaction?",
          modelAnswer: "It lowers the activation energy by providing an alternative pathway.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "catalyst-effect.exam-ar",
          question:
            "**Assertion (A):** A catalyst does not alter the equilibrium constant of a reaction.\n**Reason (R):** A catalyst increases the rates of the forward and reverse reactions equally.",
          options: ar(0, [
            "Correct. Equal speed-ups leave the ratio, K, unchanged.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "catalyst-effect.exam-two",
          question: "State two characteristics of a catalyst.",
          modelAnswer: "A catalyst is not used up: it is regenerated at the end, so a small amount catalyses a large amount of reactant.\nIt does not change ΔG or the equilibrium constant; it only helps equilibrium be reached faster.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "catalyst-effect.exam-what",
          question: "Which quantity is changed by adding a catalyst?",
          options: [
            { text: "The activation energy", correct: true, feedback: "Yes. That's how it works." },
            { text: "ΔH of the reaction", feedback: "Reactants and products have the same energies." },
            { text: "The equilibrium constant", feedback: "K is unchanged." },
            { text: "ΔG of the reaction", feedback: "ΔG depends only on start and end states." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Catalyst", meaning: "A substance that increases the rate of a reaction without itself undergoing any permanent chemical change." },
        { term: "Inhibitor", meaning: "A substance that decreases the rate of a reaction." },
      ],
      formulas: [{ tex: "\\dfrac{k_{\\text{cat}}}{k} = e^{(E_a - E_{a,\\text{cat}})/RT}", note: "Same A assumed." }],
      points: [
        "Provides an alternative path of lower Ea (intermediate complex theory).",
        "Doesn't change ΔH, ΔG or K; equilibrium reached sooner.",
        "Only catalyses spontaneous reactions; a small amount is enough.",
        "Examples: MnO₂ for H₂O₂ decomposition; V₂O₅ in the contact process; Fe in ammonia synthesis.",
      ],
      mistakes: ["Don't call an inhibitor a negative catalyst.", "A catalyst doesn't shift equilibrium."],
      examTips: ["Draw or describe the energy profile: same start and end, lower hump."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "catalyst-effect.p-lowers-ea",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A catalyst increases the rate of a reaction by",
      "options": [
        {
          "text": "shifting the equilibrium",
          "feedback": "The equilibrium position doesn't change."
        },
        {
          "text": "lowering the activation energy",
          "correct": true,
          "feedback": "It provides an alternative path."
        },
        {
          "text": "increasing the temperature",
          "feedback": "It doesn't supply heat."
        },
        {
          "text": "increasing ΔH",
          "feedback": "ΔH is unchanged."
        }
      ]
    },
    {
      "id": "catalyst-effect.p-ar-k",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A catalyst changes the equilibrium constant of a reaction.\n**Reason (R):** A catalyst lowers the activation energy of a reaction.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: K is unchanged."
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
          "feedback": "Correct. A is false; R is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "catalyst-effect.p-case-h2o2",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Hydrogen peroxide decomposes slowly: $\\ce{2H2O2 -> 2H2O + O2}$. A student adds a little MnO₂ powder and the solution fizzes. After filtering, the MnO₂ is dried and weighed: its mass hasn't changed.",
      "parts": [
        {
          "kind": "mcq",
          "id": "catalyst-effect.p-case-h2o2-1",
          "question": "MnO₂ here is a",
          "options": [
            {
              "text": "product",
              "feedback": "It was added at the start."
            },
            {
              "text": "reactant",
              "feedback": "Its mass is unchanged."
            },
            {
              "text": "inhibitor",
              "feedback": "It speeds the reaction up."
            },
            {
              "text": "catalyst",
              "correct": true,
              "feedback": "It speeds the reaction and is unchanged."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "catalyst-effect.p-case-h2o2-2",
          "question": "MnO₂ speeds up the reaction because it",
          "options": [
            {
              "text": "raises the temperature",
              "feedback": "It doesn't supply heat."
            },
            {
              "text": "increases ΔH",
              "feedback": "ΔH is unchanged."
            },
            {
              "text": "provides a path with lower activation energy",
              "correct": true,
              "feedback": "That's how all catalysts work."
            },
            {
              "text": "increases [H₂O₂]",
              "feedback": "It doesn't add peroxide."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "catalyst-effect.p-case-h2o2-3",
          "question": "With MnO₂, the total volume of O₂ eventually collected is",
          "options": [
            {
              "text": "zero",
              "feedback": "It still gives oxygen."
            },
            {
              "text": "larger",
              "feedback": "The same amount of H₂O₂ gives the same O₂."
            },
            {
              "text": "the same as without it",
              "correct": true,
              "feedback": "A catalyst doesn't change the amount of product."
            },
            {
              "text": "smaller",
              "feedback": "The catalyst doesn't consume product."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "catalyst-effect.p-case-h2o2-4",
          "question": "A substance that slows a reaction is called",
          "options": [
            {
              "text": "a promoter",
              "feedback": "Promoters help catalysts work."
            },
            {
              "text": "an inhibitor",
              "correct": true,
              "feedback": "Not a negative catalyst."
            },
            {
              "text": "an intermediate",
              "feedback": "Intermediates form during a mechanism."
            },
            {
              "text": "a catalyst",
              "feedback": "Catalysts speed reactions up."
            }
          ]
        }
      ]
    },
    {
      "id": "catalyst-effect.p-unchanged",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Name three quantities that a catalyst does not change, and one that it does.",
      "modelAnswer": "A catalyst does not change the enthalpy change (ΔH), the Gibbs energy change (ΔG) or the equilibrium constant of a reaction.\nIt does change the activation energy, by providing an alternative pathway, and hence the rate."
    },
    {
      "id": "catalyst-effect.p-catalyst-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "What is a catalyst? Explain how it increases the rate with reference to activation energy and the intermediate complex theory. Explain why it does not change ΔG or the equilibrium constant, and give two industrial examples.",
      "modelAnswer": "A catalyst is a substance that increases the rate of a reaction without itself undergoing any permanent chemical change.\nBy the intermediate complex theory it combines temporarily with the reactants to form an intermediate that breaks up into products, regenerating the catalyst.\nThis alternative pathway has a lower activation energy, so more molecules have enough energy to react at the same temperature.\nThe energies of the reactants and products are unchanged, so ΔG is unchanged, and the forward and reverse rates rise equally, so K is unchanged.\nExamples: iron in the Haber process for ammonia, and V₂O₅ in the contact process for sulphuric acid."
    },
    {
      "id": "catalyst-effect.p-factor-55",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A catalyst lowers Ea by 10 kJ mol⁻¹ at 300 K (A unchanged). The rate constant increases by a factor of about",
      "options": [
        {
          "text": "2",
          "feedback": "Much more than that."
        },
        {
          "text": "10",
          "feedback": "The effect is exponential in ΔEa."
        },
        {
          "text": "4.0",
          "feedback": "4.0 is the exponent; e^4 ≈ 55."
        },
        {
          "text": "55",
          "correct": true,
          "feedback": "e^(10 000/(8.314 × 300)) = e^4.01."
        }
      ]
    },
    {
      "id": "catalyst-effect.p-big-factor",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "At 400 K, a catalyst lowers the activation energy of a reaction from 120 to 90 kJ mol⁻¹. Estimate how many times faster the catalysed reaction is (A unchanged), and say whether the equilibrium constant changes.",
      "modelAnswer": "k(cat)/k = e^((Ea − Ea,cat)/RT) = e^(30 000/(8.314 × 400)).\n30 000 ÷ 3326 = 9.02, and e^9.02 ≈ 8.3 × 10³, so the reaction is about 8000 times faster.\nThe equilibrium constant is unchanged, because the catalyst lowers the barrier for the forward and reverse reactions equally."
    },
  ],
  // practice-bank:end
};
