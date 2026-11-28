import type { Topic } from "../../schema";
import { ar } from "../shared";

export const alkenePreparation: Topic = {
  id: "alkene-preparation",
  title: "Preparation of alkenes",
  summary: "Add hydrogen to an alkyne with one catalyst and you get the cis alkene; use sodium in ammonia and you get trans.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "But-2-yne, $\\ce{CH3C#CCH3}$, can be partly reduced to but-2-ene. Chemists can choose whether they get the cis or the trans product.",
      ],
      question: {
        kind: "mcq",
        id: "alkene-preparation.choice",
        question: "What decides which isomer forms?",
        options: [
          {
            text: "The reducing agent: Lindlar's catalyst gives cis; sodium in liquid ammonia gives trans",
            correct: true,
            feedback: "Yes. The way hydrogen adds controls the geometry.",
          },
          { text: "Nothing: it always gives a 50 : 50 mixture", feedback: "The reagent can control the geometry precisely." },
          { text: "The temperature only", feedback: "It's the reagent that decides: Lindlar's catalyst vs sodium in liquid ammonia." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Methods of preparing alkenes",
      statement:
        "**From alkynes:** partial reduction with $\\ce{H2}$ and **Lindlar's catalyst** (Pd on charcoal, deactivated with sulphur compounds or quinoline) → cis-alkene; with **Na in liquid NH₃** → trans-alkene. **From alkyl halides:** heat with **alcoholic KOH** (dehydrohalogenation, β-elimination). **From vicinal dihalides:** treat with **zinc** (dehalogenation). **From alcohols:** heat with **conc. H₂SO₄** (acidic dehydration), e.g. ethanol → ethene at 443 K.",
    },
    {
      type: "chat",
      messages: [
        "In **β-elimination**, the halogen leaves from one carbon (α) and a hydrogen from the neighbouring carbon (β), forming a C=C between them: $\\ce{CH3CH2Br + KOH(alc) -> CH2=CH2 + KBr + H2O}$.",
        "Rate depends on the halogen: I > Br > Cl; and on the alkyl group: tertiary > secondary > primary.",
      ],
    },
    {
      type: "trap",
      messages: ["Bromoethane with **aqueous** KOH instead of alcoholic KOH."],
      question: {
        kind: "mcq",
        id: "alkene-preparation.aqueous",
        question: "What is the main product?",
        options: [
          { text: "Ethene", feedback: "Elimination is favoured by alcoholic KOH. In water, OH⁻ substitutes Br." },
          { text: "Ethanol", correct: true, feedback: "Yes. Aqueous KOH mainly substitutes Br with OH. Alcoholic KOH eliminates HBr to give the alkene." },
          { text: "Ethane", feedback: "That would need reduction." },
        ],
      },
    },
    {
      type: "predict",
      messages: ["1,2-Dibromoethane ($\\ce{BrCH2CH2Br}$) is heated with zinc dust."],
      question: {
        kind: "mcq",
        id: "alkene-preparation.zinc",
        question: "What forms?",
        options: [
          { text: "Ethene", correct: true, feedback: "Yes. Zinc removes both Br atoms (as ZnBr₂), leaving a C=C bond." },
          { text: "Ethyne", feedback: "Zinc removes one pair of Br, giving one double bond." },
          { text: "Ethane", feedback: "Removing Br₂ creates a double bond, not a saturated product." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Give the main organic product: (a) 1-bromopropane + alcoholic KOH, heat; (b) ethanol + conc. $\\ce{H2SO4}$ at 443 K; (c) but-2-yne + $\\ce{H2}$ with Lindlar's catalyst.",
      steps: [
        "(a) β-elimination of HBr: the Br leaves C1 and an H leaves C2 → **propene**, $\\ce{CH3CH=CH2}$.",
        "(b) **Acidic dehydration** of an alcohol: H and OH leave neighbouring carbons → **ethene**, $\\ce{CH2=CH2}$, + $\\ce{H2O}$.",
        "(c) Lindlar's catalyst adds one $\\ce{H2}$ to the same side → **cis-but-2-ene**.",
      ],
      answer: "(a) Propene; (b) ethene; (c) cis-but-2-ene. (Na in liquid NH₃ would give trans-but-2-ene instead.)",
    },
    {
      type: "explain-it",
      id: "alkene-preparation.explain-beta",
      prompt: "Explain what β-elimination means, using the conversion of bromoethane to ethene.",
      modelAnswer:
        "In CH₃–CH₂–Br, the carbon carrying Br is the α-carbon, and the next carbon is β. When heated with alcoholic KOH, the base removes a hydrogen from the β-carbon while Br⁻ leaves from the α-carbon. A double bond forms between the α and β carbons, giving CH₂=CH₂. Since the H is removed from the β-carbon, it's called β-elimination.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "alkene-preparation.exam-lindlar",
          question: "What is Lindlar's catalyst, and what product does it give from an alkyne?",
          modelAnswer: "Palladium on charcoal partially deactivated with sulphur compounds or quinoline. It reduces alkynes to cis-alkenes.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "alkene-preparation.exam-ar-alc",
          question:
            "**Assertion (A):** Alkyl halides give alkenes when heated with alcoholic KOH.\n**Reason (R):** Alcoholic KOH brings about dehydrohalogenation (β-elimination).",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "alkene-preparation.exam-ethanol",
          question: "How is ethene prepared from ethanol? Give the equation and conditions.",
          modelAnswer: "Heat ethanol with excess conc. H₂SO₄ at 443 K: $\\ce{CH3CH2OH ->[conc. H2SO4][443 K] CH2=CH2 + H2O}$.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "alkene-preparation.exam-trans",
          question: "Reduction of but-2-yne with sodium in liquid ammonia gives:",
          options: [
            { text: "trans-But-2-ene", correct: true, feedback: "Yes. Na/liq. NH₃ gives trans-alkenes." },
            { text: "cis-But-2-ene", feedback: "That's from Lindlar's catalyst." },
            { text: "Butane", feedback: "Na/liq. NH₃ stops at the alkene." },
            { text: "But-1-ene", feedback: "The double bond stays where the triple bond was." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Dehydrohalogenation (β-elimination)", meaning: "Removal of HX from an alkyl halide (H from β-carbon) using alcoholic KOH, forming an alkene." },
        { term: "Dehalogenation", meaning: "Removal of two halogen atoms from a vicinal dihalide with zinc, forming an alkene." },
        { term: "Acidic dehydration", meaning: "Removal of water from an alcohol with conc. H₂SO₄, forming an alkene." },
      ],
      points: [
        "Alkyne + H₂, Lindlar's catalyst → cis-alkene; Na/liq. NH₃ → trans-alkene.",
        "R–X + alc. KOH → alkene (I > Br > Cl; 3° > 2° > 1°).",
        "Aqueous KOH → alcohol (substitution) instead.",
        "Vicinal dihalide + Zn → alkene + ZnX₂.",
        "C₂H₅OH + conc. H₂SO₄ (443 K) → C₂H₄ + H₂O.",
      ],
      mistakes: [
        "Don't use aqueous KOH for elimination; it substitutes.",
        "Don't forget Lindlar's catalyst gives cis-alkenes.",
      ],
      examTips: [
        "Alcoholic vs aqueous KOH is a classic trick question.",
        "Mention the stereochemistry (cis/trans) for alkyne reductions.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "alkene-preparation.p-ethene-ways",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Give three methods of preparing ethene, with equations.",
      "modelAnswer": "Dehydration of ethanol by heating with concentrated sulfuric acid at about 443 K: $\\ce{C2H5OH -> CH2=CH2 + H2O}$.\nDehalogenation of 1,2-dibromoethane by heating with zinc dust: $\\ce{BrCH2CH2Br + Zn -> CH2=CH2 + ZnBr2}$.\nPartial hydrogenation of ethyne using Lindlar's catalyst (palladium on charcoal partly poisoned): $\\ce{HC#CH + H2 -> CH2=CH2}$."
    },
    {
      "id": "alkene-preparation.p-saytzeff",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "What is formed when butan-2-ol is heated with concentrated sulfuric acid? Which product is major, and why?",
      "modelAnswer": "The alcohol loses water (dehydration), and the double bond can form on either side of the carbon that carried the OH.\nThe possible products are but-2-ene and but-1-ene.\nBy Saytzeff's rule, the more substituted alkene, but-2-ene, is the major product, because it is the more stable alkene."
    },
    {
      "id": "alkene-preparation.p-case-dehydration",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Alcohols lose water when heated with concentrated sulfuric acid, giving alkenes. When two different alkenes can form, the more substituted one (with more alkyl groups on the C=C carbons) is usually the major product (Saytzeff's rule).",
      "parts": [
        {
          "kind": "mcq",
          "id": "alkene-preparation.p-case-dehydration-1",
          "question": "Ethanol is dehydrated by concentrated $\\ce{H2SO4}$ at about",
          "options": [
            {
              "text": "298 K",
              "feedback": "It needs heating."
            },
            {
              "text": "273 K",
              "feedback": "It needs heating."
            },
            {
              "text": "1000 K",
              "feedback": "About 443 K is enough."
            },
            {
              "text": "443 K",
              "correct": true,
              "feedback": "At lower temperatures, ether forms."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkene-preparation.p-case-dehydration-2",
          "question": "The major product from 2-methylbutan-2-ol is",
          "options": [
            {
              "text": "pentane",
              "feedback": "Dehydration gives an alkene."
            },
            {
              "text": "2-methylbut-1-ene",
              "feedback": "That's the minor product."
            },
            {
              "text": "3-methylbut-1-ene",
              "feedback": "The OH carbon must be in the double bond."
            },
            {
              "text": "2-methylbut-2-ene",
              "correct": true,
              "feedback": "Three alkyl groups on the C=C."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkene-preparation.p-case-dehydration-3",
          "question": "Dehydration of an alcohol is an example of",
          "options": [
            {
              "text": "substitution",
              "feedback": "It's elimination."
            },
            {
              "text": "addition",
              "feedback": "Atoms are removed."
            },
            {
              "text": "oxidation",
              "feedback": "It's elimination."
            },
            {
              "text": "elimination",
              "correct": true,
              "feedback": "H and OH are removed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkene-preparation.p-case-dehydration-4",
          "question": "The more substituted alkene is preferred because it is",
          "options": [
            {
              "text": "aromatic",
              "feedback": "It's more stable through hyperconjugation."
            },
            {
              "text": "less stable",
              "feedback": "It's more stable."
            },
            {
              "text": "more stable",
              "correct": true,
              "feedback": "More hyperconjugation."
            },
            {
              "text": "a gas",
              "feedback": "It's about stability."
            }
          ]
        }
      ]
    },
    {
      "id": "alkene-preparation.p-methylbutanol",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "2-Methylbutan-2-ol is heated with concentrated sulfuric acid. Name the two alkenes that can form and say which is the major product.",
      "modelAnswer": "Water can be lost towards carbon 1 or carbon 3, giving 2-methylbut-1-ene or 2-methylbut-2-ene.\nBy Saytzeff's rule, the more substituted 2-methylbut-2-ene, with three alkyl groups on the double bond, is the major product."
    },
  ],
  // practice-bank:end
};
