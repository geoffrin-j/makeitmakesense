import type { Topic } from "../../schema";
import { ar } from "../shared";

export const carbonylRedox: Topic = {
  id: "carbonyl-redox",
  title: "Reduction and oxidation: Tollens' and Fehling's tests",
  summary: "Aldehydes are easily oxidised, so they turn Tollens' reagent into a silver mirror; ketones don't. Methyl ketones give a yellow iodoform precipitate. And C=O can be reduced all the way to CH₂.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["Warm a few drops of ethanal with Tollens' reagent in a clean test tube: a shiny silver mirror forms on the glass. Propanone gives nothing."],
      question: {
        kind: "mcq",
        id: "carbonyl-redox.mirror",
        question: "Why does only the aldehyde give a mirror?",
        options: [
          {
            text: "The aldehyde's C–H on the carbonyl is easily oxidised, so it reduces Ag⁺ to silver metal",
            correct: true,
            feedback: "Yes. Ketones would need a C–C bond broken, which mild oxidants can't do.",
          },
          { text: "Propanone is a reducing agent but too slow", feedback: "Ketones aren't oxidised by mild reagents at all." },
          { text: "Silver only reacts with gases", feedback: "The reagent is a solution; the aldehyde reduces it." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Reduction to alcohols**: NaBH₄, LiAlH₄ or catalytic hydrogenation reduce aldehydes to **primary** and ketones to **secondary** alcohols.",
        "**Reduction to hydrocarbons**: the C=O becomes CH₂. **Clemmensen reduction**: zinc amalgam + concentrated HCl. **Wolff–Kishner reduction**: hydrazine (forming the hydrazone), then heat with KOH or sodium ethoxide in a high-boiling solvent such as ethylene glycol.",
      ],
    },
    {
      type: "name-it",
      term: "Tollens' and Fehling's tests",
      statement:
        "**Tollens' test**: warm the compound with freshly prepared **ammoniacal silver nitrate** (Tollens' reagent). Aldehydes are oxidised to carboxylate ions and a **silver mirror** forms: $\\ce{RCHO + 2[Ag(NH3)2]+ + 3OH-}$ $\\ce{-> RCOO- + 2Ag}$ $\\ce{+ 2H2O + 4NH3}$. **Fehling's test**: Fehling A (aqueous CuSO₄) and Fehling B (alkaline sodium potassium tartrate, Rochelle salt) are mixed; on heating with an aldehyde, a **reddish-brown precipitate of Cu₂O** forms. **Aromatic aldehydes do not respond to Fehling's test.** Ketones respond to neither test.",
    },
    {
      type: "predict",
      messages: ["Benzaldehyde is tested with both reagents."],
      question: {
        kind: "mcq",
        id: "carbonyl-redox.benz",
        question: "What do you see?",
        options: [
          { text: "A silver mirror with Tollens', but no red precipitate with Fehling's", correct: true, feedback: "Yes. Aromatic aldehydes don't reduce Fehling's solution." },
          { text: "Both tests positive", feedback: "Aromatic aldehydes fail Fehling's test." },
          { text: "Both tests negative", feedback: "It's an aldehyde, so Tollens' is positive." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Ketones are oxidised only under vigorous conditions (strong oxidants, high temperature), with **C–C bond cleavage** to a mixture of acids with fewer carbons.",
        "**Haloform reaction**: aldehydes and ketones with at least one **methyl group next to C=O** (CH₃CO–, methyl ketones, and ethanal) react with sodium hypohalite (NaOX). The methyl group becomes a haloform, CHX₃, and the rest becomes a carboxylate. With sodium hypoiodite, the **yellow precipitate of iodoform (CHI₃)** is a test for CH₃CO– groups (and for CH₃CH(OH)– groups, which are oxidised to CH₃CO– first). The C=C bond, if present, is not attacked.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"Pentan-3-one gives the iodoform test because it is a ketone.\""],
      question: {
        kind: "mcq",
        id: "carbonyl-redox.iodoform",
        question: "Is that right?",
        options: [
          {
            text: "No: it has ethyl groups on both sides of C=O, not a CH₃CO– group",
            correct: true,
            feedback: "Yes. Pentan-2-one (CH₃COCH₂CH₂CH₃) would give the test.",
          },
          { text: "Yes: all ketones do", feedback: "Only methyl ketones (and ethanal)." },
          { text: "No: ketones never give it", feedback: "Methyl ketones do." },
        ],
      },
    },
    {
      type: "worked",
      problem: "How would you distinguish (a) propanal from propanone; (b) pentan-2-one from pentan-3-one; (c) ethanal from benzaldehyde?",
      steps: [
        "(a) Tollens' test: propanal gives a silver mirror; propanone doesn't. (Fehling's also works.)",
        "(b) Iodoform test (I₂ + NaOH): pentan-2-one (CH₃CO–) gives a yellow precipitate of CHI₃; pentan-3-one doesn't.",
        "(c) Fehling's test: ethanal gives a reddish-brown precipitate; benzaldehyde doesn't. (Iodoform also works: ethanal positive.)",
      ],
      answer: "Tollens'; iodoform; Fehling's.",
    },
    {
      type: "visual",
      visual: "carbonyl-tests",
      caption: "Choose a compound and a test reagent. Predict the result before you look.",
    },
    {
      type: "explain-it",
      id: "carbonyl-redox.explain",
      prompt: "Describe Tollens' test and Fehling's test. Which compounds give a positive result with each? Name two reactions that reduce C=O to CH₂.",
      modelAnswer:
        "In Tollens' test the compound is warmed with freshly prepared ammoniacal silver nitrate solution; aldehydes, both aliphatic and aromatic, are oxidised to carboxylate ions and silver ions are reduced to metallic silver, which forms a bright silver mirror on the tube. In Fehling's test, Fehling solution A (aqueous copper sulphate) and Fehling solution B (alkaline sodium potassium tartrate) are mixed and heated with the compound; aliphatic aldehydes reduce Cu²⁺ to a reddish-brown precipitate of Cu₂O, but aromatic aldehydes do not respond. Ketones give neither test. The carbonyl group can be reduced to CH₂ by Clemmensen reduction, using zinc amalgam and concentrated HCl, or by Wolff–Kishner reduction, using hydrazine followed by heating with KOH in ethylene glycol.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "carbonyl-redox.exam-clemmensen",
          question: "Name the reagents used in Clemmensen reduction.",
          modelAnswer: "Zinc amalgam and concentrated hydrochloric acid.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "carbonyl-redox.exam-ar",
          question:
            "**Assertion (A):** Propanone gives a yellow precipitate with iodine and sodium hydroxide.\n**Reason (R):** Propanone contains a CH₃CO– group.",
          options: ar(0, [
            "Correct.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "carbonyl-redox.exam-ketone-ox",
          question: "Why are ketones not oxidised by Tollens' reagent, and what happens with strong oxidising agents?",
          modelAnswer: "Ketones have no hydrogen on the carbonyl carbon, so oxidising them would require breaking a C–C bond, which mild oxidants like Tollens' reagent cannot do.\nWith strong oxidants at high temperature, C–C bonds next to the C=O break, giving a mixture of carboxylic acids with fewer carbon atoms.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "carbonyl-redox.exam-iodoform",
          question: "Which compound does NOT give the iodoform test?",
          options: [
            { text: "Propan-1-ol", correct: true, feedback: "It has no CH₃CH(OH)– or CH₃CO– group." },
            { text: "Ethanol", feedback: "CH₃CH₂OH is oxidised to CH₃CHO: positive." },
            { text: "Propan-2-ol", feedback: "CH₃CH(OH)– group: positive." },
            { text: "Acetophenone", feedback: "C₆H₅COCH₃: positive." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Clemmensen reduction", meaning: "C=O → CH₂ with Zn–Hg and conc. HCl." },
        { term: "Wolff–Kishner reduction", meaning: "C=O → CH₂ via the hydrazone, then KOH/ethylene glycol on heating." },
        { term: "Haloform reaction", meaning: "CH₃CO– compounds + NaOX → CHX₃ + carboxylate; iodoform (yellow) test." },
      ],
      points: [
        "NaBH₄/LiAlH₄/H₂: aldehyde → 1° alcohol; ketone → 2° alcohol.",
        "Tollens' (ammoniacal AgNO₃): silver mirror with all aldehydes.",
        "Fehling's (CuSO₄ + alkaline Rochelle salt): red-brown Cu₂O with aliphatic aldehydes only.",
        "Ketones: no Tollens'/Fehling's; vigorous oxidation cleaves C–C.",
        "Iodoform: CH₃CO– (methyl ketones, ethanal) and CH₃CH(OH)– (ethanol, 2-ols).",
      ],
      mistakes: ["Benzaldehyde fails Fehling's test.", "Iodoform needs CH₃CO– or CH₃CH(OH)–, not just any ketone."],
      examTips: ["For 'distinguish', give the reagent, the positive observation and which compound gives it."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "carbonyl-redox.p-tollens",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Tollens' reagent is",
      "options": [
        {
          "text": "I₂ in NaOH",
          "feedback": "That's the iodoform test."
        },
        {
          "text": "ammoniacal silver nitrate",
          "correct": true,
          "feedback": "[Ag(NH₃)₂]⁺."
        },
        {
          "text": "alkaline copper sulphate with Rochelle salt",
          "feedback": "That's Fehling's."
        },
        {
          "text": "conc. HCl + ZnCl₂",
          "feedback": "That's Lucas reagent."
        }
      ]
    },
    {
      "id": "carbonyl-redox.p-ar-ketone-tollens",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Ketones do not give Tollens' test.\n**Reason (R):** Ketones have no hydrogen attached to the carbonyl carbon and resist mild oxidation.",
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
      "id": "carbonyl-redox.p-distinguish-iod",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How would you distinguish between propanal and propanone using one chemical test?",
      "modelAnswer": "Warm each with Tollens' reagent (or Fehling's solution).\nPropanal gives a silver mirror (or red-brown precipitate); propanone gives no change."
    },
    {
      "id": "carbonyl-redox.p-case-unknown",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A compound X, C₃H₆O, gives an orange precipitate with 2,4-DNP. It does not give a silver mirror with Tollens' reagent, but gives a yellow precipitate when warmed with iodine and NaOH.",
      "parts": [
        {
          "kind": "mcq",
          "id": "carbonyl-redox.p-case-unknown-1",
          "question": "The 2,4-DNP result shows X contains",
          "options": [
            {
              "text": "a carboxyl group",
              "feedback": "Acids don't react."
            },
            {
              "text": "an –OH group",
              "feedback": "2,4-DNP reacts with C=O."
            },
            {
              "text": "a C=C bond",
              "feedback": "No."
            },
            {
              "text": "a carbonyl group",
              "correct": true,
              "feedback": "Aldehyde or ketone."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carbonyl-redox.p-case-unknown-2",
          "question": "The Tollens' result shows X is",
          "options": [
            {
              "text": "an alcohol",
              "feedback": "It has C=O."
            },
            {
              "text": "a ketone",
              "correct": true,
              "feedback": "Not easily oxidised."
            },
            {
              "text": "an acid",
              "feedback": "It reacted with 2,4-DNP."
            },
            {
              "text": "an aldehyde",
              "feedback": "Aldehydes give a mirror."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carbonyl-redox.p-case-unknown-3",
          "question": "The yellow precipitate is",
          "options": [
            {
              "text": "silver iodide",
              "feedback": "No silver present."
            },
            {
              "text": "Cu₂O",
              "feedback": "That's Fehling's."
            },
            {
              "text": "iodine",
              "feedback": "It's CHI₃."
            },
            {
              "text": "iodoform, CHI₃",
              "correct": true,
              "feedback": "From a CH₃CO– group."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carbonyl-redox.p-case-unknown-4",
          "question": "X is",
          "options": [
            {
              "text": "methoxyethene",
              "feedback": "No C=O."
            },
            {
              "text": "propanal",
              "feedback": "Would give a mirror."
            },
            {
              "text": "propanone",
              "correct": true,
              "feedback": "CH₃COCH₃."
            },
            {
              "text": "prop-2-en-1-ol",
              "feedback": "No C=O."
            }
          ]
        }
      ]
    },
    {
      "id": "carbonyl-redox.p-tests-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe Tollens' test, Fehling's test and the iodoform test. State which compounds give each, with examples.",
      "modelAnswer": "Tollens' test: warming with ammoniacal silver nitrate gives a silver mirror with aldehydes, aliphatic and aromatic, e.g. ethanal and benzaldehyde.\nFehling's test: heating with Fehling's solution (CuSO₄ plus alkaline Rochelle salt) gives a reddish-brown precipitate of Cu₂O with aliphatic aldehydes such as ethanal, but not with aromatic aldehydes.\nKetones give neither Tollens' nor Fehling's test.\nIodoform test: warming with iodine and NaOH gives a yellow precipitate of CHI₃ with compounds containing CH₃CO– or CH₃CH(OH)–.\nFor example, ethanal, propanone, acetophenone and ethanol give it, but propanal and pentan-3-one do not."
    },
    {
      "id": "carbonyl-redox.p-wolff",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Propanone can be converted to propane by",
      "options": [
        {
          "text": "aldol condensation",
          "feedback": "That joins molecules."
        },
        {
          "text": "Tollens' reagent",
          "feedback": "That's an oxidant."
        },
        {
          "text": "Wolff–Kishner reduction",
          "correct": true,
          "feedback": "C=O → CH₂."
        },
        {
          "text": "NaBH₄",
          "feedback": "That gives propan-2-ol."
        }
      ]
    },
    {
      "id": "carbonyl-redox.p-ar-fehling",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Benzaldehyde does not reduce Fehling's solution.\n**Reason (R):** Benzaldehyde is a ketone.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: it's an aldehyde."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true (aromatic aldehydes fail Fehling's); R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "carbonyl-redox.p-clemmensen-wk",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "How can the C=O group of a ketone be reduced to CH₂? Give both methods with conditions.",
      "modelAnswer": "Clemmensen reduction uses zinc amalgam and concentrated hydrochloric acid.\nWolff–Kishner reduction first converts the ketone into its hydrazone with hydrazine.\nThe hydrazone is then heated with KOH (or sodium ethoxide) in a high-boiling solvent such as ethylene glycol, giving the CH₂ compound."
    },
    {
      "id": "carbonyl-redox.p-case-iodoform",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "The iodoform test is used to detect CH₃CO– and CH₃CH(OH)– groups. Five compounds are tested: ethanol, propan-1-ol, ethanal, butan-2-one, pentan-3-one.",
      "parts": [
        {
          "kind": "mcq",
          "id": "carbonyl-redox.p-case-iodoform-1",
          "question": "Which pair are both positive?",
          "options": [
            {
              "text": "Ethanol and pentan-3-one",
              "feedback": "Pentan-3-one is negative."
            },
            {
              "text": "Propan-1-ol and ethanal",
              "feedback": "Propan-1-ol is negative."
            },
            {
              "text": "Ethanol and butan-2-one",
              "correct": true,
              "feedback": "CH₃CH(OH)– and CH₃CO–."
            },
            {
              "text": "Propan-1-ol and pentan-3-one",
              "feedback": "Both negative."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carbonyl-redox.p-case-iodoform-2",
          "question": "Ethanal gives the test because it has",
          "options": [
            {
              "text": "an –OH group",
              "feedback": "No –OH."
            },
            {
              "text": "a CH₃CO– group",
              "correct": true,
              "feedback": "The only aldehyde that does."
            },
            {
              "text": "two methyl groups",
              "feedback": "One."
            },
            {
              "text": "a ring",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carbonyl-redox.p-case-iodoform-3",
          "question": "The precipitate is",
          "options": [
            {
              "text": "red Cu₂O",
              "feedback": "No."
            },
            {
              "text": "white AgI",
              "feedback": "No."
            },
            {
              "text": "yellow CHI₃",
              "correct": true,
              "feedback": "Iodoform."
            },
            {
              "text": "orange 2,4-DNP derivative",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carbonyl-redox.p-case-iodoform-4",
          "question": "Ethanol gives the test because the reagent first",
          "options": [
            {
              "text": "esterifies it",
              "feedback": "No."
            },
            {
              "text": "reduces it",
              "feedback": "Oxidises."
            },
            {
              "text": "oxidises it to ethanal",
              "correct": true,
              "feedback": "Which has CH₃CO–."
            },
            {
              "text": "dehydrates it",
              "feedback": "No."
            }
          ]
        }
      ]
    },
    {
      "id": "carbonyl-redox.p-ox-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Compare the oxidation of aldehydes and ketones. Explain how Tollens' and Fehling's reagents distinguish them, and why ketones need vigorous conditions.",
      "modelAnswer": "Aldehydes have a hydrogen on the carbonyl carbon and are easily oxidised to carboxylic acids, even by mild oxidising agents.\nWith Tollens' reagent, aldehydes give a silver mirror as Ag⁺ is reduced to silver.\nWith Fehling's solution, aliphatic aldehydes give a reddish-brown precipitate of Cu₂O; aromatic aldehydes don't.\nKetones have no hydrogen on the carbonyl carbon, so they give neither test.\nThey are oxidised only by strong oxidants at high temperature, which break a C–C bond next to the C=O and give a mixture of acids with fewer carbons."
    },
    {
      "id": "carbonyl-redox.p-fehling-neg",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which aldehyde does NOT give Fehling's test?",
      "options": [
        {
          "text": "Methanal",
          "feedback": "Positive."
        },
        {
          "text": "Propanal",
          "feedback": "Positive."
        },
        {
          "text": "Benzaldehyde",
          "correct": true,
          "feedback": "Aromatic aldehydes don't."
        },
        {
          "text": "Ethanal",
          "feedback": "Positive."
        }
      ]
    },
    {
      "id": "carbonyl-redox.p-identify",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A compound C₄H₈O gives a 2,4-DNP derivative and a positive iodoform test, but does not reduce Tollens' reagent. Identify it and explain each result.",
      "modelAnswer": "A 2,4-DNP derivative shows a carbonyl group, and failing Tollens' test shows it is a ketone, not an aldehyde.\nA positive iodoform test shows a CH₃CO– group.\nThe only C₄ methyl ketone is butanone, CH₃COCH₂CH₃."
    },
    {
      "id": "carbonyl-redox.p-case-identify",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Compounds P, Q and R each have formula C₅H₁₀O. All give 2,4-DNP derivatives. P gives a silver mirror; Q gives a yellow precipitate with I₂/NaOH; R gives neither.",
      "parts": [
        {
          "kind": "mcq",
          "id": "carbonyl-redox.p-case-identify-1",
          "question": "P is an",
          "options": [
            {
              "text": "alcohol",
              "feedback": "It has C=O."
            },
            {
              "text": "acid",
              "feedback": "Acids don't react with 2,4-DNP."
            },
            {
              "text": "aldehyde, e.g. pentanal",
              "correct": true,
              "feedback": "Silver mirror."
            },
            {
              "text": "ketone",
              "feedback": "Ketones don't give mirrors."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carbonyl-redox.p-case-identify-2",
          "question": "Q is",
          "options": [
            {
              "text": "pentan-2-one",
              "correct": true,
              "feedback": "Methyl ketone."
            },
            {
              "text": "pentan-2-ol",
              "feedback": "No C=O."
            },
            {
              "text": "pentan-3-one",
              "feedback": "No CH₃CO–."
            },
            {
              "text": "pentanal",
              "feedback": "Would give a mirror."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carbonyl-redox.p-case-identify-3",
          "question": "R is",
          "options": [
            {
              "text": "pentanal",
              "feedback": "That's an aldehyde."
            },
            {
              "text": "3-methylbutanal",
              "feedback": "Aldehyde: gives a mirror."
            },
            {
              "text": "pentan-2-one",
              "feedback": "That's Q."
            },
            {
              "text": "pentan-3-one",
              "correct": true,
              "feedback": "Ketone without CH₃CO–."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carbonyl-redox.p-case-identify-4",
          "question": "Q with I₂/NaOH also forms",
          "options": [
            {
              "text": "ethanoic acid",
              "feedback": "No."
            },
            {
              "text": "sodium pentanoate",
              "feedback": "The CH₃ is lost as CHI₃."
            },
            {
              "text": "butanal",
              "feedback": "No."
            },
            {
              "text": "sodium butanoate",
              "correct": true,
              "feedback": "The rest of the molecule becomes the carboxylate."
            }
          ]
        }
      ]
    },
    {
      "id": "carbonyl-redox.p-distinguish-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Give one chemical test each to distinguish: (a) ethanal and propanone; (b) benzaldehyde and acetophenone; (c) pentan-2-one and pentan-3-one; (d) phenol and benzoic acid; (e) ethanal and benzaldehyde.",
      "modelAnswer": "(a) Tollens' reagent: ethanal gives a silver mirror; propanone does not.\n(b) Tollens' reagent: benzaldehyde gives a silver mirror; acetophenone does not (acetophenone gives iodoform instead).\n(c) Iodoform test: pentan-2-one gives a yellow precipitate of CHI₃; pentan-3-one does not.\n(d) NaHCO₃: benzoic acid gives effervescence of CO₂; phenol does not.\n(e) Fehling's solution: ethanal gives a reddish-brown precipitate; benzaldehyde does not."
    },
  ],
  // practice-bank:end
};
