import type { Topic } from "../../schema";
import { ar } from "../shared";

export const rateLaw: Topic = {
  id: "rate-law",
  title: "Rate law and rate constant",
  summary: "How does the rate depend on each reactant's concentration? You can't read it off the balanced equation: you have to measure it.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["For $\\ce{2NO(g) + O2(g) -> 2NO2(g)}$, doubling [NO] (keeping [O₂] fixed) makes the initial rate four times faster. Doubling [O₂] (keeping [NO] fixed) only doubles it."],
      question: {
        kind: "mcq",
        id: "rate-law.no",
        question: "How does the rate depend on [NO] and [O₂]?",
        options: [
          {
            text: "Rate ∝ [NO]² [O₂]",
            correct: true,
            feedback: "Yes. ×2 in [NO] gives ×4, so [NO]²; ×2 in [O₂] gives ×2, so [O₂]¹.",
          },
          { text: "Rate ∝ [NO] [O₂]", feedback: "Then doubling [NO] would only double the rate, not quadruple it." },
          { text: "Rate ∝ [NO]² [O₂]²", feedback: "Doubling [O₂] only doubled the rate, so its power is 1." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Rate depends on **concentration** (or pressure, for gases), **temperature**, and a **catalyst**. Here we hold temperature fixed and ask how it depends on concentration.",
        "For a general reaction $a\\ce{A} + b\\ce{B} \\to$ products, experiments give a relation of the form Rate $= k[\\ce{A}]^x[\\ce{B}]^y$. The powers $x$ and $y$ come from **experiment**; they may or may not equal $a$ and $b$.",
      ],
    },
    {
      type: "name-it",
      term: "Rate law and rate constant",
      statement:
        "The **rate law** (rate equation) expresses the rate in terms of the molar concentrations of reactants, each raised to some power that must be found experimentally: Rate $= k[\\ce{A}]^x[\\ce{B}]^y$. The proportionality constant $k$ is the **rate constant**: the rate when all concentrations are 1 mol L⁻¹. It depends on temperature but not on concentration.",
    },
    {
      type: "predict",
      messages: ["$\\ce{CHCl3 + Cl2 -> CCl4 + HCl}$ has the experimental rate law Rate $= k[\\ce{CHCl3}][\\ce{Cl2}]^{1/2}$."],
      question: {
        kind: "mcq",
        id: "rate-law.half",
        question: "What does this show?",
        options: [
          { text: "Powers in a rate law can be fractions and needn't match the balanced equation", correct: true, feedback: "Yes. The equation says 1 and 1; experiment says 1 and ½." },
          { text: "The balanced equation must be wrong", feedback: "The equation is fine. Rate laws simply don't follow from it." },
          { text: "Chlorine isn't really a reactant", feedback: "It is; its concentration just affects the rate as a square root." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The usual way to find a rate law is the **initial rate method**: run the reaction several times, changing one concentration at a time, and measure the rate at the very start (when concentrations are known exactly).",
        "Compare two runs where only [A] changes. If doubling [A] doubles the rate, the power is 1; if it quadruples it, 2; if nothing changes, 0.",
      ],
    },
    {
      type: "worked",
      problem: "For $\\ce{A + B -> products}$ at 298 K: run 1, [A] = 0.10, [B] = 0.10, rate = 2.0 × 10⁻³; run 2, [A] = 0.20, [B] = 0.10, rate = 4.0 × 10⁻³; run 3, [A] = 0.10, [B] = 0.30, rate = 1.8 × 10⁻² (concentrations in mol L⁻¹, rates in mol L⁻¹ s⁻¹). Find the rate law and k.",
      steps: [
        "Runs 1 → 2: [A] doubles, rate doubles, so the power of [A] is 1.",
        "Runs 1 → 3: [B] triples, rate rises 1.8 × 10⁻² / 2.0 × 10⁻³ = 9 times $= 3^2$, so the power of [B] is 2.",
        "Rate $= k[\\ce{A}][\\ce{B}]^2$. From run 1: $k = \\dfrac{2.0 \\times 10^{-3}}{0.10 \\times (0.10)^2}$ $= 2.0$ L² mol⁻² s⁻¹.",
      ],
      answer: "Rate = k[A][B]², with k = 2.0 L² mol⁻² s⁻¹ (third order overall).",
    },
    {
      type: "trap",
      messages: ["A student writes the rate law of $\\ce{2NO + Br2 -> 2NOBr}$ as Rate $= k[\\ce{NO}]^2[\\ce{Br2}]$, straight from the equation, without any data."],
      question: {
        kind: "mcq",
        id: "rate-law.from-equation",
        question: "What's wrong with that approach?",
        options: [
          {
            text: "Rate laws can't be written from the balanced equation; they must be found by experiment",
            correct: true,
            feedback: "Yes. Sometimes the powers happen to match the coefficients, but you can only know that from data.",
          },
          { text: "Nothing: powers always equal coefficients", feedback: "CHCl₃ + Cl₂ (power ½) shows they don't." },
          { text: "The product should be in the rate law", feedback: "Rate laws normally involve reactant concentrations." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "rate-law.explain",
      prompt: "What is a rate law? Explain why it cannot be predicted from the balanced chemical equation, and how it is found.",
      modelAnswer:
        "A rate law is an expression giving the rate of a reaction in terms of the molar concentrations of the reactants, each raised to a power: rate = k[A]ˣ[B]ʸ, where k is the rate constant. The powers depend on the mechanism, the sequence of steps by which the reaction actually happens, not on the overall balanced equation, so they may differ from the stoichiometric coefficients and can even be fractions; for example, CHCl₃ + Cl₂ has rate = k[CHCl₃][Cl₂]^½. The rate law is found experimentally, for example by the initial rate method: varying one concentration at a time and measuring how the initial rate changes.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "rate-law.exam-k",
          question: "What is the rate constant of a reaction?",
          modelAnswer: "The rate of the reaction when the concentration of each reactant is 1 mol L⁻¹; the proportionality constant in the rate law.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "rate-law.exam-ar",
          question:
            "**Assertion (A):** The rate constant of a reaction changes when the concentrations of the reactants change.\n**Reason (R):** The rate constant depends on temperature.",
          options: ar(3, [
            "A is false: k doesn't depend on concentration.",
            "A is false.",
            "A is false, R is true.",
            "Correct. A is false; R is true: k changes with temperature only (for a given reaction).",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "rate-law.exam-factor",
          question: "For a reaction, rate = k[A][B]². By what factor does the rate change if [A] is halved and [B] is doubled?",
          modelAnswer: "The new rate is k(½[A])(2[B])² = ½ × 4 × k[A][B]².\nSo the rate doubles.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "rate-law.exam-find",
          question: "For A → products, tripling [A] increases the initial rate by a factor of 27. The power of [A] in the rate law is",
          options: [
            { text: "3", correct: true, feedback: "Yes. 3³ = 27." },
            { text: "9", feedback: "That would give 3⁹, far more than 27." },
            { text: "27", feedback: "27 is the factor; the power x satisfies 3ˣ = 27." },
            { text: "1", feedback: "Power 1 would give a factor of 3." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Rate law", meaning: "An expression of the rate in terms of molar concentrations of reactants, each raised to a power found experimentally." },
        { term: "Rate constant (k)", meaning: "The rate when every reactant concentration is 1 mol L⁻¹; independent of concentration, depends on temperature." },
      ],
      formulas: [{ tex: "\\text{Rate} = k[\\ce{A}]^x[\\ce{B}]^y", note: "x, y found by experiment." }],
      points: [
        "Rate depends on concentration (pressure), temperature and catalyst.",
        "Initial rate method: change one concentration at a time; ×2 conc → ×2ˣ rate.",
        "Example: CHCl₃ + Cl₂: rate = k[CHCl₃][Cl₂]^½; 2NO + O₂: rate = k[NO]²[O₂].",
      ],
      mistakes: ["Never take the powers from the balanced equation.", "k doesn't change with concentration."],
      examTips: ["Divide one run by another so k cancels, then solve for each power."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "rate-law.p-init-rate",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "For A + B → products, doubling [A] (with [B] constant) makes the rate four times faster, while doubling [B] (with [A] constant) leaves it unchanged. Write the rate law, the overall order and the units of k.",
      "modelAnswer": "Doubling [A] gives four times the rate, so the reaction is second order in A; changing [B] has no effect, so it is zero order in B.\nRate = k[A]², and the overall order is 2.\nFor a second-order reaction, the units of k are L mol⁻¹ s⁻¹."
    },
    {
      "id": "rate-law.p-case-initial",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "For $\\ce{2A + B -> C}$, initial rates were measured: run 1: [A] = 0.10, [B] = 0.10, rate = 3.0 × 10⁻³; run 2: [A] = 0.20, [B] = 0.10, rate = 6.0 × 10⁻³; run 3: [A] = 0.10, [B] = 0.20, rate = 3.0 × 10⁻³ (mol L⁻¹ and mol L⁻¹ s⁻¹).",
      "parts": [
        {
          "kind": "mcq",
          "id": "rate-law.p-case-initial-1",
          "question": "The order with respect to A is",
          "options": [
            {
              "text": "2",
              "feedback": "Rate only doubled."
            },
            {
              "text": "1",
              "correct": true,
              "feedback": "[A] doubles, rate doubles."
            },
            {
              "text": "½",
              "feedback": "Doubling [A] doubled the rate exactly."
            },
            {
              "text": "0",
              "feedback": "Changing [A] changed the rate."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rate-law.p-case-initial-2",
          "question": "The order with respect to B is",
          "options": [
            {
              "text": "1",
              "feedback": "The rate didn't change."
            },
            {
              "text": "−1",
              "feedback": "The rate didn't fall."
            },
            {
              "text": "2",
              "feedback": "The rate didn't change."
            },
            {
              "text": "0",
              "correct": true,
              "feedback": "Doubling [B] had no effect."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rate-law.p-case-initial-3",
          "question": "The rate law is",
          "options": [
            {
              "text": "Rate = k[A]²[B]",
              "feedback": "That follows the coefficients, not the data."
            },
            {
              "text": "Rate = k[A]",
              "correct": true,
              "feedback": "First order in A, zero in B."
            },
            {
              "text": "Rate = k[B]",
              "feedback": "B has no effect."
            },
            {
              "text": "Rate = k[A][B]",
              "feedback": "B has no effect."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rate-law.p-case-initial-4",
          "question": "The rate constant is",
          "options": [
            {
              "text": "3.0 × 10⁻⁴ s⁻¹",
              "feedback": "Divide, don't multiply."
            },
            {
              "text": "0.30 L mol⁻¹ s⁻¹",
              "feedback": "It's first order: units s⁻¹."
            },
            {
              "text": "3.0 × 10⁻² s⁻¹",
              "correct": true,
              "feedback": "3.0 × 10⁻³ ÷ 0.10."
            },
            {
              "text": "3.0 × 10⁻¹ s⁻¹",
              "feedback": "Divide by 0.10: 0.030."
            }
          ]
        }
      ]
    },
    {
      "id": "rate-law.p-factor",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "For rate = k[A]²[B], if [A] is doubled and [B] halved, the rate",
      "options": [
        {
          "text": "stays the same",
          "feedback": "[A] is squared: ×4, then ×½."
        },
        {
          "text": "quadruples",
          "feedback": "Halving [B] halves the rate too."
        },
        {
          "text": "halves",
          "feedback": "The [A]² term wins: ×4 × ½."
        },
        {
          "text": "doubles",
          "correct": true,
          "feedback": "4 × ½ = 2."
        }
      ]
    },
    {
      "id": "rate-law.p-ar-equation",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** The rate law of a reaction can be written from its balanced chemical equation.\n**Reason (R):** The order with respect to a reactant may differ from its stoichiometric coefficient.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: rate laws are found experimentally."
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
          "feedback": "Correct. A is false, and R shows why."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "rate-law.p-rate-law-table",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "For A + B → products: run 1, [A] = 0.10, [B] = 0.10, rate 1.2 × 10⁻³; run 2, [A] = 0.30, [B] = 0.10, rate 3.6 × 10⁻³; run 3, [A] = 0.30, [B] = 0.20, rate 1.44 × 10⁻² (mol L⁻¹, mol L⁻¹ s⁻¹). Find the rate law and k.",
      "modelAnswer": "Runs 1 and 2: [A] triples and the rate triples, so the order in A is 1.\nRuns 2 and 3: [B] doubles and the rate rises 4 times, so the order in B is 2; rate = k[A][B]².\nFrom run 1, k = 1.2 × 10⁻³ ÷ (0.10 × 0.10²) = 1.2 L² mol⁻² s⁻¹."
    },
    {
      "id": "rate-law.p-rate-law-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "What is a rate law, and why can't it be written from the balanced equation? Describe the initial rate method. For a reaction with rate = k[A]²[B], give the order with respect to each reactant, the overall order, the units of k, and the effect on the rate of doubling both concentrations.",
      "modelAnswer": "A rate law expresses the rate in terms of reactant concentrations raised to powers: rate = k[A]ˣ[B]ʸ.\nThe powers depend on the mechanism, not the overall equation, so they must be found experimentally and may differ from the coefficients.\nIn the initial rate method, the initial rate is measured in several runs in which one concentration is changed at a time, and the change in rate gives each order.\nFor rate = k[A]²[B], the order is 2 in A, 1 in B and 3 overall, and k has units L² mol⁻² s⁻¹.\nDoubling both concentrations multiplies the rate by 2² × 2 = 8."
    },
    {
      "id": "rate-law.p-negative-order",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "The decomposition of ozone, 2O₃ → 3O₂, has rate = k[O₃]²[O₂]⁻¹. Give the order with respect to each species and the overall order, and say what the negative order means.",
      "modelAnswer": "The order is 2 with respect to O₃ and −1 with respect to O₂, so 1 overall.\nThe negative order means that oxygen slows the reaction: increasing [O₂] decreases the rate."
    },
    {
      "id": "rate-law.p-volume-halved",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A gas-phase reaction has rate = k[A][B]. What happens to the rate if (a) the volume of the vessel is halved, and (b) B is used in large excess? Explain.",
      "modelAnswer": "(a) Halving the volume doubles both [A] and [B], so the rate becomes k(2[A])(2[B]) = 4 times the original.\n(b) With B in large excess, [B] stays almost constant, so rate = k′[A] with k′ = k[B].\nThe reaction then behaves as pseudo first order in A."
    },
    {
      "id": "rate-law.p-case-mech",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "For $\\ce{2NO2 + F2 -> 2NO2F}$, experiments give rate = k[NO₂][F₂]. Two mechanisms are proposed. Mechanism I: a single step, 2NO₂ + F₂ → 2NO₂F. Mechanism II: NO₂ + F₂ → NO₂F + F (slow); NO₂ + F → NO₂F (fast).",
      "parts": [
        {
          "kind": "mcq",
          "id": "rate-law.p-case-mech-1",
          "question": "Mechanism I would predict a rate law of",
          "options": [
            {
              "text": "rate = k[NO₂][F₂]",
              "feedback": "A single termolecular step would involve two NO₂."
            },
            {
              "text": "rate = k[F₂]",
              "feedback": "Both species collide."
            },
            {
              "text": "rate = k",
              "feedback": "That's zero order."
            },
            {
              "text": "rate = k[NO₂]²[F₂]",
              "correct": true,
              "feedback": "For an elementary step, order follows molecularity."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rate-law.p-case-mech-2",
          "question": "Which mechanism fits the experimental rate law?",
          "options": [
            {
              "text": "Neither",
              "feedback": "II fits."
            },
            {
              "text": "Mechanism II",
              "correct": true,
              "feedback": "Its slow step has one NO₂ and one F₂."
            },
            {
              "text": "Mechanism I",
              "feedback": "It predicts second order in NO₂."
            },
            {
              "text": "Both",
              "feedback": "Only II fits."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rate-law.p-case-mech-3",
          "question": "In mechanism II, F is",
          "options": [
            {
              "text": "an inhibitor",
              "feedback": "It's an intermediate."
            },
            {
              "text": "an intermediate",
              "correct": true,
              "feedback": "Formed in step 1, used in step 2."
            },
            {
              "text": "a catalyst",
              "feedback": "A catalyst is regenerated; F is consumed."
            },
            {
              "text": "a product",
              "feedback": "It doesn't survive."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "rate-law.p-case-mech-4",
          "question": "The molecularity of the slow step in II is",
          "options": [
            {
              "text": "3",
              "feedback": "Only two species in this step."
            },
            {
              "text": "2",
              "correct": true,
              "feedback": "NO₂ and F₂ collide."
            },
            {
              "text": "4",
              "feedback": "Count: NO₂ + F₂."
            },
            {
              "text": "1",
              "feedback": "Two species collide."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
