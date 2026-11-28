import type { Topic } from "../../schema";
import { ar } from "../shared";

export const bondFission: Topic = {
  id: "bond-fission",
  title: "Bond fission, intermediates and reagents",
  summary: "A bond can break evenly into two radicals or unevenly into ions. Which one decides how the reaction goes.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "In sunlight, a $\\ce{Cl2}$ molecule splits into two chlorine atoms, each keeping one electron of the bond.",
        "In water, HCl splits into $\\ce{H+}$ and $\\ce{Cl-}$: chlorine takes both electrons.",
      ],
      question: {
        kind: "mcq",
        id: "bond-fission.split",
        question: "What's the key difference?",
        options: [
          {
            text: "In the first the bonding pair is shared out equally; in the second one atom takes both electrons",
            correct: true,
            feedback: "Yes. Even split = homolytic; uneven split = heterolytic.",
          },
          { text: "Only HCl's bond breaks", feedback: "Both bonds break. The difference is where the two electrons go." },
          { text: "Cl₂ forms ions too", feedback: "Each Cl atom keeps one electron: neutral radicals, not ions." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Homolytic and heterolytic cleavage",
      statement:
        "**Homolytic:** each atom takes one electron, forming **free radicals** (species with an unpaired electron). **Heterolytic:** one atom takes both electrons, forming ions. On carbon, heterolysis gives a **carbocation** (C⁺: sp², planar, six valence electrons) or a **carbanion** (C⁻: sp³, pyramidal, with a lone pair). A curved arrow shows movement of an electron pair; a half-headed (fish-hook) arrow shows a single electron.",
    },
    {
      type: "chat",
      messages: [
        "Carbocations and free radicals are stabilised by alkyl groups (which push electron density towards them). Order of stability: tertiary (3°) > secondary (2°) > primary (1°) > methyl.",
      ],
    },
    {
      type: "predict",
      messages: ["$\\ce{CH3+}$, $\\ce{CH3CH2+}$, $\\ce{(CH3)2CH+}$, $\\ce{(CH3)3C+}$."],
      question: {
        kind: "mcq",
        id: "bond-fission.stable",
        question: "Which carbocation is the most stable?",
        options: [
          { text: "$\\ce{(CH3)3C+}$", correct: true, feedback: "Yes. Tertiary: three methyl groups help spread the positive charge." },
          { text: "$\\ce{CH3+}$", feedback: "The methyl cation is the least stable: no alkyl groups to help." },
          { text: "$\\ce{CH3CH2+}$", feedback: "Primary: only one alkyl group." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Reacting molecules are called the **substrate** (supplies the carbon that forms a new bond) and the **reagent** (the attacker).",
        "**Nucleophiles** ('nucleus-loving') are electron-rich and donate an electron pair: $\\ce{OH-}$, $\\ce{CN-}$, $\\ce{H2O}$, $\\ce{NH3}$. **Electrophiles** ('electron-loving') are electron-poor and accept an electron pair: $\\ce{H+}$, $\\ce{NO2+}$, $\\ce{CH3+}$, the carbonyl carbon.",
      ],
    },
    {
      type: "trap",
      messages: ["Ammonia, $\\ce{NH3}$, is neutral (no charge)."],
      question: {
        kind: "mcq",
        id: "bond-fission.nh3",
        question: "Is it a nucleophile or an electrophile?",
        options: [
          { text: "Electrophile, because it's neutral", feedback: "Neutral molecules can be either. NH₃ has a lone pair to donate." },
          { text: "Nucleophile", correct: true, feedback: "Yes. Its lone pair on nitrogen attacks electron-poor centres." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Classify each as a nucleophile or an electrophile: $\\ce{H2O}$, $\\ce{BF3}$, $\\ce{CN-}$, $\\ce{NO2+}$, $\\ce{AlCl3}$, $\\ce{CH3O-}$.",
      steps: [
        "Nucleophiles have an electron pair to give. $\\ce{H2O}$ (lone pairs on O), $\\ce{CN-}$ and $\\ce{CH3O-}$ (negative, with lone pairs).",
        "Electrophiles are electron-poor and can accept a pair. $\\ce{NO2+}$ (positive).",
        "$\\ce{BF3}$ and $\\ce{AlCl3}$ are neutral, but B and Al have only 6 electrons: an incomplete octet, so they accept a pair. Electrophiles.",
      ],
      answer: "Nucleophiles: H₂O, CN⁻, CH₃O⁻. Electrophiles: NO₂⁺, BF₃, AlCl₃. Charge helps, but what matters is having (or wanting) an electron pair.",
    },
    {
      type: "explain-it",
      id: "bond-fission.explain-shapes",
      prompt: "Compare the hybridisation and shape of a carbocation and a carbanion.",
      modelAnswer:
        "A carbocation has a positively charged carbon with only three bonds and six valence electrons; it is sp² hybridised and trigonal planar, with an empty p orbital. A carbanion has a negatively charged carbon with three bonds and a lone pair; it is sp³ hybridised and pyramidal.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "bond-fission.exam-define",
          question: "Distinguish between homolytic and heterolytic cleavage.",
          modelAnswer: "Homolytic: the bond breaks so each atom gets one electron (free radicals form). Heterolytic: one atom takes both bonding electrons (ions form).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "bond-fission.exam-ar-tert",
          question:
            "**Assertion (A):** $\\ce{(CH3)3C+}$ is more stable than $\\ce{CH3+}$.\n**Reason (R):** The methyl groups release electrons and help disperse the positive charge.",
          options: ar(0, ["Correct.", "R explains A.", "R is true (inductive effect and hyperconjugation).", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "bond-fission.exam-classify",
          question: "Classify as nucleophile or electrophile: $\\ce{OH-}$, $\\ce{H+}$, $\\ce{CN-}$, $\\ce{NO2+}$, $\\ce{H2O}$.",
          modelAnswer: "Nucleophiles: OH⁻, CN⁻, H₂O. Electrophiles: H⁺, NO₂⁺.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "bond-fission.exam-radical",
          question: "A methyl free radical, $\\ce{CH3^.}$, has:",
          options: [
            { text: "Seven valence electrons around carbon, one of them unpaired", correct: true, feedback: "Yes. Three bond pairs plus one unpaired electron." },
            { text: "Six valence electrons and a positive charge", feedback: "That's the carbocation." },
            { text: "Eight valence electrons and a negative charge", feedback: "That's the carbanion." },
            { text: "Eight valence electrons, no charge", feedback: "That would be a stable molecule like CH₄." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Homolytic cleavage", meaning: "Bond breaks so each fragment gets one electron; gives free radicals." },
        { term: "Heterolytic cleavage", meaning: "One fragment takes both bonding electrons; gives ions." },
        { term: "Carbocation", meaning: "Species with a positively charged carbon (sp², planar, 6 electrons)." },
        { term: "Carbanion", meaning: "Species with a negatively charged carbon (sp³, pyramidal)." },
        { term: "Nucleophile", meaning: "Electron-rich reagent that donates an electron pair (OH⁻, CN⁻, NH₃, H₂O)." },
        { term: "Electrophile", meaning: "Electron-deficient reagent that accepts an electron pair (H⁺, NO₂⁺, CH₃⁺, >C=O carbon)." },
      ],
      points: [
        "Carbocation/radical stability: 3° > 2° > 1° > CH₃.",
        "Curved arrow: electron pair moves; fish-hook arrow: one electron moves.",
        "Substrate: the molecule whose carbon forms the new bond; reagent: the attacker.",
      ],
      mistakes: [
        "Don't start a curved arrow from an atom without electrons.",
        "Don't confuse a full arrow (pair) with a fish-hook (single electron).",
      ],
      examTips: [
        "Draw curved arrows starting from electrons (a bond or lone pair), ending where they go.",
        "Neutral molecules with lone pairs (NH₃, H₂O) are nucleophiles.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "bond-fission.p-homolytic",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Homolytic fission of a covalent bond produces",
      "options": [
        {
          "text": "a carbocation and an anion",
          "feedback": "That's heterolytic fission."
        },
        {
          "text": "only ions",
          "feedback": "Homolytic fission gives neutral radicals."
        },
        {
          "text": "free radicals",
          "correct": true,
          "feedback": "Each atom keeps one electron."
        },
        {
          "text": "a double bond",
          "feedback": "A bond is broken."
        }
      ]
    },
    {
      "id": "bond-fission.p-ar-homo-ions",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Homolytic fission produces ions.\n**Reason (R):** In homolytic fission, each atom keeps one electron of the shared pair.",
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
          "feedback": "A is false: it gives neutral free radicals."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false, but R is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "bond-fission.p-homo-hetero",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Distinguish between homolytic and heterolytic fission, giving one example of each and the kind of species formed.",
      "modelAnswer": "In homolytic fission the shared pair is split equally and each atom keeps one electron, giving free radicals: $\\ce{Cl-Cl -> 2Cl^.}$ in sunlight.\nIn heterolytic fission one atom takes both electrons, giving a positive and a negative ion, such as a carbocation and a bromide ion from $\\ce{(CH3)3C-Br}$.\nHomolytic fission is favoured by light, heat and non-polar conditions, and heterolytic fission by polar solvents."
    },
    {
      "id": "bond-fission.p-case-intermediates",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Breaking a bond to carbon can give three kinds of short-lived species: a carbocation (carbon with a positive charge and six electrons), a carbanion (carbon with a negative charge and a lone pair), or a free radical (carbon with an unpaired electron).",
      "parts": [
        {
          "kind": "mcq",
          "id": "bond-fission.p-case-intermediates-1",
          "question": "$\\ce{CH3+}$ is a",
          "options": [
            {
              "text": "carbene",
              "feedback": "It's a carbocation."
            },
            {
              "text": "carbocation",
              "correct": true,
              "feedback": "Positive carbon with six valence electrons."
            },
            {
              "text": "free radical",
              "feedback": "A radical is neutral."
            },
            {
              "text": "carbanion",
              "feedback": "That's negative."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bond-fission.p-case-intermediates-2",
          "question": "A carbocation is an example of",
          "options": [
            {
              "text": "a nucleophile",
              "feedback": "It lacks electrons."
            },
            {
              "text": "an electrophile",
              "correct": true,
              "feedback": "It seeks electrons."
            },
            {
              "text": "a free radical",
              "feedback": "It has no unpaired electron."
            },
            {
              "text": "a base",
              "feedback": "It's electron-poor."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bond-fission.p-case-intermediates-3",
          "question": "Free radicals are formed by",
          "options": [
            {
              "text": "neutralisation",
              "feedback": "They form by homolysis."
            },
            {
              "text": "hydrolysis",
              "feedback": "They form by homolysis."
            },
            {
              "text": "homolytic fission",
              "correct": true,
              "feedback": "Each fragment keeps one electron."
            },
            {
              "text": "heterolytic fission",
              "feedback": "That gives ions."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bond-fission.p-case-intermediates-4",
          "question": "A carbanion is",
          "options": [
            {
              "text": "planar like a carbocation",
              "feedback": "It's pyramidal."
            },
            {
              "text": "an electrophile",
              "feedback": "It's electron-rich."
            },
            {
              "text": "a nucleophile",
              "correct": true,
              "feedback": "It has a lone pair to donate."
            },
            {
              "text": "neutral",
              "feedback": "It's negatively charged."
            }
          ]
        }
      ]
    },
    {
      "id": "bond-fission.p-ar-carbocation",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A carbocation has a pyramidal shape.\n**Reason (R):** The positively charged carbon in a carbocation is sp² hybridised.",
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
          "feedback": "A is false: an sp² carbon is trigonal planar."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false, but R is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "bond-fission.p-electrophiles",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "(a) Define an electrophile and a nucleophile. (b) Give three examples of each. (c) Explain why a carbocation acts as an electrophile and a carbanion as a nucleophile.",
      "modelAnswer": "(a) An electrophile is an electron-seeking species that accepts an electron pair; a nucleophile is a nucleus-seeking species that donates an electron pair.\n(b) Examples of electrophiles include $\\ce{H+}$, $\\ce{NO2+}$ and $\\ce{CH3+}$, which are all electron-poor.\nExamples of nucleophiles include $\\ce{OH-}$, $\\ce{CN-}$ and $\\ce{NH3}$, which all have a lone pair to share.\n(c) The carbon of a carbocation has only six valence electrons, so it needs an electron pair and is an electrophile.\nThe carbon of a carbanion carries a lone pair and a negative charge, so it can donate the pair and is a nucleophile."
    },
    {
      "id": "bond-fission.p-ar-ethyl-methyl",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The ethyl carbocation is more stable than the methyl carbocation.\n**Reason (R):** The ethyl carbocation has a larger molar mass.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but the reason is hyperconjugation and the +I effect of the methyl group."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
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
      "id": "bond-fission.p-reaction-types",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe substitution, addition and elimination reactions, giving one example of each.",
      "modelAnswer": "In a substitution reaction, one atom or group is replaced by another, as when methane reacts with chlorine in light to give chloromethane and HCl.\nIn an addition reaction, atoms add across a multiple bond, as when ethene adds bromine to give 1,2-dibromoethane.\nIn an elimination reaction, atoms are removed from neighbouring carbons to form a multiple bond, as when bromoethane with alcoholic KOH gives ethene."
    },
    {
      "id": "bond-fission.p-case-shapes",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "The shapes of reaction intermediates depend on their hybridisation. The methyl cation $\\ce{CH3+}$ has six valence electrons around carbon; the methyl anion $\\ce{CH3-}$ has eight, including a lone pair; the methyl radical $\\ce{CH3^.}$ has seven.",
      "parts": [
        {
          "kind": "mcq",
          "id": "bond-fission.p-case-shapes-1",
          "question": "The methyl cation is",
          "options": [
            {
              "text": "sp and linear",
              "feedback": "It has three bonds."
            },
            {
              "text": "sp³ and tetrahedral",
              "feedback": "It has only three electron pairs."
            },
            {
              "text": "sp³ and pyramidal",
              "feedback": "That's the carbanion."
            },
            {
              "text": "sp² and trigonal planar",
              "correct": true,
              "feedback": "Three bond pairs, an empty p orbital."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bond-fission.p-case-shapes-2",
          "question": "The methyl anion is",
          "options": [
            {
              "text": "sp and linear",
              "feedback": "It has four electron pairs."
            },
            {
              "text": "sp² and planar",
              "feedback": "The lone pair makes four electron pairs."
            },
            {
              "text": "sp³ and pyramidal",
              "correct": true,
              "feedback": "Three bond pairs and a lone pair."
            },
            {
              "text": "square planar",
              "feedback": "It's pyramidal."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bond-fission.p-case-shapes-3",
          "question": "In the carbocation, the empty orbital is",
          "options": [
            {
              "text": "a d orbital",
              "feedback": "Carbon has no d orbitals in use."
            },
            {
              "text": "an unhybridised p orbital",
              "correct": true,
              "feedback": "Perpendicular to the plane."
            },
            {
              "text": "an sp² orbital",
              "feedback": "The sp² orbitals form the bonds."
            },
            {
              "text": "an s orbital",
              "feedback": "It's a p orbital."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "bond-fission.p-case-shapes-4",
          "question": "Which intermediate reacts with a nucleophile?",
          "options": [
            {
              "text": "Both equally",
              "feedback": "Only the cation seeks electrons."
            },
            {
              "text": "Neither",
              "feedback": "The cation does."
            },
            {
              "text": "$\\ce{CH3+}$",
              "correct": true,
              "feedback": "It's electron-deficient."
            },
            {
              "text": "$\\ce{CH3-}$",
              "feedback": "It is a nucleophile itself."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
