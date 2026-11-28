import type { Topic } from "../../schema";
import { ar } from "../shared";

export const typesOfSolutions: Topic = {
  id: "types-of-solutions",
  title: "Types of solutions",
  summary: "Air, brass, soda and the dental filling in your tooth are all solutions. What makes something a solution, and why does the solvent decide its state?",
  minutes: 10,
  screens: [
    {
      type: "hook",
      messages: ["Brass, the metal of old door handles and temple bells, is copper with zinc spread evenly through it."],
      question: {
        kind: "mcq",
        id: "types-of-solutions.brass",
        question: "Is brass a solution?",
        options: [
          {
            text: "Yes: it's a homogeneous mixture, a solid solution of zinc in copper",
            correct: true,
            feedback: "Yes. A solution only has to be uniform throughout. It doesn't have to be a liquid.",
          },
          { text: "No: solutions must be liquids", feedback: "Air (gases) and alloys (solids) are solutions too. What matters is that the mixture is uniform." },
          { text: "No: it's a compound of copper and zinc", feedback: "Its composition can vary (more or less zinc), and the metals keep their properties. That's a mixture, not a compound." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A **solution** is a homogeneous mixture: take a sample from anywhere and it has the same composition and properties. Muddy water isn't a solution; sugar water is.",
        "The component present in the largest amount is usually the **solvent**, and it decides the physical state of the solution. Everything else dissolved in it is a **solute**. In this chapter you'll mostly meet **binary** solutions: one solvent, one solute.",
      ],
    },
    {
      type: "name-it",
      term: "Solution, solvent and solute",
      statement:
        "A **solution** is a homogeneous mixture of two or more components whose composition and properties are uniform throughout. The component present in the largest quantity is the **solvent** and fixes the physical state of the solution; the other components are **solutes**. A solution of two components is a **binary solution**.",
    },
    {
      type: "predict",
      messages: ["Since the solvent decides the state, there are three kinds of solution (gaseous, liquid, solid), each with a solute that can be a gas, liquid or solid."],
      question: {
        kind: "mcq",
        id: "types-of-solutions.camphor",
        question: "Camphor vapour in nitrogen gas is an example of a solution of",
        options: [
          { text: "a solid in a gas", correct: true, feedback: "Yes. Camphor is a solid, and the solvent (nitrogen) is a gas, so it's a gaseous solution." },
          { text: "a gas in a solid", feedback: "Swap them: the solvent is the gas nitrogen, and camphor is the solute." },
          { text: "a liquid in a gas", feedback: "Camphor is a solid at room temperature, even though it sublimes." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The nine kinds, by solvent. **Gaseous solutions**: oxygen in nitrogen (gas in gas), chloroform vapour in nitrogen (liquid in gas), camphor in nitrogen (solid in gas).",
        "**Liquid solutions**: oxygen dissolved in water, which fish breathe (gas in liquid); ethanol in water (liquid in liquid); glucose or common salt in water (solid in liquid).",
        "**Solid solutions**: hydrogen in palladium (gas in solid); mercury in sodium, an amalgam (liquid in solid); copper in gold, as in jewellery gold (solid in solid).",
      ],
    },
    {
      type: "trap",
      messages: ["A dental amalgam filling is made by mixing liquid mercury with a powdered silver–tin alloy. It sets hard."],
      question: {
        kind: "mcq",
        id: "types-of-solutions.amalgam",
        question: "Which type of solution is an amalgam like this?",
        options: [
          { text: "A liquid (mercury) in a solid", correct: true, feedback: "Yes. The solid metal is the solvent, so it's a solid solution with a liquid solute." },
          { text: "A solid in a liquid, because mercury is a liquid", feedback: "Mercury is the minor component here, and the finished amalgam is a solid. The solvent is the solid metal." },
          { text: "Not a solution: amalgams are compounds", feedback: "Amalgams are mixtures of metals with mercury, uniform throughout: solid solutions." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Why does any of this matter? Because a solution's properties depend on its **composition**. Brass (copper and zinc), bronze (copper and tin) and German silver (copper, zinc and nickel) behave very differently.",
        "Fluoride at about 1 ppm in drinking water protects teeth; at 1.5 ppm it mottles them, and a lot more is poisonous. A saline drip must match the salt concentration of blood plasma. So the next step is learning to express concentration exactly.",
      ],
    },
    {
      type: "explain-it",
      id: "types-of-solutions.explain",
      prompt: "What is a solution? Explain how solutions are classified, giving one example of each type of liquid solution.",
      modelAnswer:
        "A solution is a homogeneous mixture of two or more components whose composition and properties are uniform throughout. The component present in the largest amount is the solvent and it decides the physical state of the solution, so solutions are classified as gaseous, liquid or solid. In each, the solute can be a gas, a liquid or a solid. Liquid solutions: oxygen dissolved in water (gas in liquid), ethanol in water (liquid in liquid), and glucose in water (solid in liquid).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "types-of-solutions.exam-gas-solid",
          question: "Give an example of a solid solution in which the solute is a gas.",
          modelAnswer: "A solution of hydrogen in palladium.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "types-of-solutions.exam-ar-solvent",
          question:
            "**Assertion (A):** Brass is a solid solution.\n**Reason (R):** The physical state of a solution is decided by its solvent.",
          options: ar(0, [
            "Correct. The solvent (copper) is solid, so brass is a solid solution.",
            "R is exactly why brass counts as a solid solution.",
            "R is true: the solvent fixes the state.",
            "A is true: brass is a homogeneous mixture of copper and zinc.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "types-of-solutions.exam-three",
          question: "Name the type of solution (state of solute and of solvent) in each: (a) humid air, (b) soda water, (c) jewellery gold.",
          modelAnswer:
            "(a) Humid air is a liquid (water) dissolved in a gas: a gaseous solution.\n(b) Soda water is a gas (carbon dioxide) dissolved in a liquid.\n(c) Jewellery gold is a solid (copper) dissolved in a solid (gold).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "types-of-solutions.exam-not",
          question: "Which of these is NOT a solution?",
          options: [
            { text: "Milk", correct: true, feedback: "Yes. Milk is a colloid: fat droplets scatter light and aren't uniformly dissolved." },
            { text: "Air", feedback: "Air is a homogeneous mixture of gases, a gaseous solution." },
            { text: "Bronze", feedback: "Bronze is a solid solution of tin in copper." },
            { text: "Vinegar", feedback: "Vinegar is ethanoic acid dissolved in water, a liquid solution." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Solution", meaning: "A homogeneous mixture of two or more components, with uniform composition and properties throughout." },
        { term: "Solvent", meaning: "The component present in the largest quantity; it determines the physical state of the solution." },
        { term: "Solute", meaning: "Any component of a solution other than the solvent." },
        { term: "Binary solution", meaning: "A solution of two components." },
      ],
      points: [
        "Gaseous: O₂ in N₂ (gas in gas), chloroform in N₂ (liquid in gas), camphor in N₂ (solid in gas).",
        "Liquid: O₂ in water (gas in liquid), ethanol in water (liquid in liquid), glucose in water (solid in liquid).",
        "Solid: H₂ in Pd (gas in solid), Na–Hg amalgam (liquid in solid), Cu in Au (solid in solid).",
        "Properties depend on composition: brass, bronze and German silver differ; fluoride helps teeth at 1 ppm, mottles them at 1.5 ppm.",
      ],
      mistakes: ["Solutions aren't only liquids: air and alloys are solutions.", "Name the solvent from the state of the solution, not from which component is a liquid."],
      examTips: ["For 'type of solution', state both: the solute's state and the solvent's state."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "types-of-solutions.p-ar-air",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Air is a gaseous solution.\n**Reason (R):** The physical state of a solution is decided by its solvent.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Nitrogen, the solvent, is a gas, so air is a gaseous solution."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is exactly why air counts as gaseous."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true: air is a homogeneous mixture of gases."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "types-of-solutions.p-three-examples",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Give one example each of (a) a solution of a liquid in a gas, (b) a solution of a gas in a solid, (c) a solution of a solid in a solid.",
      "modelAnswer": "(a) Chloroform vapour mixed with nitrogen gas is a liquid in a gas.\n(b) Hydrogen dissolved in palladium is a gas in a solid.\n(c) Copper dissolved in gold, as in jewellery gold, is a solid in a solid."
    },
  ],
  // practice-bank:end
};
