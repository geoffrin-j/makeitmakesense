import type { Topic } from "../../schema";
import { ar } from "../shared";

export const solidSolubility: Topic = {
  id: "solid-solubility",
  title: "Solubility of a solid in a liquid",
  summary: "Salt dissolves in water but not in petrol; naphthalene does the opposite. Like dissolves like, and temperature can push solubility either way.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Sugar and common salt both dissolve readily in water. Naphthalene (mothballs) and anthracene hardly do, but they dissolve easily in benzene."],
      question: {
        kind: "mcq",
        id: "solid-solubility.like",
        question: "What decides which solvent a solid dissolves in?",
        options: [
          {
            text: "Similar intermolecular forces: polar or ionic solutes dissolve in polar solvents, non-polar in non-polar",
            correct: true,
            feedback: "Yes. \"Like dissolves like.\" A solute dissolves where its new attractions can replace the ones it loses.",
          },
          { text: "Only the size of the solute particles", feedback: "Naphthalene molecules are small, yet they don't dissolve in water. It's about the forces, not the size." },
          { text: "How heavy the solute is", feedback: "Mass has little to do with it. Glucose is heavier than naphthalene and dissolves well in water." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Each substance has a **solubility**: the maximum amount that dissolves in a given amount of solvent at a given temperature. It depends on the solute, the solvent, the temperature and (for gases) the pressure.",
        "Drop salt into water and two things happen at once. Ions leave the crystal and go into solution (**dissolution**); some dissolved ions bump back onto the crystal and stick (**crystallisation**).",
        "Eventually the two rates are equal. Then the solution is **saturated**: it holds as much solute as it can at that temperature and pressure, in **dynamic equilibrium** with undissolved solid.",
      ],
    },
    {
      type: "name-it",
      term: "Saturated solution and solubility",
      statement:
        "A **saturated solution** is one in which no more solute can be dissolved at the same temperature and pressure; it is in dynamic equilibrium with undissolved solute: $\\text{solute} + \\text{solvent} \\rightleftharpoons \\text{solution}$. An **unsaturated solution** can dissolve more. The concentration of solute in a saturated solution is its **solubility**.",
    },
    {
      type: "predict",
      messages: ["Because dissolution is an equilibrium, Le Chatelier's principle applies to it. Suppose a salt dissolves endothermically ($\\Delta_{\\text{sol}}H > 0$), as ammonium nitrate does (it makes the water cold)."],
      question: {
        kind: "mcq",
        id: "solid-solubility.endo",
        question: "What happens to its solubility if you heat the water?",
        options: [
          { text: "It increases", correct: true, feedback: "Yes. Heat favours the endothermic direction, which is dissolving." },
          { text: "It decreases", feedback: "That's the case when dissolving gives out heat (exothermic)." },
          { text: "It stays the same", feedback: "Solubility depends strongly on temperature for most solids." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "So the rule is: if $\\Delta_{\\text{sol}}H > 0$ (endothermic), solubility **rises** with temperature; if $\\Delta_{\\text{sol}}H < 0$ (exothermic), it **falls**. Most salts in water are the first kind, which is why you can dissolve more sugar in hot tea.",
        "What about **pressure**? Solids and liquids are almost incompressible, so pressure barely affects how much solid dissolves in a liquid.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"Raising the pressure always makes things more soluble, because it pushes particles into the solvent.\""],
      question: {
        kind: "mcq",
        id: "solid-solubility.pressure",
        question: "Is that right for a solid dissolving in a liquid?",
        options: [
          {
            text: "No: pressure has no significant effect, because solids and liquids are highly incompressible",
            correct: true,
            feedback: "Yes. Pressure matters for gases dissolving (Henry's law, next lesson), not solids.",
          },
          { text: "Yes, for all solutes", feedback: "There's no gas to compress. Squeezing a solid and a liquid barely changes either." },
          { text: "No: pressure always lowers solubility", feedback: "It neither raises nor lowers the solubility of solids noticeably." },
        ],
      },
    },
    {
      type: "worked",
      problem: "At 30 °C, 12.0 g of a salt dissolves in 50 g of water to make a saturated solution. What is its solubility in g per 100 g of water, and what is the mass percentage of salt in the saturated solution?",
      steps: [
        "Solubility per 100 g water: $12.0 \\times \\dfrac{100}{50}$ $= 24.0$ g per 100 g water.",
        "Mass of the saturated solution = 12.0 + 50 = 62.0 g.",
        "Mass % of salt = $\\dfrac{12.0}{62.0} \\times 100$ $= 19.4\\%$.",
      ],
      answer: "24.0 g per 100 g water; the saturated solution is 19.4% salt by mass.",
    },
    {
      type: "explain-it",
      id: "solid-solubility.explain",
      prompt: "Explain why the solubility of a solid in a liquid can increase or decrease with temperature, and why it hardly depends on pressure.",
      modelAnswer:
        "In a saturated solution, undissolved solute is in dynamic equilibrium with the dissolved solute, so Le Chatelier's principle applies. If dissolving is endothermic, raising the temperature shifts the equilibrium towards dissolution and solubility increases. If dissolving is exothermic, raising the temperature shifts it the other way and solubility decreases. Pressure has no significant effect because solids and liquids are highly incompressible.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "solid-solubility.exam-define",
          question: "Define a saturated solution.",
          modelAnswer: "A solution in which no more solute can be dissolved at the same temperature and pressure; it is in dynamic equilibrium with undissolved solute.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "solid-solubility.exam-ar-naph",
          question:
            "**Assertion (A):** Naphthalene dissolves readily in benzene but not in water.\n**Reason (R):** Non-polar solutes dissolve in non-polar solvents.",
          options: ar(0, [
            "Correct. Both are non-polar, so like dissolves like.",
            "R is exactly why it dissolves in benzene.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "solid-solubility.exam-sign",
          question: "The solubility of a salt in water falls as the temperature rises. Is its dissolution endothermic or exothermic? Explain.",
          modelAnswer:
            "It is exothermic (Δsol H < 0).\nBy Le Chatelier's principle, raising the temperature shifts the equilibrium in the endothermic direction, which here is crystallisation, so less salt stays dissolved.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "solid-solubility.exam-best",
          question: "Which solid would you expect to be most soluble in water?",
          options: [
            { text: "Glucose", correct: true, feedback: "Yes. Its many –OH groups hydrogen bond with water." },
            { text: "Anthracene", feedback: "A non-polar hydrocarbon: it prefers benzene." },
            { text: "Iodine", feedback: "I₂ is non-polar, only slightly soluble in water." },
            { text: "Naphthalene", feedback: "Non-polar: insoluble in water." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Solubility", meaning: "The maximum amount of a substance that dissolves in a given amount of solvent at a given temperature (and pressure)." },
        { term: "Saturated solution", meaning: "A solution in which no more solute can dissolve at that temperature and pressure; in dynamic equilibrium with undissolved solute." },
        { term: "Unsaturated solution", meaning: "A solution in which more solute can be dissolved at the same temperature." },
      ],
      points: [
        "Like dissolves like: ionic and polar solutes in polar solvents (salt, sugar in water); non-polar in non-polar (naphthalene, anthracene in benzene).",
        "Dissolution ⇌ crystallisation; saturation when the rates are equal.",
        "Δsol H > 0: solubility rises with temperature. Δsol H < 0: solubility falls.",
        "Pressure has no significant effect on the solubility of solids in liquids.",
      ],
      mistakes: ["Don't say all solids become more soluble when heated: it depends on the sign of Δsol H."],
      examTips: ["Link temperature effects to Le Chatelier's principle and the sign of Δsol H."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "solid-solubility.p-ar-salt",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Common salt dissolves readily in water.\n**Reason (R):** Water has a high specific heat capacity.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: salt dissolves because water is polar and hydrates the ions."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but specific heat has nothing to do with solubility."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "R is true: water's specific heat is high."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "solid-solubility.p-temp-pressure",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain how temperature and pressure affect the solubility of a solid in a liquid.",
      "modelAnswer": "In a saturated solution, undissolved solid is in dynamic equilibrium with dissolved solute, so Le Chatelier's principle applies.\nIf dissolving is endothermic, solubility increases with temperature; if it is exothermic, solubility decreases with temperature.\nPressure has no significant effect, because solids and liquids are highly incompressible."
    },
  ],
  // practice-bank:end
};
