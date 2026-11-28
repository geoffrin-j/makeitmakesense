import type { Topic } from "../../schema";
import { ar } from "../shared";

export const nucleophilicAddition: Topic = {
  id: "nucleophilic-addition",
  title: "Nucleophilic addition",
  summary: "Nucleophiles add across C=O: HCN, sodium bisulphite, Grignard reagents, alcohols, and ammonia derivatives that make crystalline oximes and hydrazones. Aldehydes react faster than ketones.",
  minutes: 20,
  screens: [
    {
      type: "hook",
      messages: ["Ethanal reacts readily with HCN; propanone reacts more slowly; benzaldehyde more slowly still than ethanal."],
      question: {
        kind: "mcq",
        id: "nucleophilic-addition.rate",
        question: "Why are aldehydes generally more reactive than ketones towards nucleophiles?",
        options: [
          {
            text: "Ketones have two electron-releasing alkyl groups that crowd the carbonyl carbon and reduce its positive charge",
            correct: true,
            feedback: "Yes. Both steric and electronic effects favour aldehydes.",
          },
          { text: "Ketones have no C=O", feedback: "They do; it's just less reactive." },
          { text: "Aldehydes are heavier", feedback: "Mass isn't the reason." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Mechanism of nucleophilic addition",
      statement:
        "A nucleophile attacks the electrophilic carbonyl carbon from a direction roughly perpendicular to the plane of the sp² orbitals. The carbon becomes **sp³** and a **tetrahedral alkoxide intermediate** forms. This intermediate takes a proton from the medium to give the neutral addition product. Aldehydes react faster than ketones for **steric** reasons (two bulky groups hinder approach) and **electronic** reasons (two alkyl groups reduce the carbon's electrophilicity). Aromatic aldehydes are less reactive than aliphatic ones because resonance with the ring reduces the carbonyl carbon's positive character.",
    },
    {
      type: "chat",
      messages: [
        "**HCN** adds to give **cyanohydrins**. Pure HCN reacts slowly; a little base generates CN⁻, the stronger nucleophile, which speeds it up. Cyanohydrins are useful synthetic intermediates.",
        "**Sodium hydrogensulphite (NaHSO₃)** adds to give crystalline **bisulphite addition compounds**. The equilibrium lies well to the right for most aldehydes and to the left for most ketones (steric hindrance). The adduct is water-soluble and is turned back into the carbonyl compound with dilute acid or alkali, so it's used to **separate and purify aldehydes**.",
        "**Grignard reagents** add to give, after hydrolysis, alcohols (Unit 7). **Alcohols**: one equivalent of a monohydric alcohol adds to an aldehyde with dry HCl to give a **hemiacetal**, and a second gives an **acetal** (gem-dialkoxy compound). Ketones with ethylene glycol give cyclic **ketals**. Acetals and ketals are hydrolysed back by aqueous mineral acid.",
      ],
    },
    {
      type: "predict",
      messages: ["Ethanal reacts with HCN in the presence of a little base."],
      question: {
        kind: "mcq",
        id: "nucleophilic-addition.cyanohydrin",
        question: "The product is",
        options: [
          { text: "2-hydroxypropanenitrile, CH₃CH(OH)CN", correct: true, feedback: "Yes. A cyanohydrin: one extra carbon." },
          { text: "ethanoic acid", feedback: "No oxidation occurs." },
          { text: "CH₃CN", feedback: "The C=O oxygen ends up as –OH, not lost." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Ammonia and its derivatives (Z–NH₂)",
      statement:
        "Ammonia derivatives add to C=O and then lose water (addition–elimination), giving C=N–Z products. The reaction is reversible and needs a **weakly acidic medium (pH about 3.5)**. With **hydroxylamine** (NH₂OH) → **oxime**; **hydrazine** (NH₂NH₂) → **hydrazone**; **phenylhydrazine** → **phenylhydrazone**; **2,4-dinitrophenylhydrazine (2,4-DNP)** → **2,4-DNP derivative** (yellow, orange or red solid, used to identify aldehydes and ketones); **semicarbazide** → **semicarbazone**.",
    },
    {
      type: "trap",
      messages: ["A student runs the 2,4-DNP reaction in strongly acidic solution and gets almost no product."],
      question: {
        kind: "mcq",
        id: "nucleophilic-addition.ph",
        question: "Why?",
        options: [
          {
            text: "In strong acid the –NH₂ group is protonated and can no longer act as a nucleophile; a weakly acidic medium is needed",
            correct: true,
            feedback: "Yes. Some acid activates C=O, but too much deactivates the nucleophile.",
          },
          { text: "2,4-DNP decomposes in acid", feedback: "The issue is protonation of the nucleophile." },
          { text: "Carbonyl compounds don't react in acid", feedback: "Mild acid helps; strong acid stops it." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Arrange in increasing order of reactivity towards HCN, and explain: propanone, ethanal, di-tert-butyl ketone, methanal.",
      steps: [
        "Reactivity falls as the carbonyl carbon becomes more crowded and less electrophilic.",
        "Methanal (two H) > ethanal (one CH₃) > propanone (two CH₃) > di-tert-butyl ketone (two bulky groups).",
        "So increasing order: di-tert-butyl ketone < propanone < ethanal < methanal.",
      ],
      answer: "Di-tert-butyl ketone < propanone < ethanal < methanal.",
    },
    {
      type: "explain-it",
      id: "nucleophilic-addition.explain",
      prompt: "Explain the mechanism of nucleophilic addition to the carbonyl group, and why aldehydes are more reactive than ketones.",
      modelAnswer:
        "A nucleophile attacks the electrophilic carbonyl carbon, approaching roughly perpendicular to the plane of its sp² bonds. The π electrons move onto oxygen, the carbon becomes sp³ hybridised, and a tetrahedral alkoxide intermediate forms; this then takes a proton from the medium to give the neutral addition product. Aldehydes are more reactive than ketones for two reasons. Sterically, the carbonyl carbon of a ketone carries two relatively large groups that hinder the approach of the nucleophile, while an aldehyde has only one. Electronically, two electron-releasing alkyl groups in a ketone reduce the positive charge on the carbonyl carbon more than one does in an aldehyde, making it less electrophilic.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "nucleophilic-addition.exam-oxime",
          question: "What is formed when ethanal reacts with hydroxylamine?",
          modelAnswer: "Ethanal oxime, CH₃CH=NOH.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "nucleophilic-addition.exam-ar",
          question:
            "**Assertion (A):** Benzaldehyde is less reactive than ethanal towards nucleophilic addition.\n**Reason (R):** The carbonyl carbon of benzaldehyde is less electrophilic because of resonance with the benzene ring.",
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
          id: "nucleophilic-addition.exam-bisulphite",
          question: "How is sodium hydrogensulphite addition used to purify aldehydes?",
          modelAnswer: "Aldehydes form crystalline, water-soluble bisulphite addition compounds that can be separated from other substances.\nThe adduct is then treated with dilute acid or alkali to regenerate the pure aldehyde.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "nucleophilic-addition.exam-dnp",
          question: "Which reagent is used to identify the presence of a carbonyl group?",
          options: [
            { text: "2,4-Dinitrophenylhydrazine", correct: true, feedback: "Gives a yellow/orange/red precipitate." },
            { text: "Lucas reagent", feedback: "That's for alcohols." },
            { text: "Bromine water", feedback: "That's for unsaturation or phenols." },
            { text: "FeCl₃", feedback: "That tests for phenols." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Cyanohydrin", meaning: "The product of HCN adding to C=O: R₂C(OH)CN." },
        { term: "Acetal / ketal", meaning: "gem-Dialkoxy compounds from aldehydes (with alcohols, dry HCl) and ketones (with ethylene glycol)." },
      ],
      points: [
        "Mechanism: Nu⁻ attacks C=O carbon → tetrahedral alkoxide → protonation.",
        "Aldehydes > ketones (steric + electronic); aliphatic > aromatic aldehydes (resonance).",
        "HCN (base catalysed) → cyanohydrin; NaHSO₃ → bisulphite adduct (purifies aldehydes); RMgX → alcohols.",
        "Alcohol + aldehyde (dry HCl) → hemiacetal → acetal; ketone + ethylene glycol → ketal; reversed by aqueous acid.",
        "Z–NH₂ at pH ≈ 3.5: NH₂OH → oxime; NH₂NH₂ → hydrazone; C₆H₅NHNH₂ → phenylhydrazone; 2,4-DNP → coloured derivative; semicarbazide → semicarbazone.",
      ],
      mistakes: ["Too much acid stops the Z–NH₂ reactions."],
      examTips: ["Explain reactivity order with both steric and electronic arguments."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "nucleophilic-addition.p-ar-ketone-faster",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Ketones are more reactive than aldehydes towards nucleophilic addition.\n**Reason (R):** In ketones the carbonyl carbon carries two alkyl groups.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: aldehydes are more reactive."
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
          "feedback": "Correct. A is false, and R (two alkyl groups) is why ketones are less reactive."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "nucleophilic-addition.p-addition-mech",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Explain the mechanism of nucleophilic addition to the carbonyl group, using HCN as an example.",
      "modelAnswer": "A base generates CN⁻ from HCN, and the cyanide ion attacks the electrophilic carbonyl carbon.\nThe π electrons move onto oxygen, forming a tetrahedral alkoxide intermediate in which carbon is sp³.\nThe intermediate takes a proton from HCN or water, giving the cyanohydrin, R₂C(OH)CN."
    },
    {
      "id": "nucleophilic-addition.p-derivatives-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Write the products of an aldehyde or ketone with (a) HCN, (b) NaHSO₃, (c) hydroxylamine, (d) 2,4-DNP, (e) semicarbazide. Why is a weakly acidic medium used for (c)–(e)?",
      "modelAnswer": "(a) HCN gives a cyanohydrin, R₂C(OH)CN, and (b) NaHSO₃ gives a crystalline bisulphite addition compound.\n(c) Hydroxylamine gives an oxime, R₂C=NOH.\n(d) 2,4-Dinitrophenylhydrazine gives a coloured 2,4-DNP derivative (a hydrazone), and (e) semicarbazide gives a semicarbazone.\nIn weak acid (pH about 3.5) the carbonyl oxygen is partly protonated, making the carbon more electrophilic.\nIn strong acid, the –NH₂ nucleophile itself would be protonated and could no longer attack, so the medium must be only weakly acidic."
    },
    {
      "id": "nucleophilic-addition.p-reactive",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is most reactive towards nucleophilic addition?",
      "options": [
        {
          "text": "Ethanal",
          "feedback": "One alkyl group."
        },
        {
          "text": "Benzaldehyde",
          "feedback": "Resonance reduces reactivity."
        },
        {
          "text": "Methanal",
          "correct": true,
          "feedback": "No alkyl groups."
        },
        {
          "text": "Propanone",
          "feedback": "Two alkyl groups."
        }
      ]
    },
    {
      "id": "nucleophilic-addition.p-ar-bisulphite",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Sodium hydrogensulphite is used to purify aldehydes.\n**Reason (R):** Aldehydes form crystalline bisulphite adducts that regenerate the aldehyde with dilute acid or alkali.",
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
      "id": "nucleophilic-addition.p-aldehyde-vs-ketone",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two reasons why aldehydes are more reactive than ketones towards nucleophiles.",
      "modelAnswer": "Sterically, a ketone's carbonyl carbon carries two relatively large groups that hinder the nucleophile, while an aldehyde has only one.\nElectronically, two electron-releasing alkyl groups reduce the positive charge on a ketone's carbonyl carbon more than one does in an aldehyde."
    },
    {
      "id": "nucleophilic-addition.p-case-dnp",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Carbonyl compounds react with ammonia derivatives (Z–NH₂) in a weakly acidic medium to give C=N–Z products with loss of water.",
      "parts": [
        {
          "kind": "mcq",
          "id": "nucleophilic-addition.p-case-dnp-1",
          "question": "With hydroxylamine, ethanal gives",
          "options": [
            {
              "text": "a semicarbazone",
              "feedback": "That's with semicarbazide."
            },
            {
              "text": "a cyanohydrin",
              "feedback": "That's with HCN."
            },
            {
              "text": "a hydrazone",
              "feedback": "That's with hydrazine."
            },
            {
              "text": "an oxime",
              "correct": true,
              "feedback": "CH₃CH=NOH."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nucleophilic-addition.p-case-dnp-2",
          "question": "2,4-DNP derivatives are useful because they",
          "options": [
            {
              "text": "are very soluble",
              "feedback": "They precipitate."
            },
            {
              "text": "are gases",
              "feedback": "They're solids."
            },
            {
              "text": "are coloured solids with sharp melting points",
              "correct": true,
              "feedback": "Used to identify carbonyl compounds."
            },
            {
              "text": "are colourless liquids",
              "feedback": "Coloured solids."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nucleophilic-addition.p-case-dnp-3",
          "question": "The medium must be weakly acidic because strong acid",
          "options": [
            {
              "text": "reduces the carbonyl",
              "feedback": "No."
            },
            {
              "text": "protonates the –NH₂ nucleophile",
              "correct": true,
              "feedback": "Then it can't attack."
            },
            {
              "text": "has no effect",
              "feedback": "It stops the reaction."
            },
            {
              "text": "decomposes the carbonyl",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nucleophilic-addition.p-case-dnp-4",
          "question": "This type of reaction is called",
          "options": [
            {
              "text": "polymerisation",
              "feedback": "No."
            },
            {
              "text": "oxidation",
              "feedback": "No."
            },
            {
              "text": "addition–elimination (condensation)",
              "correct": true,
              "feedback": "Adds then loses water."
            },
            {
              "text": "substitution",
              "feedback": "No."
            }
          ]
        }
      ]
    },
    {
      "id": "nucleophilic-addition.p-order",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Increasing reactivity towards HCN:",
      "options": [
        {
          "text": "ethanal < methanal < propanone < di-tert-butyl ketone",
          "feedback": "Mixed up."
        },
        {
          "text": "methanal < ethanal < propanone < di-tert-butyl ketone",
          "feedback": "Reversed."
        },
        {
          "text": "propanone < methanal < ethanal < di-tert-butyl ketone",
          "feedback": "Mixed up."
        },
        {
          "text": "di-tert-butyl ketone < propanone < ethanal < methanal",
          "correct": true,
          "feedback": "Steric and electronic effects."
        }
      ]
    },
    {
      "id": "nucleophilic-addition.p-ar-aromatic",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Benzaldehyde is more reactive than ethanal towards nucleophilic addition.\n**Reason (R):** Resonance with the benzene ring reduces the electrophilicity of the carbonyl carbon in benzaldehyde.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false."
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
          "feedback": "Correct. A is false because of R."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "nucleophilic-addition.p-acetal",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "What are hemiacetals and acetals? How are acetals converted back to aldehydes?",
      "modelAnswer": "An aldehyde reacts with one molecule of alcohol in dry HCl to give a hemiacetal (an alkoxyalcohol), and with a second molecule to give an acetal, a gem-dialkoxy compound.\nAcetals are hydrolysed by aqueous mineral acid back to the aldehyde and alcohol."
    },
    {
      "id": "nucleophilic-addition.p-mechanism-hcn",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why is HCN addition to carbonyl compounds catalysed by base? Write the steps.",
      "modelAnswer": "HCN itself is a weak acid and a poor nucleophile; a base removes a proton to give the stronger nucleophile CN⁻.\nCN⁻ attacks the carbonyl carbon, forming a tetrahedral alkoxide intermediate.\nThe alkoxide takes a proton from HCN, giving the cyanohydrin and regenerating CN⁻."
    },
    {
      "id": "nucleophilic-addition.p-reactivity-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain, with reasons, the order of reactivity towards nucleophilic addition: methanal > ethanal > propanone, and benzaldehyde < ethanal. Why don't carboxylic acids give these addition reactions?",
      "modelAnswer": "Methanal has two hydrogens on the carbonyl carbon, so there is no steric hindrance and no electron donation: it is the most reactive.\nEthanal has one methyl group and propanone two; each alkyl group hinders the nucleophile and releases electrons, reducing the carbon's electrophilicity.\nIn benzaldehyde, resonance with the ring delocalises electrons onto the carbonyl carbon, reducing its positive character, so it is less reactive than ethanal.\nIn carboxylic acids a lone pair on the –OH oxygen is delocalised onto the carbonyl group.\nThis resonance makes the carboxyl carbon much less electrophilic, so acids don't undergo typical nucleophilic addition."
    },
  ],
  // practice-bank:end
};
