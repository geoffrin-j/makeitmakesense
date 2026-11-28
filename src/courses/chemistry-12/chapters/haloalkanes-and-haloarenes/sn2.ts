import type { Topic } from "../../schema";
import { ar } from "../shared";

export const sn2: Topic = {
  id: "sn2",
  title: "Nucleophilic substitution: SN2",
  summary: "The nucleophile attacks from the back as the halide leaves from the front, in one step. Crowded carbons slow it down, and the molecule turns inside out like an umbrella in the wind.",
  minutes: 17,
  screens: [
    {
      type: "hook",
      messages: ["Bromomethane reacts with hydroxide ions thousands of times faster than 2-bromo-2-methylpropane does in the same SN2 conditions."],
      question: {
        kind: "mcq",
        id: "sn2.crowding",
        question: "Why is the tertiary halide so slow here?",
        options: [
          {
            text: "Three bulky methyl groups crowd the carbon, blocking the nucleophile's approach from the back",
            correct: true,
            feedback: "Yes. SN2 needs a clear path to the carbon. That's steric hindrance.",
          },
          { text: "Tertiary halides have weaker C–Br bonds", feedback: "Bond strength isn't the main issue; access to the carbon is." },
          { text: "OH⁻ can't react with bromides", feedback: "It reacts fast with bromomethane." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In **nucleophilic substitution**, a nucleophile (Nu⁻), an electron-rich species, replaces the halogen: $\\ce{R-X + Nu- -> R-Nu + X-}$. The halide ion that leaves is the **leaving group**.",
        "Useful examples: with aqueous KOH, alcohols; with NaOR′, ethers (Williamson synthesis); with KCN, nitriles (R–CN, one extra carbon); with AgCN, isocyanides (R–NC); with NH₃, amines; with KNO₂, alkyl nitrites (R–ONO); with AgNO₂, nitroalkanes (R–NO₂); with LiAlH₄, alkanes.",
      ],
    },
    {
      type: "name-it",
      term: "Ambident nucleophiles",
      statement:
        "Nucleophiles with two possible attacking atoms are **ambident**. **Cyanide** (⁻C≡N) can attack through C (giving alkyl **cyanides**, R–CN) or through N (giving **isocyanides**, R–NC). **Nitrite** (O=N–O⁻) attacks through O (alkyl **nitrites**, R–O–N=O) or N (**nitroalkanes**, R–NO₂). KCN, being ionic, gives mainly cyanides; AgCN, being largely covalent, leaves only the nitrogen lone pair free, so it gives mainly isocyanides.",
    },
    {
      type: "chat",
      messages: [
        "The **SN2** mechanism (substitution, nucleophilic, bimolecular): the nucleophile attacks the carbon from the side **opposite** the halogen. As the C–Nu bond forms, the C–X bond breaks, in a **single step** through a transition state in which carbon is bonded to five groups (partly).",
        "Rate depends on both reactants: **rate = k[RX][Nu⁻]**, second order. Example: $\\ce{CH3Cl + OH- -> CH3OH + Cl-}$.",
        "Because the nucleophile comes in from the back, the other three groups flip over, like an umbrella turning inside out: **inversion of configuration** (Walden inversion).",
      ],
    },
    {
      type: "visual",
      visual: "substitution-mechanism",
      caption: "Choose the alkyl halide and the mechanism. Compare how fast each reacts by SN2 and SN1, and see what happens to the configuration.",
    },
    {
      type: "predict",
      messages: ["CH₃Br, CH₃CH₂Br, (CH₃)₂CHBr and (CH₃)₃CBr react with I⁻ in acetone (SN2 conditions)."],
      question: {
        kind: "mcq",
        id: "sn2.order",
        question: "What is the order of SN2 reactivity?",
        options: [
          { text: "CH₃Br > 1° > 2° > 3°", correct: true, feedback: "Yes. Less crowding, faster SN2." },
          { text: "3° > 2° > 1° > CH₃Br", feedback: "That's the SN1 order." },
          { text: "All the same", feedback: "Steric hindrance makes big differences." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["An optically active 2-bromobutane reacts with OH⁻ by SN2. A student expects a racemic mixture of butan-2-ol."],
      question: {
        kind: "mcq",
        id: "sn2.inversion",
        question: "What actually forms?",
        options: [
          {
            text: "A single enantiomer with inverted configuration",
            correct: true,
            feedback: "Yes. Backside attack in one step always inverts the configuration. Racemisation is the SN1 outcome.",
          },
          { text: "A racemic mixture", feedback: "That needs a planar carbocation (SN1)." },
          { text: "The same configuration (retention)", feedback: "The nucleophile enters opposite the leaving group." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Predict the main organic product: (a) C₂H₅Br + KCN (ethanol); (b) C₂H₅Br + AgCN; (c) CH₃CH₂CH₂Cl + NaI (acetone); (d) C₂H₅Br + AgNO₂.",
      steps: [
        "(a) Ionic KCN attacks through carbon: ethyl cyanide (propanenitrile), C₂H₅CN.",
        "(b) Covalent AgCN attacks through nitrogen: ethyl isocyanide, C₂H₅NC.",
        "(c) SN2 halogen exchange (Finkelstein): 1-iodopropane.",
        "(d) AgNO₂ attacks through nitrogen: nitroethane, C₂H₅NO₂.",
      ],
      answer: "C₂H₅CN, C₂H₅NC, CH₃CH₂CH₂I, C₂H₅NO₂.",
    },
    {
      type: "explain-it",
      id: "sn2.explain",
      prompt: "Explain the SN2 mechanism with an example. Why is it second order, why does it cause inversion of configuration, and why is its reactivity order CH₃X > 1° > 2° > 3°?",
      modelAnswer:
        "In the SN2 mechanism, for example CH₃Cl + OH⁻ → CH₃OH + Cl⁻, the nucleophile attacks the carbon from the side opposite the halogen; the new C–Nu bond forms as the C–X bond breaks, in a single step through a transition state in which carbon is partly bonded to both. Since both the alkyl halide and the nucleophile take part in this one step, rate = k[RX][Nu⁻], which is second order. The backside attack pushes the other three groups to the opposite side, like an umbrella turning inside out, so the configuration is inverted. The nucleophile needs room to approach the carbon, so bulky groups hinder it: methyl halides react fastest, then primary, secondary, and tertiary halides slowest.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "sn2.exam-ambident",
          question: "What are ambident nucleophiles? Give one example.",
          modelAnswer: "Nucleophiles that can attack through two different atoms, e.g. cyanide (through C or N) or nitrite (through O or N).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "sn2.exam-ar",
          question:
            "**Assertion (A):** Alkyl halides react with KCN to give alkyl cyanides as the main product, but with AgCN they give isocyanides.\n**Reason (R):** KCN is ionic and provides free CN⁻, while AgCN is mainly covalent and only the nitrogen lone pair is free to attack.",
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
          id: "sn2.exam-faster",
          question: "Which reacts faster by SN2 in each pair, and why: (a) CH₃CH₂Br or (CH₃)₃CBr; (b) CH₃CH₂I or CH₃CH₂Cl?",
          modelAnswer: "(a) CH₃CH₂Br, because the primary carbon is less crowded than the tertiary one, so the nucleophile can approach it.\n(b) CH₃CH₂I, because the C–I bond is weaker and iodide is a better leaving group.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "sn2.exam-rate",
          question: "In an SN2 reaction, doubling [Nu⁻] while halving [RX] makes the rate",
          options: [
            { text: "stay the same", correct: true, feedback: "Yes. Rate = k[RX][Nu⁻]: 2 × ½ = 1." },
            { text: "double", feedback: "[RX] is halved too." },
            { text: "halve", feedback: "Both concentrations change." },
            { text: "quadruple", feedback: "Only [Nu⁻] doubles." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Nucleophilic substitution", meaning: "Replacement of the halogen in R–X by an electron-rich nucleophile." },
        { term: "SN2", meaning: "Bimolecular nucleophilic substitution: one step, backside attack, rate = k[RX][Nu⁻], inversion of configuration." },
        { term: "Ambident nucleophile", meaning: "A nucleophile that can attack through two different atoms (CN⁻, NO₂⁻)." },
      ],
      points: [
        "R–X + KOH(aq) → ROH; NaOR′ → ether; KCN → RCN; AgCN → RNC; KNO₂ → R–ONO; AgNO₂ → R–NO₂; NH₃ → amines; LiAlH₄ → RH.",
        "SN2 reactivity: CH₃X > 1° > 2° > 3° (steric hindrance).",
        "Leaving group: I⁻ > Br⁻ > Cl⁻.",
        "SN2 always gives inversion (Walden inversion).",
      ],
      mistakes: ["SN2 never racemises.", "KCN gives cyanides; AgCN gives isocyanides."],
      examTips: ["Draw the nucleophile entering opposite the halogen and the three groups flipping."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "sn2.p-sn2-order",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is most reactive by the SN2 mechanism?",
      "options": [
        {
          "text": "CH₃CH₂Br",
          "feedback": "Primary: slower than methyl."
        },
        {
          "text": "(CH₃)₃CBr",
          "feedback": "Most hindered: slowest by SN2."
        },
        {
          "text": "(CH₃)₂CHBr",
          "feedback": "Secondary: more hindered than methyl."
        },
        {
          "text": "CH₃Br",
          "correct": true,
          "feedback": "Least hindered carbon."
        }
      ]
    },
    {
      "id": "sn2.p-ambident",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What are ambident nucleophiles? Explain why haloalkanes give alkyl cyanides with KCN but isocyanides with AgCN.",
      "modelAnswer": "Ambident nucleophiles have two nucleophilic atoms through which they can attack, such as cyanide (C and N) and nitrite (O and N).\nKCN is ionic and gives free CN⁻ ions; attack through carbon forms the stronger C–C bond, so alkyl cyanides form.\nAgCN is mainly covalent, so the carbon is tied up with silver and only the nitrogen lone pair can attack, giving isocyanides."
    },
    {
      "id": "sn2.p-sn2-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Explain the SN2 mechanism using the reaction of chloromethane with hydroxide ion. Write its rate law, explain the stereochemical result, and arrange CH₃X, 1°, 2° and 3° halides in order of SN2 reactivity with a reason.",
      "modelAnswer": "In SN2, CH₃Cl + OH⁻ → CH₃OH + Cl⁻ happens in one step: OH⁻ attacks the carbon from the side opposite chlorine.\nThe C–O bond forms as the C–Cl bond breaks, through a transition state in which carbon is partly bonded to both.\nBoth reactants are in this step, so rate = k[CH₃Cl][OH⁻], a second-order reaction.\nThe backside attack makes the other three groups flip over, so the product has the inverted configuration.\nReactivity: CH₃X > 1° > 2° > 3°, because bulky groups hinder the nucleophile's approach to the carbon (steric hindrance)."
    },
    {
      "id": "sn2.p-ar-inversion",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** SN2 reactions of optically active haloalkanes give products with inverted configuration.\n**Reason (R):** In SN2, the nucleophile attacks the carbon from the side opposite the leaving group.",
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
      "id": "sn2.p-compare",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Which compound in each pair reacts faster by SN2? (a) CH₃CH₂CH₂Br and CH₃CH₂CH₂Cl; (b) (CH₃)₂CHCH₂Br and CH₃CH₂CH₂CH₂Br; (c) CH₃Br and CH₃CH₂Br. Give reasons.",
      "modelAnswer": "(a) CH₃CH₂CH₂Br reacts faster, because the C–Br bond is weaker than C–Cl and Br⁻ is a better leaving group.\n(b) CH₃CH₂CH₂CH₂Br reacts faster, because the branch on the next carbon in (CH₃)₂CHCH₂Br hinders the nucleophile's approach.\n(c) CH₃Br reacts faster, because the methyl carbon is less hindered than the primary carbon of ethyl bromide."
    },
    {
      "id": "sn2.p-ar-agno2",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Haloalkanes react with AgNO₂ to give nitroalkanes as the main product.\n**Reason (R):** In AgNO₂, the nitrite ion attacks through nitrogen.",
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
      "id": "sn2.p-kcn-chain",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "How would you convert ethyl bromide into propanoic acid, using a nucleophilic substitution step? Write the equations.",
      "modelAnswer": "React ethyl bromide with alcoholic KCN: C₂H₅Br + KCN → C₂H₅CN + KBr, adding one carbon.\nHydrolyse the nitrile with dilute acid: C₂H₅CN + 2H₂O + H⁺ → C₂H₅COOH + NH₄⁺."
    },
    {
      "id": "sn2.p-case-ambident",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A chemist reacts 1-bromobutane separately with four reagents: (1) KCN in ethanol; (2) AgCN; (3) KNO₂; (4) AgNO₂.",
      "parts": [
        {
          "kind": "mcq",
          "id": "sn2.p-case-ambident-1",
          "question": "Reagent 1 gives mainly",
          "options": [
            {
              "text": "butanol",
              "feedback": "No OH⁻ present."
            },
            {
              "text": "butane",
              "feedback": "No reduction."
            },
            {
              "text": "pentanenitrile, CH₃(CH₂)₃CN",
              "correct": true,
              "feedback": "Attack through C."
            },
            {
              "text": "butyl isocyanide",
              "feedback": "That's from AgCN."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "sn2.p-case-ambident-2",
          "question": "Reagent 2 gives mainly",
          "options": [
            {
              "text": "butyl nitrite",
              "feedback": "That's from KNO₂."
            },
            {
              "text": "butyl isocyanide, CH₃(CH₂)₃NC",
              "correct": true,
              "feedback": "Attack through N."
            },
            {
              "text": "1-nitrobutane",
              "feedback": "That's from AgNO₂."
            },
            {
              "text": "pentanenitrile",
              "feedback": "That's from KCN."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "sn2.p-case-ambident-3",
          "question": "Reagent 3 gives mainly",
          "options": [
            {
              "text": "butyl isocyanide",
              "feedback": "No cyanide."
            },
            {
              "text": "but-1-ene",
              "feedback": "Substitution occurs."
            },
            {
              "text": "butyl nitrite, CH₃(CH₂)₃ONO",
              "correct": true,
              "feedback": "Attack through O."
            },
            {
              "text": "1-nitrobutane",
              "feedback": "That's from AgNO₂."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "sn2.p-case-ambident-4",
          "question": "Reagent 4 gives mainly",
          "options": [
            {
              "text": "butanal",
              "feedback": "No oxidation."
            },
            {
              "text": "butyl nitrite",
              "feedback": "That's from KNO₂."
            },
            {
              "text": "1-nitrobutane, CH₃(CH₂)₃NO₂",
              "correct": true,
              "feedback": "Attack through N."
            },
            {
              "text": "pentanenitrile",
              "feedback": "No cyanide."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
