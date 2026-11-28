import type { Topic } from "../../schema";
import { ar } from "../shared";

export const purification: Topic = {
  id: "purification",
  title: "Purifying organic compounds",
  summary: "Camphor from salt, aniline from water, petrol from crude oil: each needs a different trick.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["You have camphor (used in puja) accidentally mixed with common salt."],
      question: {
        kind: "mcq",
        id: "purification.camphor",
        question: "What's the simplest way to separate them?",
        options: [
          {
            text: "Gently heat: camphor sublimes and can be collected on a cool surface",
            correct: true,
            feedback: "Yes. Camphor turns straight to vapour; salt stays behind. That's sublimation.",
          },
          { text: "Dissolve in water and filter", feedback: "Salt dissolves, and camphor barely does, so this could work, but sublimation is cleaner and simpler." },
          { text: "Use a magnet", feedback: "Neither is magnetic. Use camphor's ability to sublime." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Methods of purification",
      statement:
        "**Sublimation:** separates sublimable from non-sublimable solids. **Crystallisation:** dissolve the impure solid in a hot solvent in which it's sparingly soluble cold; on cooling, pure crystals form (charcoal removes coloured impurities). **Distillation:** separates liquids with very different boiling points, or a volatile liquid from non-volatile impurities. **Differential extraction:** shake with an immiscible solvent in which the compound is more soluble (separating funnel).",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "purification.crystallisation-solvent",
        question: "For crystallisation, the solvent should dissolve the compound:",
        options: [
          { text: "Well when hot, poorly when cold", correct: true, feedback: "Yes. It dissolves in the hot solvent, then crystallises out as it cools, leaving impurities in solution." },
          { text: "Well at all temperatures", feedback: "Then nothing would crystallise on cooling: it would all stay dissolved." },
          { text: "Poorly at all temperatures", feedback: "Then you couldn't dissolve it in the first place. You want high solubility hot, low cold." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Distillation has four variants. **Simple:** boiling points far apart, e.g. chloroform (334 K) and aniline (457 K).",
        "**Fractional:** boiling points close together, using a fractionating column, e.g. crude oil fractions. **Under reduced pressure:** for liquids that decompose at or below their boiling point, e.g. glycerol from spent lye in soap making.",
        "**Steam distillation:** for compounds that are steam volatile and immiscible with water, e.g. aniline. The mixture boils when the two vapour pressures add up to atmospheric pressure, so aniline distils below its own boiling point.",
      ],
    },
    {
      type: "predict",
      messages: ["Glycerol decomposes before it reaches its normal boiling point (563 K)."],
      question: {
        kind: "mcq",
        id: "purification.glycerol",
        question: "How is it purified?",
        options: [
          { text: "Distillation under reduced pressure", correct: true, feedback: "Yes. Lowering the pressure lowers the boiling point below the decomposition temperature." },
          { text: "Simple distillation", feedback: "At normal pressure glycerol would decompose before boiling." },
          { text: "Sublimation", feedback: "Glycerol is a liquid. It needs distillation at reduced pressure." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Two liquids boil at 350 K and 360 K."],
      question: {
        kind: "mcq",
        id: "purification.close",
        question: "Which method separates them?",
        options: [
          { text: "Simple distillation", feedback: "With boiling points only 10 K apart, simple distillation gives a mixed distillate. Use a fractionating column." },
          { text: "Fractional distillation", correct: true, feedback: "Yes. Repeated vaporisation and condensation in the column separates close-boiling liquids." },
          { text: "Steam distillation", feedback: "Steam distillation is for water-immiscible, steam-volatile compounds." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "One more method: **differential extraction**. Shake an aqueous solution with an immiscible organic solvent (like ether) in a separating funnel. The organic compound, more soluble in ether, moves into it; the layers are then run off separately.",
      ],
    },
    {
      type: "worked",
      problem: "Choose a purification method for each: (a) naphthalene mixed with sand, (b) ethanol (b.p. 351 K) from water (373 K), (c) an essential oil from rose petals (steam volatile, immiscible with water), (d) benzoic acid with a little coloured impurity.",
      steps: [
        "(a) Naphthalene sublimes; sand doesn't: **sublimation**.",
        "(b) Boiling points only 22 K apart: **fractional distillation**.",
        "(c) Steam volatile and immiscible with water, and would decompose at its own boiling point: **steam distillation**.",
        "(d) Benzoic acid dissolves well in hot water and poorly in cold: **crystallisation** from hot water, with a little charcoal to remove the colour.",
      ],
      answer: "(a) Sublimation; (b) fractional distillation; (c) steam distillation; (d) crystallisation.",
    },
    {
      type: "explain-it",
      id: "purification.explain-steam",
      prompt: "Explain the principle of steam distillation, using aniline as an example.",
      modelAnswer:
        "Steam is passed through a mixture of aniline and water. Aniline is volatile in steam and immiscible with water. The mixture boils when the sum of the vapour pressures of water and aniline equals atmospheric pressure. Since aniline only needs to supply part of the pressure, it distils at a temperature below its normal boiling point (and below 373 K), without decomposing. The distillate separates into aniline and water layers.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "purification.exam-crystal",
          question: "What is the principle of crystallisation?",
          modelAnswer: "The difference in solubility of the compound and its impurities in a solvent: the compound is sparingly soluble cold but appreciably soluble hot.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "purification.exam-ar-glycerol",
          question:
            "**Assertion (A):** Glycerol is purified by distillation under reduced pressure.\n**Reason (R):** Glycerol decomposes at or below its normal boiling point.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "purification.exam-methods",
          question: "Suggest a method to separate: (a) chloroform and aniline (b) aniline from an aniline–water mixture (c) petrol fractions from crude oil.",
          modelAnswer: "(a) Simple distillation (b.p. 334 K and 457 K). (b) Steam distillation. (c) Fractional distillation.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "purification.exam-extraction",
          question: "Differential extraction works because the compound:",
          options: [
            { text: "Is more soluble in the organic solvent than in water", correct: true, feedback: "Yes. The two solvents are immiscible; the compound moves into the organic layer." },
            { text: "Is volatile in steam", feedback: "That's the basis of steam distillation." },
            { text: "Sublimes on heating", feedback: "That's sublimation." },
            { text: "Has a high boiling point", feedback: "Extraction relies on solubility, not boiling point." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Sublimation", meaning: "Solid → vapour without melting; separates sublimable from non-sublimable solids (camphor, naphthalene)." },
        { term: "Crystallisation", meaning: "Purification based on different solubilities in a solvent at high and low temperature." },
        { term: "Steam distillation", meaning: "For steam-volatile, water-immiscible compounds; boils when p(water) + p(organic) = atmospheric pressure." },
        { term: "Differential extraction", meaning: "Separation using two immiscible solvents in which the compound has different solubilities." },
      ],
      points: [
        "Simple distillation: b.p. difference large (chloroform 334 K / aniline 457 K).",
        "Fractional distillation: close b.p. (crude oil).",
        "Reduced pressure: compounds that decompose (glycerol from spent lye).",
        "Steam distillation: aniline, essential oils.",
        "Activated charcoal removes coloured impurities during crystallisation.",
      ],
      mistakes: [
        "Don't use simple distillation for liquids with close boiling points.",
      ],
      examTips: [
        "Name the method AND the property it relies on.",
        "Steam-distilled compounds distil below their own boiling point.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "purification.p-fractional",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A mixture of two liquids whose boiling points differ by only a few degrees is separated by",
      "options": [
        {
          "text": "simple distillation",
          "feedback": "That needs a large difference in boiling points."
        },
        {
          "text": "sublimation",
          "feedback": "That's for solids that turn straight to vapour."
        },
        {
          "text": "crystallisation",
          "feedback": "That's for solids."
        },
        {
          "text": "fractional distillation",
          "correct": true,
          "feedback": "A fractionating column gives many vaporisation–condensation cycles."
        }
      ]
    },
    {
      "id": "purification.p-simple-vs-fractional",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When is simple distillation used, and when is fractional distillation needed? Give an example of each.",
      "modelAnswer": "Simple distillation separates liquids whose boiling points differ a lot, or a liquid from a dissolved solid, for example chloroform (334 K) from aniline (457 K).\nFractional distillation is needed when the boiling points are close, as in separating the fractions of crude oil in a refinery."
    },
    {
      "id": "purification.p-crystallisation",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe how an impure solid organic compound is purified by crystallisation.",
      "modelAnswer": "The impure solid is dissolved in the smallest amount of a hot solvent in which it is very soluble when hot but only slightly soluble when cold.\nThe hot solution is filtered to remove insoluble impurities, and then allowed to cool slowly so that pure crystals form.\nThe crystals are filtered off and dried; soluble impurities stay behind in the mother liquor."
    },
    {
      "id": "purification.p-methods",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Name the method you would use to purify each, and give the reason: (a) camphor mixed with common salt, (b) sugar with soluble impurities, (c) aniline (not mixable with water, volatile in steam), (d) glycerol, which decomposes at its boiling point, (e) the components of crude oil.",
      "modelAnswer": "(a) Sublimation: camphor turns straight from solid to vapour on heating, while common salt doesn't.\n(b) Crystallisation: sugar is much more soluble in hot water than cold, so pure crystals form on cooling.\n(c) Steam distillation: aniline is immiscible with water and volatile in steam, so it distils below its boiling point.\n(d) Distillation under reduced pressure: lowering the pressure lowers the boiling point, so glycerol distils without decomposing.\n(e) Fractional distillation: the components have close boiling points and are separated in a fractionating column."
    },
    {
      "id": "purification.p-ar-aniline",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Aniline can be purified by steam distillation.\n**Reason (R):** Aniline mixes completely with water.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: aniline is immiscible with water, which is why steam distillation works."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "purification.p-extraction",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain differential extraction. Why is it better to extract with several small portions of solvent than with one large portion?",
      "modelAnswer": "In differential extraction, an organic compound in water is shaken with an immiscible solvent such as ether, in which it is more soluble, in a separating funnel.\nThe two layers separate, the organic layer is run off, and the solvent is evaporated to recover the compound.\nThe compound divides between the layers in a fixed ratio each time, so several small extractions remove more of it in total than one large one."
    },
    {
      "id": "purification.p-choose-method",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Suggest a method to separate or purify each, with a reason: (a) iodine from sand, (b) the coloured pigments in a leaf extract, (c) benzoic acid dissolved in water, (d) petrol and kerosene, (e) a liquid that decomposes below its boiling point.",
      "modelAnswer": "(a) Sublimation: iodine turns straight to vapour on heating and condenses on a cool surface, leaving the sand behind.\n(b) Chromatography: the pigments are present in small amounts with similar properties, but they move at different rates on paper or a column.\n(c) Differential extraction with ether: benzoic acid is more soluble in ether, which is then separated and evaporated.\n(d) Fractional distillation: petrol and kerosene are mixtures with fairly close boiling ranges.\n(e) Distillation under reduced pressure: lowering the pressure lowers the boiling point, so the liquid distils before it decomposes."
    },
  ],
  // practice-bank:end
};
