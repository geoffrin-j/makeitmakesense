import type { Topic } from "../../schema";
import { ar } from "../shared";

export const molecularity: Topic = {
  id: "molecularity",
  title: "Molecularity",
  summary: "Most reactions happen in steps. Molecularity counts the particles colliding in one step; the slowest step sets the pace for the whole reaction.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["$\\ce{2KClO3 + 6FeSO4 + 6H2SO4 -> ...}$ involves 14 molecules on the left. For it to happen in one step, all 14 would have to collide at the same instant."],
      question: {
        kind: "mcq",
        id: "molecularity.fourteen",
        question: "How likely is that?",
        options: [
          {
            text: "Practically impossible: it must happen through a series of simpler steps",
            correct: true,
            feedback: "Yes. Even three particles colliding at once is rare. Big reactions run as sequences of small steps.",
          },
          { text: "Quite likely in concentrated solution", feedback: "Even three-body collisions are rare; fourteen at once essentially never happens." },
          { text: "Certain, because the equation says so", feedback: "The balanced equation gives overall amounts, not how molecules actually meet." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A reaction that happens in a single step is an **elementary reaction**. Most reactions are **complex**: a sequence of elementary steps, called the **mechanism**.",
        "For an elementary step, it makes sense to count how many particles take part in the collision. That count is the **molecularity**.",
      ],
    },
    {
      type: "name-it",
      term: "Molecularity",
      statement:
        "The **molecularity** of an elementary reaction is the number of reacting species (atoms, ions or molecules) that must collide simultaneously to bring about the reaction. **Unimolecular**: $\\ce{NH4NO2 -> N2 + 2H2O}$. **Bimolecular**: $\\ce{2HI -> H2 + I2}$. **Termolecular**: $\\ce{2NO + O2 -> 2NO2}$. Molecularity above three is very rare.",
    },
    {
      type: "chat",
      messages: [
        "In a complex reaction, the overall rate is set by the **slowest step**, the **rate-determining step**, just as a queue moves at the pace of the slowest counter.",
        "Example: $\\ce{2H2O2 -> 2H2O + O2}$ in alkaline medium with I⁻ catalyst has Rate $= k[\\ce{H2O2}][\\ce{I-}]$, first order in each. The mechanism: (1) $\\ce{H2O2 + I- -> H2O + IO-}$ (slow); (2) $\\ce{H2O2 + IO- -> H2O + I- + O2}$ (fast). The slow step involves one H₂O₂ and one I⁻, matching the rate law.",
      ],
    },
    {
      type: "predict",
      messages: ["In the H₂O₂ mechanism above, IO⁻ forms in step 1 and is used up in step 2."],
      question: {
        kind: "mcq",
        id: "molecularity.intermediate",
        question: "IO⁻ is called",
        options: [
          { text: "an intermediate", correct: true, feedback: "Yes. It's made in one step and consumed in a later one, so it doesn't appear in the overall equation." },
          { text: "a catalyst", feedback: "I⁻ is the catalyst: used in step 1, regenerated in step 2. IO⁻ is made then used." },
          { text: "a product", feedback: "It doesn't survive to the end." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Order versus molecularity",
      statement:
        "**Order** is found experimentally, applies to elementary and complex reactions, and can be zero or a fraction. **Molecularity** is a theoretical idea, applies only to **elementary** reactions (or individual steps), and is always a whole number (1, 2 or 3), never zero. For a complex reaction, the order is given by the slowest step, and molecularity has no meaning for the overall reaction.",
    },
    {
      type: "trap",
      messages: ["A student says: \"$\\ce{2NO + O2 -> 2NO2}$ involves three molecules, so it must be third order.\""],
      question: {
        kind: "mcq",
        id: "molecularity.order-equals",
        question: "Is that reasoning safe?",
        options: [
          {
            text: "Only if the reaction is known to be elementary; in general, order must be found by experiment",
            correct: true,
            feedback: "Yes. For an elementary step, order equals molecularity. Here experiment confirms rate = k[NO]²[O₂], but you couldn't assume it.",
          },
          { text: "Yes: order always equals molecularity", feedback: "Not for complex reactions, where order follows the slow step." },
          { text: "No: it must be first order", feedback: "Experiment shows it's third order, consistent with a termolecular elementary step." },
        ],
      },
    },
    {
      type: "explain-it",
      id: "molecularity.explain",
      prompt: "Distinguish between order and molecularity of a reaction, giving three differences.",
      modelAnswer:
        "Order is the sum of the powers of the concentration terms in the experimental rate law, while molecularity is the number of reacting species colliding simultaneously in an elementary step. Order is found experimentally and can be zero or a fraction, whereas molecularity is a theoretical concept and is always a whole number (1, 2 or 3), never zero. Order applies to both elementary and complex reactions, whereas molecularity applies only to elementary reactions; for a complex reaction the order is decided by the slowest, rate-determining step.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "molecularity.exam-rds",
          question: "What is the rate-determining step of a reaction?",
          modelAnswer: "The slowest step in the mechanism of a complex reaction, which controls the overall rate.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "molecularity.exam-ar",
          question:
            "**Assertion (A):** Molecularity of a reaction can be zero.\n**Reason (R):** Molecularity is the number of reacting species colliding simultaneously in an elementary step.",
          options: ar(3, [
            "A is false: at least one species must react.",
            "A is false.",
            "A is false, R is true.",
            "Correct. A is false; R's definition shows it can't be zero.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "molecularity.exam-mech",
          question: "A reaction 2A + B → C has the mechanism: A + B → X (slow); X + A → C (fast). Write the rate law and identify the intermediate.",
          modelAnswer: "The slow step sets the rate, so rate = k[A][B] (second order overall).\nX is the intermediate: formed in step 1 and used up in step 2.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "molecularity.exam-complex",
          question: "Why does molecularity have no meaning for the overall equation of a complex reaction?",
          options: [
            { text: "The overall reaction doesn't occur in a single collision", correct: true, feedback: "Yes. Molecularity describes one collision, i.e. one elementary step." },
            { text: "Complex reactions have no reactants", feedback: "They do; they just react in steps." },
            { text: "Complex reactions are always zero order", feedback: "Their order can be anything; it follows the slow step." },
            { text: "Molecularity only applies to gases", feedback: "It applies to elementary steps in any phase." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Elementary reaction", meaning: "A reaction that occurs in a single step." },
        { term: "Molecularity", meaning: "The number of reacting species colliding simultaneously in an elementary reaction." },
        { term: "Rate-determining step", meaning: "The slowest step of a complex reaction, which controls the overall rate." },
        { term: "Intermediate", meaning: "A species formed in one step and consumed in a later step." },
      ],
      points: [
        "Unimolecular: NH₄NO₂ → N₂ + 2H₂O. Bimolecular: 2HI → H₂ + I₂. Termolecular: 2NO + O₂ → 2NO₂.",
        "Order: experimental, can be 0 or a fraction, for any reaction. Molecularity: theoretical, 1–3, elementary steps only.",
        "2H₂O₂ → 2H₂O + O₂ (I⁻, alkaline): rate = k[H₂O₂][I⁻]; slow step H₂O₂ + I⁻ → H₂O + IO⁻.",
      ],
      mistakes: ["Molecularity is never zero or fractional.", "Don't take molecularity from the overall equation of a complex reaction."],
      examTips: ["For a mechanism: rate law from the slow step; intermediates are made then used."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "molecularity.p-hi",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The molecularity of the elementary reaction $\\ce{2HI -> H2 + I2}$ is",
      "options": [
        {
          "text": "3",
          "feedback": "Count the reactant molecules: two."
        },
        {
          "text": "2",
          "correct": true,
          "feedback": "Two HI molecules collide."
        },
        {
          "text": "1",
          "feedback": "Two molecules take part."
        },
        {
          "text": "0",
          "feedback": "Molecularity is never zero."
        }
      ]
    },
    {
      "id": "molecularity.p-ar-whole",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Molecularity of a reaction is always a whole number.\n**Reason (R):** Molecularity can be found only by experiment.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: molecularity is a theoretical quantity."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false (that's order)."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "molecularity.p-order-vs-mol",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Give three differences between order and molecularity of a reaction.",
      "modelAnswer": "Order is found experimentally from the rate law, while molecularity is a theoretical count of species colliding in an elementary step.\nOrder can be zero or a fraction, while molecularity is always a whole number (1, 2 or 3).\nOrder applies to both elementary and complex reactions, while molecularity applies only to elementary reactions."
    },
    {
      "id": "molecularity.p-mechanism",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "The decomposition of H₂O₂ catalysed by I⁻ in alkaline medium has rate = k[H₂O₂][I⁻]. Its mechanism is (1) H₂O₂ + I⁻ → H₂O + IO⁻ (slow); (2) H₂O₂ + IO⁻ → H₂O + I⁻ + O₂ (fast). Explain (a) why the rate law fits the mechanism, (b) the role of IO⁻ and I⁻, (c) the molecularity of each step, and (d) why molecularity has no meaning for the overall reaction.",
      "modelAnswer": "(a) The slow first step is the rate-determining step, and it involves one H₂O₂ and one I⁻, so rate = k[H₂O₂][I⁻].\n(b) IO⁻ is an intermediate, formed in step 1 and used up in step 2.\nI⁻ is the catalyst, used in step 1 and regenerated in step 2.\n(c) Each step involves two species colliding, so both steps are bimolecular.\n(d) The overall reaction occurs in two steps, not one collision, so molecularity applies only to the individual elementary steps."
    },
    {
      "id": "molecularity.p-mech-order",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "A reaction A₂ + 2B → 2AB occurs by the mechanism A₂ → 2A (slow), A + B → AB (fast, twice). Write the rate law, the order and the molecularity of each step.",
      "modelAnswer": "The slow step is rate-determining and involves only A₂, so rate = k[A₂].\nThe reaction is first order overall, and zero order in B.\nThe first step is unimolecular and the second step is bimolecular."
    },
    {
      "id": "molecularity.p-ar-sum",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The molecularity of a complex reaction equals the sum of the molecularities of its steps.\n**Reason (R):** Molecularity is defined only for elementary reactions.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: molecularity isn't defined for complex reactions."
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
          "feedback": "Correct. A is false, because of R."
        }
      ],
      "form": "assertion-reason"
    },
  ],
  // practice-bank:end
};
