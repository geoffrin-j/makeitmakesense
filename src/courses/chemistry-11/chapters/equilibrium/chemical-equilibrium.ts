import type { Topic } from "../../schema";
import { ar } from "../shared";

export const chemicalEquilibrium: Topic = {
  id: "chemical-equilibrium",
  title: "Chemical equilibrium is dynamic",
  summary: "At equilibrium nothing seems to change, yet molecules are reacting all the time. A heavy-hydrogen experiment proved it.",
  minutes: 10,
  screens: [
    {
      type: "hook",
      messages: [
        "Ammonia is made by the Haber process: $\\ce{N2 + 3H2 <=> 2NH3}$. Chemists ran it once with ordinary hydrogen and once with deuterium ($\\ce{D2}$, heavy hydrogen), each to equilibrium.",
        "Then they mixed the two equilibrium mixtures. Soon, deuterium appeared in ammonia molecules like $\\ce{NH2D}$.",
      ],
      question: {
        kind: "mcq",
        id: "chemical-equilibrium.deuterium",
        question: "What does this prove?",
        options: [
          {
            text: "Reactions keep happening at equilibrium, in both directions",
            correct: true,
            feedback: "Yes. Ammonia was still breaking down and re-forming, scrambling the H and D atoms.",
          },
          { text: "Deuterium is more reactive than hydrogen", feedback: "Reactivity isn't the point. Atoms only get scrambled if reactions keep happening." },
          { text: "The mixtures weren't really at equilibrium", feedback: "They were. The amounts stayed constant, yet atoms still swapped: equilibrium is dynamic." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In a **reversible reaction**, $\\ce{A + B <=> C + D}$, products can react to give back reactants.",
        "At the start, the forward rate is high and the backward rate is zero. As products build up, the forward reaction slows and the backward reaction speeds up, until the two rates are equal.",
      ],
    },
    {
      type: "name-it",
      term: "Chemical equilibrium",
      statement:
        "The state of a reversible reaction in which the rates of the forward and backward reactions are equal, so the concentrations of reactants and products remain constant. Equilibrium can be reached from either direction: starting from $\\ce{H2 + I2}$ or from $\\ce{HI}$ gives the same equilibrium mixture at a given temperature.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "chemical-equilibrium.from-hi",
        question: "Instead of $\\ce{H2}$ and $\\ce{I2}$, you start with pure HI (same total amounts of H and I, same temperature). What do you end up with?",
        options: [
          { text: "The same equilibrium mixture of $\\ce{H2}$, $\\ce{I2}$ and HI", correct: true, feedback: "Yes. Equilibrium can be approached from either side and gives the same composition." },
          { text: "Pure HI, unchanged", feedback: "HI partly breaks down until the backward and forward rates match: you get all three gases." },
          { text: "Only $\\ce{H2}$ and $\\ce{I2}$", feedback: "The breakdown stops partway, once the rates are equal. All three gases are present." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Picture the graph for $\\ce{H2 + I2 <=> 2HI}$. The $\\ce{H2}$ and $\\ce{I2}$ curves fall, the HI curve rises, and then all three flatten out, at **different** heights.",
        "Start instead from pure HI and the curves run the other way, but they flatten at exactly the same heights. Same mixture, whichever side you start from.",
      ],
    },
    {
      type: "visual",
      visual: "reaching-equilibrium",
      caption: "Concentrations of H₂ + I₂ ⇌ 2HI over time at 700 K. Start from either side and slide through time: the curves level off at the same values, where Q reaches K.",
    },
    {
      type: "trap",
      messages: ["A common mistake."],
      question: {
        kind: "mcq",
        id: "chemical-equilibrium.equal",
        question: "At equilibrium, the concentrations of reactants and products are:",
        options: [
          { text: "Equal", feedback: "The **rates** are equal; the concentrations usually aren't. Some equilibria are mostly products, others mostly reactants." },
          { text: "Constant, but generally not equal", correct: true, feedback: "Yes. They stop changing, at whatever values the reaction settles at." },
          { text: "Zero for the reactants", feedback: "That would be a completed reaction. At equilibrium some reactant always remains." },
        ],
      },
    },
    {
      type: "worked",
      problem: "1.0 mol of $\\ce{N2O4}$ is placed in a 1.0 L flask and heated: $\\ce{N2O4(g) <=> 2NO2(g)}$. At equilibrium, 0.20 mol of $\\ce{N2O4}$ has dissociated. Find the equilibrium amounts.",
      steps: [
        "Set up the table. Initially: $\\ce{N2O4}$ 1.0 mol, $\\ce{NO2}$ 0.",
        "Change: $\\ce{N2O4}$ −0.20 mol. The equation says each $\\ce{N2O4}$ gives 2 $\\ce{NO2}$, so $\\ce{NO2}$ +0.40 mol.",
        "Equilibrium: $\\ce{N2O4}$ 1.0 − 0.20 = 0.80 mol; $\\ce{NO2}$ 0.40 mol.",
      ],
      answer: "0.80 mol N₂O₄ and 0.40 mol NO₂ (0.80 M and 0.40 M in 1.0 L). This table, Initial–Change–Equilibrium, is how every equilibrium calculation starts.",
    },
    {
      type: "explain-it",
      id: "chemical-equilibrium.explain-rates",
      prompt: "Describe how the forward and backward rates change as a reversible reaction approaches equilibrium.",
      modelAnswer:
        "Initially only reactants are present, so the forward rate is high and the backward rate is zero. As reactants are used up, the forward rate decreases; as products form, the backward rate increases. Eventually the two rates become equal; from then on concentrations stay constant, and the system is at equilibrium.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "chemical-equilibrium.exam-define",
          question: "What is meant by chemical equilibrium?",
          modelAnswer: "The state of a reversible reaction in which the rates of forward and backward reactions are equal, so the concentrations of all species remain constant.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "chemical-equilibrium.exam-ar-either",
          question:
            "**Assertion (A):** The same equilibrium mixture of $\\ce{H2}$, $\\ce{I2}$ and HI is obtained whether we start from $\\ce{H2 + I2}$ or from HI.\n**Reason (R):** Chemical equilibrium can be approached from either direction.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true (at the same temperature)."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "chemical-equilibrium.exam-dynamic",
          question: "How can it be shown experimentally that chemical equilibrium is dynamic?",
          modelAnswer:
            "Set up the Haber equilibrium once with H₂ and once with D₂ (same conditions), then mix the two equilibrium mixtures. After some time, deuterium-containing ammonia (NH₂D, NHD₂, ND₃) and HD appear. This scrambling shows forward and backward reactions continue at equilibrium.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "chemical-equilibrium.exam-graph",
          question: "On a graph of concentration against time, equilibrium is reached when:",
          options: [
            { text: "All the curves become flat", correct: true, feedback: "Yes. Constant concentrations mean equal forward and backward rates." },
            { text: "The reactant and product curves cross", feedback: "Crossing just means equal concentrations at one instant, not equilibrium." },
            { text: "The reactant curve reaches zero", feedback: "That would be a complete reaction. Equilibria keep some reactant." },
            { text: "The product curve is at its steepest", feedback: "Steepest means changing fastest. Equilibrium is when nothing changes." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Reversible reaction", meaning: "A reaction in which products can react to re-form the reactants." },
        { term: "Chemical equilibrium", meaning: "State in which forward and backward reaction rates are equal and concentrations remain constant." },
      ],
      points: [
        "Equilibrium is dynamic (proved by the D₂ / H₂ Haber experiment).",
        "Rates are equal; concentrations are constant but usually not equal.",
        "Can be approached from either side (H₂ + I₂ or HI).",
        "Shown by ⇌ in equations.",
      ],
      mistakes: [
        "Don't think equilibrium can be reached only from the reactant side.",
      ],
      examTips: [
        "Don't write 'reactants and products are equal at equilibrium'. Write 'rates are equal'.",
        "Mention a closed system and constant temperature.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "chemical-equilibrium.p-ar-dynamic",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Chemical equilibrium is dynamic in nature.\n**Reason (R):** At equilibrium, the forward and backward reactions go on at equal rates.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct."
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
      "id": "chemical-equilibrium.p-features-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "State five characteristics of chemical equilibrium, using $\\ce{H2(g) + I2(g) <=> 2HI(g)}$ in a closed vessel as an example where useful.",
      "modelAnswer": "Equilibrium is reached only in a closed system at constant temperature, such as hydrogen and iodine heated in a sealed vessel.\nIt is dynamic: hydrogen iodide keeps forming and breaking down, but the forward and backward rates are equal.\nAt equilibrium the concentrations of all species stay constant, so the colour of the iodine vapour stops changing.\nThe same equilibrium can be reached from either side, starting with $\\ce{H2}$ and $\\ce{I2}$ or starting with HI alone.\nA catalyst doesn't change the position of equilibrium; it only helps the system reach equilibrium sooner."
    },
  ],
  // practice-bank:end
};
