import type { Topic } from "../../schema";
import { ar } from "../shared";

export const alkynes: Topic = {
  id: "alkynes",
  title: "Alkynes",
  summary: "The hydrogen on ethyne is acidic enough to be replaced by sodium, something ethane and ethene can't do.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Drop calcium carbide into water: a gas bubbles out. It's ethyne (acetylene), used in welding torches and, illegally, to ripen mangoes.",
        "$\\ce{CaC2 + 2H2O -> C2H2 + Ca(OH)2}$.",
      ],
      question: {
        kind: "mcq",
        id: "alkynes.ethyne",
        question: "What's the structure of ethyne?",
        options: [
          { text: "$\\ce{HC#CH}$: a linear molecule with a triple bond", correct: true, feedback: "Yes. sp carbons, 180°, one σ and two π bonds." },
          { text: "$\\ce{H2C=CH2}$", feedback: "That's ethene (C₂H₄). Ethyne is C₂H₂, with a triple bond." },
          { text: "A ring of two carbons", feedback: "Two carbons can't form a ring. They share a triple bond." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Alkynes have the general formula $\\ce{C_nH_{2n-2}}$. The C≡C bond is 120 pm long and has bond enthalpy 823 kJ mol⁻¹: shorter and stronger than C=C.",
        "They can also be made from vicinal dihalides: alcoholic KOH removes one HX, and sodamide ($\\ce{NaNH2}$) removes the second.",
      ],
    },
    {
      type: "name-it",
      term: "Acidic character of terminal alkynes",
      statement:
        "A hydrogen attached to a triply bonded carbon is weakly acidic, because the sp carbon (50% s-character) is more electronegative and holds the C–H electrons closer. Terminal alkynes react with sodium or sodamide: $\\ce{HC#CH + Na -> HC#C^-Na+ + 1/2 H2}$. Acidity: $\\ce{HC#CH}$ > $\\ce{H2C=CH2}$ > $\\ce{CH3CH3}$.",
    },
    {
      type: "trap",
      messages: ["But-1-yne ($\\ce{HC#C-CH2CH3}$) and but-2-yne ($\\ce{CH3C#CCH3}$) are both alkynes."],
      question: {
        kind: "mcq",
        id: "alkynes.acidic",
        question: "Which reacts with sodium metal to release hydrogen?",
        options: [
          { text: "Only but-1-yne", correct: true, feedback: "Yes. Only it has an H on a triply bonded carbon. But-2-yne's triple bond carries only CH₃ groups." },
          { text: "Both", feedback: "But-2-yne has no H on the sp carbons, so it has no acidic hydrogen." },
          { text: "Only but-2-yne", feedback: "But-2-yne's sp carbons have no H attached." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Additions** happen twice (two π bonds): $\\ce{H2}$, halogens, and HX following Markovnikov's rule, giving a gem-dihalide.",
        "**Water** adds with $\\ce{HgSO4}$/dilute $\\ce{H2SO4}$ at 333 K. **Polymerisation:** passing ethyne through a red-hot iron tube at 873 K joins three molecules into **benzene**.",
      ],
    },
    {
      type: "predict",
      messages: ["Ethyne + water ($\\ce{Hg^2+}$, $\\ce{H+}$, 333 K). The unstable intermediate rearranges."],
      question: {
        kind: "mcq",
        id: "alkynes.hydration",
        question: "What is the final product?",
        options: [
          { text: "Ethanal, $\\ce{CH3CHO}$", correct: true, feedback: "Yes. The enol (vinyl alcohol) rearranges to ethanal. Propyne would give propanone." },
          { text: "Ethanol", feedback: "Not an alcohol: the intermediate enol rearranges to a carbonyl compound." },
          { text: "Ethane-1,2-diol", feedback: "Only one water adds; the result rearranges to ethanal." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Give the products: (a) ethyne + excess HBr; (b) propyne + water ($\\ce{Hg^2+}$, $\\ce{H+}$, 333 K); (c) ethyne passed through a red-hot iron tube.",
      steps: [
        "(a) HBr adds twice. Markovnikov's rule puts the second Br on the carbon already holding Br: $\\ce{CH#CH -> CH2=CHBr -> CH3CHBr2}$, **1,1-dibromoethane** (a gem-dihalide).",
        "(b) Water adds by Markovnikov's rule, giving an enol, $\\ce{CH3C(OH)=CH2}$, which rearranges to a ketone: **propanone**, $\\ce{CH3COCH3}$.",
        "(c) Three ethyne molecules join in a ring: **benzene**.",
      ],
      answer: "(a) 1,1-Dibromoethane; (b) propanone; (c) benzene.",
    },
    {
      type: "explain-it",
      id: "alkynes.explain-acidity",
      prompt: "Explain why ethyne is more acidic than ethene and ethane.",
      modelAnswer:
        "In ethyne the carbon is sp hybridised (50% s-character), in ethene sp² (33%) and in ethane sp³ (25%). More s-character means the carbon holds electrons closer to its nucleus, making it more electronegative. So the C–H bond electrons are pulled towards carbon in ethyne, H is released more easily as H⁺, and the resulting anion is more stable. Acidity: HC≡CH > H₂C=CH₂ > CH₃–CH₃.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "alkynes.exam-carbide",
          question: "Write the equation for the preparation of ethyne from calcium carbide.",
          modelAnswer: "$\\ce{CaC2 + 2H2O -> C2H2 + Ca(OH)2}$.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "alkynes.exam-ar-acidic",
          question:
            "**Assertion (A):** Ethyne reacts with sodium to liberate hydrogen.\n**Reason (R):** The hydrogen in ethyne is attached to an sp-hybridised carbon, which is highly electronegative.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "alkynes.exam-benzene",
          question: "How is benzene obtained from ethyne? Give the conditions.",
          modelAnswer: "By cyclic polymerisation: passing ethyne through a red-hot iron tube at 873 K: 3 HC≡CH → C₆H₆.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "alkynes.exam-propyne",
          question: "Hydration of propyne ($\\ce{CH3C#CH}$) with $\\ce{HgSO4}$/$\\ce{H2SO4}$ gives:",
          options: [
            { text: "Propanone", correct: true, feedback: "Yes. Markovnikov addition puts OH on the middle carbon; the enol rearranges to a ketone." },
            { text: "Propanal", feedback: "Markovnikov addition gives the ketone, not the aldehyde." },
            { text: "Propan-1-ol", feedback: "The enol rearranges to a carbonyl compound, not an alcohol." },
            { text: "Propan-2-ol", feedback: "The product is a ketone, after keto–enol rearrangement." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Alkynes", meaning: "Unsaturated hydrocarbons with a C≡C triple bond; CₙH₂ₙ₋₂." },
        { term: "Terminal alkyne", meaning: "Alkyne with H on a triply bonded carbon (–C≡C–H); has an acidic hydrogen." },
      ],
      points: [
        "C≡C: one σ + two π; 120 pm; 823 kJ mol⁻¹; sp carbons, linear (180°).",
        "CaC₂ + 2H₂O → C₂H₂ + Ca(OH)₂.",
        "Vicinal dihalide + alc. KOH, then NaNH₂ → alkyne.",
        "Acidity: HC≡CH > H₂C=CH₂ > CH₃CH₃; but-2-yne has no acidic H.",
        "Hydration (HgSO₄/H₂SO₄, 333 K): ethyne → ethanal; propyne → propanone.",
        "3 HC≡CH → C₆H₆ (red-hot Fe tube, 873 K).",
      ],
      mistakes: [
        "Don't expect internal alkynes to react with sodium.",
        "Don't forget alkynes add twice.",
      ],
      examTips: [
        "Additions to alkynes happen in two steps (two π bonds).",
        "Only terminal alkynes react with Na / NaNH₂.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "alkynes.p-silver",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which gives a white precipitate with ammoniacal silver nitrate?",
      "options": [
        {
          "text": "But-2-yne",
          "feedback": "It has no terminal hydrogen."
        },
        {
          "text": "Propene",
          "feedback": "Alkenes don't react."
        },
        {
          "text": "Propane",
          "feedback": "Alkanes don't react."
        },
        {
          "text": "Propyne",
          "correct": true,
          "feedback": "It has a hydrogen on a triple-bonded carbon."
        }
      ]
    },
    {
      "id": "alkynes.p-ar-linear",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Ethyne is a linear molecule.\n**Reason (R):** Both carbon atoms in ethyne are sp hybridised.",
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
      "id": "alkynes.p-acidic",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why is ethyne weakly acidic, while ethene and ethane are not?",
      "modelAnswer": "In ethyne, carbon is sp hybridised with 50% s character, so it holds the C–H bonding electrons closer and is more electronegative.\nThis makes the hydrogen easier to lose as $\\ce{H+}$; the sp² and sp³ carbons of ethene and ethane have less s character, so they don't give up hydrogen."
    },
    {
      "id": "alkynes.p-carbide",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe two ways to prepare ethyne, with equations.",
      "modelAnswer": "Water is dripped onto calcium carbide, which gives ethyne and calcium hydroxide: $\\ce{CaC2 + 2H2O -> HC#CH + Ca(OH)2}$.\nCalcium carbide itself is made by heating quicklime with coke at a high temperature: $\\ce{CaO + 3C -> CaC2 + CO}$.\nEthyne can also be made from 1,2-dibromoethane by removing two HBr molecules with a strong base such as sodium amide."
    },
    {
      "id": "alkynes.p-case-carbide",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Ethyne (acetylene) is made by adding water to calcium carbide, $\\ce{CaC2}$. It burns in oxygen with a very hot flame (about 3000 °C), used to weld and cut metals.",
      "parts": [
        {
          "kind": "mcq",
          "id": "alkynes.p-case-carbide-1",
          "question": "The equation for making ethyne is",
          "options": [
            {
              "text": "$\\ce{CaC2 + H2 -> C2H2 + Ca}$",
              "feedback": "Water, not hydrogen, is used."
            },
            {
              "text": "$\\ce{CaC2 + 2H2O -> C2H2 + Ca(OH)2}$",
              "correct": true,
              "feedback": "Calcium hydroxide is the other product."
            },
            {
              "text": "$\\ce{CaC2 + H2O -> C2H4 + CaO}$",
              "feedback": "Ethyne, not ethene, forms."
            },
            {
              "text": "$\\ce{CaCO3 + H2O -> C2H2}$",
              "feedback": "Calcium carbide is needed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkynes.p-case-carbide-2",
          "question": "Each carbon in ethyne is bonded by",
          "options": [
            {
              "text": "three σ bonds",
              "feedback": "Only one is σ."
            },
            {
              "text": "one π bond",
              "feedback": "There are two π bonds."
            },
            {
              "text": "one σ bond and two π bonds to the other carbon",
              "correct": true,
              "feedback": "A triple bond."
            },
            {
              "text": "two σ bonds",
              "feedback": "One σ and two π."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkynes.p-case-carbide-3",
          "question": "The oxy-acetylene flame is used for",
          "options": [
            {
              "text": "cooking",
              "feedback": "It's far too hot."
            },
            {
              "text": "welding and cutting metals",
              "correct": true,
              "feedback": "It's very hot."
            },
            {
              "text": "refrigeration",
              "feedback": "It's for welding."
            },
            {
              "text": "lighting rooms",
              "feedback": "It's for welding."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkynes.p-case-carbide-4",
          "question": "The C≡C bond length (120 pm) compared with C=C (134 pm) is",
          "options": [
            {
              "text": "the same",
              "feedback": "120 < 134."
            },
            {
              "text": "longer",
              "feedback": "Triple bonds are shortest."
            },
            {
              "text": "unknown",
              "feedback": "It's shorter."
            },
            {
              "text": "shorter",
              "correct": true,
              "feedback": "More bonds pull the atoms closer."
            }
          ]
        }
      ]
    },
    {
      "id": "alkynes.p-lindlar",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "But-2-yne is reduced with hydrogen over Lindlar's catalyst. The product is",
      "options": [
        {
          "text": "but-1-ene",
          "feedback": "The double bond stays at C2."
        },
        {
          "text": "butane",
          "feedback": "Lindlar's catalyst stops at the alkene."
        },
        {
          "text": "trans-but-2-ene",
          "feedback": "That's from Na in liquid ammonia."
        },
        {
          "text": "cis-but-2-ene",
          "correct": true,
          "feedback": "Both H atoms add from the same side."
        }
      ]
    },
    {
      "id": "alkynes.p-ar-but2yne",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** But-2-yne does not give hydrogen with sodium metal.\n**Reason (R):** But-2-yne has no hydrogen atom on a triple-bonded carbon.",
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
      "id": "alkynes.p-two-reductions",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What are the products when but-2-yne is reduced (i) with hydrogen over Lindlar's catalyst and (ii) with sodium in liquid ammonia?",
      "modelAnswer": "(i) Over Lindlar's catalyst, both hydrogens add from the same side, giving cis-but-2-ene.\n(ii) With sodium in liquid ammonia, the hydrogens add from opposite sides, giving trans-but-2-ene."
    },
    {
      "id": "alkynes.p-acidity",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Show with equations that ethyne is acidic. Why doesn't but-2-yne show these reactions?",
      "modelAnswer": "Ethyne reacts with sodium to give sodium ethynide and hydrogen: $\\ce{2HC#CH + 2Na -> 2HC#CNa + H2}$.\nWith ammoniacal silver nitrate, a terminal alkyne gives a white precipitate of silver ethynide, $\\ce{AgC#CAg}$ from ethyne.\nBut-2-yne has methyl groups at both ends of the triple bond and no hydrogen on an sp carbon, so it can't lose a proton in these reactions."
    },
    {
      "id": "alkynes.p-case-propyne",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Propyne, $\\ce{CH3C#CH}$, adds water in the presence of dilute sulfuric acid and mercury(II) sulfate. The first product is an enol, which rearranges to a carbonyl compound.",
      "parts": [
        {
          "kind": "mcq",
          "id": "alkynes.p-case-propyne-1",
          "question": "Water adds to propyne according to",
          "options": [
            {
              "text": "the peroxide effect",
              "feedback": "That's for HBr."
            },
            {
              "text": "Saytzeff's rule",
              "feedback": "That's for elimination."
            },
            {
              "text": "Hückel's rule",
              "feedback": "That's for aromaticity."
            },
            {
              "text": "Markovnikov's rule",
              "correct": true,
              "feedback": "OH goes to the more substituted carbon."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkynes.p-case-propyne-2",
          "question": "The final product is",
          "options": [
            {
              "text": "propene",
              "feedback": "Water adds."
            },
            {
              "text": "propanal",
              "feedback": "OH goes to the middle carbon."
            },
            {
              "text": "propan-1-ol",
              "feedback": "The enol rearranges to a ketone."
            },
            {
              "text": "propanone",
              "correct": true,
              "feedback": "The enol CH₃C(OH)=CH₂ rearranges."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkynes.p-case-propyne-3",
          "question": "The role of $\\ce{HgSO4}$ is",
          "options": [
            {
              "text": "oxidising agent",
              "feedback": "It's a catalyst."
            },
            {
              "text": "catalyst",
              "correct": true,
              "feedback": "It speeds up the addition."
            },
            {
              "text": "drying agent",
              "feedback": "It's a catalyst."
            },
            {
              "text": "reactant",
              "feedback": "It isn't used up."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alkynes.p-case-propyne-4",
          "question": "Propyne and propanone differ in that propanone",
          "options": [
            {
              "text": "has fewer carbons",
              "feedback": "Both have three."
            },
            {
              "text": "is a hydrocarbon",
              "feedback": "It contains oxygen."
            },
            {
              "text": "contains a C=O group",
              "correct": true,
              "feedback": "It's a ketone."
            },
            {
              "text": "has a triple bond",
              "feedback": "That's propyne."
            }
          ]
        }
      ]
    },
    {
      "id": "alkynes.p-ethyne-acid-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Describe the bonding in ethyne. (b) Why is its hydrogen acidic? (c) Write two reactions that show this. (d) How could you tell propyne from but-2-yne?",
      "modelAnswer": "(a) Each carbon in ethyne is sp hybridised, forming a σ bond to hydrogen and a σ bond to the other carbon, and two π bonds from the unhybridised p orbitals; the molecule is linear.\n(b) The sp carbon has 50% s character, so it is more electronegative and holds the C–H electrons closely, letting the hydrogen leave as a proton.\n(c) Ethyne reacts with sodium amide to give sodium ethynide and ammonia: $\\ce{HC#CH + NaNH2 -> HC#CNa + NH3}$.\nIt also gives a white precipitate of silver ethynide with ammoniacal silver nitrate.\n(d) Propyne has a terminal hydrogen and gives a white precipitate with ammoniacal silver nitrate, but but-2-yne gives none."
    },
    {
      "id": "alkynes.p-acid-order",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The order of acidity is",
      "options": [
        {
          "text": "They are all equal",
          "feedback": "They differ."
        },
        {
          "text": "$\\ce{CH3CH3}$ > $\\ce{CH2=CH2}$ > $\\ce{HC#CH}$",
          "feedback": "That's reversed."
        },
        {
          "text": "$\\ce{CH2=CH2}$ > $\\ce{HC#CH}$ > $\\ce{CH3CH3}$",
          "feedback": "Ethyne is the most acidic."
        },
        {
          "text": "$\\ce{HC#CH}$ > $\\ce{CH2=CH2}$ > $\\ce{CH3CH3}$",
          "correct": true,
          "feedback": "s character: 50% > 33% > 25%."
        }
      ]
    },
    {
      "id": "alkynes.p-ar-sp3",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Ethyne is more acidic than ethene.\n**Reason (R):** The carbon atoms in ethyne are sp³ hybridised.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: they are sp hybridised, with 50% s character."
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
      "id": "alkynes.p-to-propyne",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "How would you convert ethyne into propyne? Write the equations.",
      "modelAnswer": "First, ethyne is treated with sodium amide in liquid ammonia to give sodium ethynide: $\\ce{HC#CH + NaNH2 -> HC#CNa + NH3}$.\nThe ethynide ion then reacts with iodomethane, adding a methyl group to give propyne: $\\ce{HC#CNa + CH3I -> HC#CCH3 + NaI}$."
    },
    {
      "id": "alkynes.p-pent2yne",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Pent-2-yne is reduced (i) with $\\ce{H2}$ over Lindlar's catalyst and (ii) with sodium in liquid ammonia. Name and describe the products. What happens with $\\ce{H2}$ over platinum?",
      "modelAnswer": "(i) Lindlar's catalyst adds both hydrogens from the same side, giving cis-pent-2-ene, with both alkyl groups on one side.\n(ii) Sodium in liquid ammonia adds the hydrogens from opposite sides, giving trans-pent-2-ene.\nWith hydrogen over platinum, the reduction doesn't stop at the alkene, and pentane is formed."
    },
    {
      "id": "alkynes.p-from-carbide",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Starting from calcium carbide, how would you prepare: (a) ethyne, (b) ethene, (c) ethane, (d) 1,1,2,2-tetrabromoethane, (e) benzene? Give the reagents for each step.",
      "modelAnswer": "(a) Ethyne: add water to calcium carbide, $\\ce{CaC2 + 2H2O -> HC#CH + Ca(OH)2}$.\n(b) Ethene: reduce ethyne with one mole of hydrogen over Lindlar's catalyst.\n(c) Ethane: reduce ethyne (or ethene) fully with hydrogen over nickel or platinum.\n(d) 1,1,2,2-Tetrabromoethane: add two moles of bromine to ethyne, $\\ce{HC#CH + 2Br2 -> Br2CHCHBr2}$.\n(e) Benzene: pass ethyne through a red-hot iron tube at about 873 K, where three molecules join into a ring."
    },
  ],
  // practice-bank:end
};
