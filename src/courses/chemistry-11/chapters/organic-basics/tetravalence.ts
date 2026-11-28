import type { Topic } from "../../schema";
import { ar } from "../shared";

export const tetravalence: Topic = {
  id: "tetravalence",
  title: "Organic chemistry and carbon's tetravalence",
  summary: "Organic compounds were once thought to need a 'vital force' from living things. One lab experiment in 1828 ended that idea.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: [
        "Chemists once believed organic compounds could only be made inside living things, by a mysterious 'vital force'.",
        "In 1828, Friedrich Wöhler heated ammonium cyanate, an inorganic salt, and got **urea**, a compound found in urine.",
      ],
      question: {
        kind: "mcq",
        id: "tetravalence.wohler",
        question: "What did this show?",
        options: [
          {
            text: "Organic compounds can be made in the lab from non-living material",
            correct: true,
            feedback: "Yes. The vital force theory collapsed. Later, Kolbe made acetic acid and Berthelot made methane.",
          },
          { text: "Urea isn't really organic", feedback: "Urea is a classic organic compound. The point is that it was made without any living thing." },
          { text: "Ammonium cyanate is alive", feedback: "It's an ordinary inorganic salt. That's what made the result so striking." },
        ],
      },
      after: ["Today, organic chemistry is simply the chemistry of carbon compounds: fuels, plastics, medicines, dyes, food."],
    },
    {
      type: "chat",
      messages: [
        "Carbon has 4 valence electrons ($2s^2\\,2p^2$), so it forms **four** covalent bonds: it's **tetravalent**. It also bonds strongly to itself in long chains and rings (**catenation**).",
        "The shape around each carbon depends on its hybridisation.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "tetravalence.why-so-many",
        question: "Over 10 million carbon compounds are known, far more than for any other element. What's the main reason?",
        options: [
          { text: "Carbon atoms bond strongly to each other in chains and rings", correct: true, feedback: "Yes. Catenation, plus strong bonds to H, O, N and multiple bonds, allows endless skeletons." },
          { text: "Carbon is the most common element on Earth", feedback: "It isn't: oxygen and silicon are far more common in the crust. It's carbon's ability to bond to itself (catenation)." },
          { text: "Carbon forms ionic bonds easily", feedback: "Carbon almost always forms covalent bonds. Its variety comes from bonding to itself in chains and rings." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Hybridisation and shape in carbon compounds",
      statement:
        "**sp³** (four single bonds): tetrahedral, 109.5°, e.g. $\\ce{CH4}$. **sp²** (one double bond): trigonal planar, 120°, e.g. $\\ce{CH2=CH2}$. **sp** (one triple bond or two double bonds): linear, 180°, e.g. $\\ce{HC#CH}$. The more s-character in a hybrid orbital, the closer its electrons are to the nucleus: shorter, stronger bonds, and a more electronegative carbon.",
    },
    {
      type: "predict",
      messages: ["Acetylene, used in welding torches: $\\ce{HC#CH}$."],
      question: {
        kind: "mcq",
        id: "tetravalence.acetylene",
        question: "What is the hybridisation of each carbon?",
        options: [
          { text: "sp", correct: true, feedback: "Yes. Linear, 180°, with two π bonds." },
          { text: "sp²", feedback: "sp² is for a C=C double bond. A triple bond needs two unhybridised p orbitals: sp." },
          { text: "sp³", feedback: "sp³ carbons have only single bonds." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["s-character: sp 50%, sp² 33%, sp³ 25%."],
      question: {
        kind: "mcq",
        id: "tetravalence.en",
        question: "Which carbon is the most electronegative?",
        options: [
          { text: "sp³", feedback: "Less s-character means electrons are held further out: lower electronegativity." },
          { text: "sp", correct: true, feedback: "Yes. 50% s-character pulls electrons closest to the nucleus. That's why ethyne's H is weakly acidic." },
          { text: "All carbons are the same", feedback: "Hybridisation changes carbon's effective electronegativity." },
        ],
      },
      after: ["π bonds come from sideways overlap of unhybridised p orbitals. They prevent rotation about the double bond and are the reactive sites in many reactions."],
    },
    {
      type: "worked",
      problem: "Give the hybridisation of each carbon in pent-3-en-1-yne, $\\ce{HC#C-CH=CH-CH3}$, numbering from the left.",
      steps: [
        "Rule of thumb: count the groups attached. Only single bonds → sp³; one double bond → sp²; a triple bond (or two double bonds) → sp.",
        "C1 and C2 share the triple bond → both **sp**.",
        "C3 and C4 share the double bond → both **sp²**.",
        "C5 ($\\ce{CH3}$) has only single bonds → **sp³**.",
      ],
      answer: "C1 sp, C2 sp, C3 sp², C4 sp², C5 sp³. Bond angles 180°, 120° and 109.5° all appear in one small molecule.",
    },
    {
      type: "explain-it",
      id: "tetravalence.explain-vital",
      prompt: "What was the vital force theory, and how was it disproved?",
      modelAnswer:
        "The vital force theory claimed that organic compounds could only be made by living organisms, because a 'vital force' was needed. In 1828 Wöhler made urea, an organic compound, by heating ammonium cyanate, an inorganic compound. Later syntheses of acetic acid (Kolbe) and methane (Berthelot) confirmed that organic compounds can be made in the laboratory without any living source.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "tetravalence.exam-hybrid",
          question: "Give the hybridisation of each carbon in $\\ce{CH2=CH-C#N}$ (from left to right).",
          modelAnswer: "sp², sp², sp.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "tetravalence.exam-ar-en",
          question:
            "**Assertion (A):** An sp-hybridised carbon is more electronegative than an sp³-hybridised carbon.\n**Reason (R):** sp orbitals have more s-character, so their electrons are held closer to the nucleus.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "tetravalence.exam-bonds",
          question: "How many σ and π bonds are there in propene, $\\ce{CH3-CH=CH2}$?",
          modelAnswer: "σ bonds: 2 C–C + 6 C–H = 8. π bonds: 1 (in C=C).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "tetravalence.exam-hcho",
          question: "The shape around the carbon in formaldehyde, $\\ce{HCHO}$, is:",
          options: [
            { text: "Trigonal planar", correct: true, feedback: "Yes. The carbon has a C=O double bond: sp², 120°." },
            { text: "Tetrahedral", feedback: "Tetrahedral needs four single bonds. Here C has a double bond to O." },
            { text: "Linear", feedback: "Linear is sp. With one double bond and two single bonds, carbon is sp²." },
            { text: "Pyramidal", feedback: "No lone pairs on this carbon: it's trigonal planar." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Organic chemistry", meaning: "The chemistry of carbon compounds (other than a few like CO₂ and carbonates)." },
        { term: "Tetravalence", meaning: "Carbon forms four covalent bonds." },
        { term: "Catenation", meaning: "The ability of atoms of an element to bond to each other in chains and rings." },
      ],
      points: [
        "Wöhler (1828): urea from ammonium cyanate; Kolbe: acetic acid; Berthelot: methane.",
        "sp³: tetrahedral 109.5°; sp²: trigonal planar 120°; sp: linear 180°.",
        "s-character: sp 50% > sp² 33% > sp³ 25%; electronegativity follows the same order.",
        "π bonds: sideways p overlap; restrict rotation; reactive.",
      ],
      mistakes: [
        "Don't say all carbon bonds are equal in length.",
      ],
      examTips: [
        "Carbon with 4 single bonds = sp³; 1 double = sp²; 1 triple or 2 doubles = sp.",
        "Count σ and π separately; every bond has exactly one σ.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "tetravalence.p-ethyne",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The hybridisation of each carbon atom in ethyne ($\\ce{HC#CH}$) is",
      "options": [
        {
          "text": "sp²",
          "feedback": "That's ethene."
        },
        {
          "text": "sp³d",
          "feedback": "Carbon has no d orbitals in use."
        },
        {
          "text": "sp³",
          "feedback": "That's ethane."
        },
        {
          "text": "sp",
          "correct": true,
          "feedback": "A triple bond: linear, 180°."
        }
      ]
    },
    {
      "id": "tetravalence.p-ar-methane",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** All four C–H bonds in methane are identical.\n**Reason (R):** Carbon in methane is sp³ hybridised, using four equivalent orbitals.",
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
      "id": "tetravalence.p-hyb-chain",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give the hybridisation of each carbon atom in $\\ce{CH2=CH-C#CH}$ (but-1-en-3-yne), numbering from the $\\ce{CH2}$ end.",
      "modelAnswer": "Carbons 1 and 2 are joined by a double bond, so each of them is sp² hybridised.\nCarbons 3 and 4 are joined by a triple bond, so each of them is sp hybridised."
    },
    {
      "id": "tetravalence.p-case-hybrid",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Carbon's hybridisation depends on the bonds it forms: four single bonds (sp³, 109.5°), one double bond (sp², 120°) or one triple bond (sp, 180°). The more s character, the shorter and stronger the bond.",
      "parts": [
        {
          "kind": "mcq",
          "id": "tetravalence.p-case-hybrid-1",
          "question": "The H–C–H angle in ethene is about",
          "options": [
            {
              "text": "180°",
              "feedback": "That's sp."
            },
            {
              "text": "109.5°",
              "feedback": "That's sp³."
            },
            {
              "text": "90°",
              "feedback": "It's 120°."
            },
            {
              "text": "120°",
              "correct": true,
              "feedback": "sp², trigonal planar."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "tetravalence.p-case-hybrid-2",
          "question": "The s character of an sp hybrid orbital is",
          "options": [
            {
              "text": "33%",
              "feedback": "That's sp²."
            },
            {
              "text": "100%",
              "feedback": "It's half s."
            },
            {
              "text": "25%",
              "feedback": "That's sp³."
            },
            {
              "text": "50%",
              "correct": true,
              "feedback": "One s and one p."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "tetravalence.p-case-hybrid-3",
          "question": "Which C–H bond is the shortest?",
          "options": [
            {
              "text": "All the same",
              "feedback": "They differ."
            },
            {
              "text": "In ethene",
              "feedback": "Ethyne's is shorter."
            },
            {
              "text": "In ethyne",
              "correct": true,
              "feedback": "sp carbon: most s character."
            },
            {
              "text": "In ethane",
              "feedback": "sp³: least s character."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "tetravalence.p-case-hybrid-4",
          "question": "Carbon in carbon dioxide is",
          "options": [
            {
              "text": "sp³ hybridised",
              "feedback": "It has no single bonds."
            },
            {
              "text": "sp² hybridised",
              "feedback": "O=C=O is linear."
            },
            {
              "text": "sp hybridised",
              "correct": true,
              "feedback": "Two double bonds: linear."
            },
            {
              "text": "not hybridised",
              "feedback": "It's sp."
            }
          ]
        }
      ]
    },
    {
      "id": "tetravalence.p-hyb-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Compare sp³, sp² and sp hybridised carbon: give the shape, bond angle and an example of each. How does s character affect bond length and the electronegativity of carbon?",
      "modelAnswer": "An sp³ carbon forms four single bonds in a tetrahedral arrangement at 109.5°, as in methane.\nAn sp² carbon forms a double bond and lies in a trigonal planar arrangement at 120°, as in ethene.\nAn sp carbon forms a triple bond (or two double bonds) in a linear arrangement at 180°, as in ethyne.\nThe s character rises from 25% (sp³) to 33% (sp²) to 50% (sp), and more s character gives shorter, stronger bonds.\nMore s character also makes carbon more electronegative, which is why the hydrogen of ethyne is weakly acidic."
    },
  ],
  // practice-bank:end
};
