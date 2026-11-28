import type { Topic } from "../../schema";
import { ar } from "../shared";

export const haloalkanePreparation: Topic = {
  id: "haloalkane-preparation",
  title: "Preparing haloalkanes",
  summary: "Swap an –OH for a halogen, add HX across a double bond, or trade one halogen for another: three routes to alkyl halides.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["To turn ethanol into chloroethane, you can use HCl with ZnCl₂, PCl₅, PCl₃, or thionyl chloride (SOCl₂). Chemists usually prefer thionyl chloride."],
      question: {
        kind: "mcq",
        id: "haloalkane-preparation.socl2",
        question: "Why?",
        options: [
          {
            text: "Its by-products, SO₂ and HCl, are gases that escape, leaving pure alkyl chloride",
            correct: true,
            feedback: "Yes. $\\ce{R-OH + SOCl2 -> R-Cl + SO2 ^ + HCl ^}$. Nothing to separate.",
          },
          { text: "It is the cheapest reagent", feedback: "The advantage is easy purification, not cost." },
          { text: "It doesn't react with water", feedback: "It reacts vigorously with water. The point is the gaseous by-products." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**From alcohols.** The –OH group is replaced by a halogen. With concentrated HCl and anhydrous **ZnCl₂** (Groves' process) for 1° and 2° alcohols; tertiary alcohols react with concentrated HCl alone at room temperature.",
        "Bromides: constant-boiling HBr (48%), or NaBr + H₂SO₄. Iodides: NaI or KI in 95% orthophosphoric acid (not sulphuric acid, which would oxidise HI to I₂).",
        "With phosphorus halides: $\\ce{3R-OH + PCl3 -> 3R-Cl + H3PO3}$; $\\ce{R-OH + PCl5 -> R-Cl + POCl3 + HCl}$. Red phosphorus with Br₂ or I₂ makes PBr₃ or PI₃ in situ.",
      ],
    },
    {
      type: "name-it",
      term: "Reactivity of alcohols with HX",
      statement:
        "The order of reactivity of alcohols with a given haloacid is **3° > 2° > 1°**. The replacement of –OH by X is easiest when the intermediate carbocation is most stable. Aryl halides **cannot** be made this way, because the C–O bond in phenols has partial double-bond character and is hard to break.",
    },
    {
      type: "chat",
      messages: [
        "**From hydrocarbons.** (a) Free-radical halogenation of alkanes (Cl₂ or Br₂ with UV light or heat) gives a mixture of isomeric mono- and polyhalides, hard to separate: butane gives 1-chlorobutane and 2-chlorobutane.",
        "(b) Addition of HX to alkenes: propene + HBr gives mainly **2-bromopropane** by **Markovnikov's rule** (H adds to the carbon that already has more H). With peroxide, HBr adds the other way (1-bromopropane). Addition of Br₂ gives vic-dibromides, which decolourises bromine water: a test for unsaturation.",
      ],
    },
    {
      type: "predict",
      messages: ["$\\ce{CH3CH=CH2 + HBr ->}$ (no peroxide)."],
      question: {
        kind: "mcq",
        id: "haloalkane-preparation.markovnikov",
        question: "The major product is",
        options: [
          { text: "2-bromopropane", correct: true, feedback: "Yes. Markovnikov: H to the CH₂ end, Br to the middle carbon (via the more stable 2° carbocation)." },
          { text: "1-bromopropane", feedback: "That's the anti-Markovnikov product, formed with peroxide." },
          { text: "1,2-dibromopropane", feedback: "That comes from Br₂, not HBr." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Halogen exchange: Finkelstein and Swarts reactions",
      statement:
        "**Finkelstein reaction**: alkyl iodides from alkyl chlorides or bromides with **NaI in dry acetone**: $\\ce{R-Cl + NaI -> R-I + NaCl}$. NaCl or NaBr is insoluble in dry acetone and precipitates, driving the reaction forward (Le Chatelier). **Swarts reaction**: alkyl fluorides by heating an alkyl chloride or bromide with a metallic fluoride such as **AgF, Hg₂F₂, CoF₂ or SbF₃**: $\\ce{CH3Br + AgF -> CH3F + AgBr}$.",
    },
    {
      type: "trap",
      messages: ["A student tries to make 1-iodobutane by heating butan-1-ol with KI and concentrated H₂SO₄."],
      question: {
        kind: "mcq",
        id: "haloalkane-preparation.h2so4",
        question: "Why does this fail?",
        options: [
          {
            text: "H₂SO₄ oxidises the HI formed to iodine, so little iodoalkane forms; phosphoric acid is used instead",
            correct: true,
            feedback: "Yes. Orthophosphoric acid supplies H⁺ without oxidising HI.",
          },
          { text: "KI doesn't dissolve in acid", feedback: "Solubility isn't the issue; oxidation of HI is." },
          { text: "Alcohols don't react with HI", feedback: "They do; HI just mustn't be oxidised." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Suggest a way to make each from the given starting material: (a) 2-chloro-2-methylpropane from 2-methylpropan-2-ol; (b) iodoethane from bromoethane; (c) 2-bromopropane from propene.",
      steps: [
        "(a) A tertiary alcohol reacts with concentrated HCl at room temperature: $\\ce{(CH3)3COH + HCl -> (CH3)3CCl + H2O}$.",
        "(b) Finkelstein: $\\ce{C2H5Br + NaI ->[dry acetone] C2H5I + NaBr v}$.",
        "(c) Markovnikov addition of HBr (no peroxide): $\\ce{CH3CH=CH2 + HBr -> CH3CHBrCH3}$.",
      ],
      answer: "(a) conc. HCl; (b) NaI in dry acetone; (c) HBr without peroxide.",
    },
    {
      type: "explain-it",
      id: "haloalkane-preparation.explain",
      prompt: "Describe the Finkelstein and Swarts reactions with an equation for each. Why is thionyl chloride preferred for converting alcohols to alkyl chlorides?",
      modelAnswer:
        "In the Finkelstein reaction an alkyl chloride or bromide is treated with sodium iodide in dry acetone to give an alkyl iodide: R–Cl + NaI → R–I + NaCl. The sodium chloride or bromide formed is insoluble in dry acetone and precipitates, which drives the reaction forward. In the Swarts reaction an alkyl chloride or bromide is heated with a metallic fluoride such as AgF, Hg₂F₂, CoF₂ or SbF₃ to give an alkyl fluoride: CH₃Br + AgF → CH₃F + AgBr. Thionyl chloride is preferred because R–OH + SOCl₂ → R–Cl + SO₂ + HCl gives by-products that are both gases and escape, so the alkyl chloride is obtained pure.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "haloalkane-preparation.exam-order",
          question: "Arrange 1°, 2° and 3° alcohols in order of reactivity towards HCl.",
          modelAnswer: "3° > 2° > 1°.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "haloalkane-preparation.exam-ar",
          question:
            "**Assertion (A):** In the Finkelstein reaction, dry acetone is used as the solvent.\n**Reason (R):** NaCl and NaBr are insoluble in dry acetone and precipitate, driving the reaction forward.",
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
          id: "haloalkane-preparation.exam-free-radical",
          question: "Why is free-radical chlorination not a good method for preparing a single pure alkyl halide?",
          modelAnswer: "Chlorine radicals attack hydrogen atoms on different carbons, giving a mixture of isomeric monohalides.\nFurther substitution also gives polyhalogen compounds, and the mixture is hard to separate.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "haloalkane-preparation.exam-peroxide",
          question: "Propene reacts with HBr in the presence of benzoyl peroxide. The main product is",
          options: [
            { text: "1-bromopropane", correct: true, feedback: "Yes. Peroxide reverses the orientation (anti-Markovnikov)." },
            { text: "2-bromopropane", feedback: "That's without peroxide." },
            { text: "1,2-dibromopropane", feedback: "That needs Br₂." },
            { text: "propan-2-ol", feedback: "No water is involved." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Finkelstein reaction", meaning: "R–Cl/R–Br + NaI (dry acetone) → R–I + NaCl/NaBr (precipitates)." },
        { term: "Swarts reaction", meaning: "R–Cl/R–Br heated with AgF, Hg₂F₂, CoF₂ or SbF₃ → R–F." },
      ],
      formulas: [
        { tex: "\\ce{R-OH + SOCl2 -> R-Cl + SO2 + HCl}", note: "Preferred: gaseous by-products." },
        { tex: "\\ce{3R-OH + PCl3 -> 3R-Cl + H3PO3}", note: "Also PCl₅ → POCl₃ + HCl." },
      ],
      points: [
        "Alcohols + HX: 3° > 2° > 1°; HCl/ZnCl₂ (Groves); NaI/KI + H₃PO₄ for iodides (not H₂SO₄).",
        "Phenols can't be converted to aryl halides this way.",
        "Free-radical halogenation gives mixtures.",
        "HX + alkene: Markovnikov (no peroxide); HBr + peroxide: anti-Markovnikov.",
      ],
      mistakes: ["Don't use H₂SO₄ with KI.", "Peroxide effect applies to HBr only."],
      examTips: ["Name the reagent and the condition (dry acetone, anhydrous ZnCl₂, peroxide)."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "haloalkane-preparation.p-finkelstein",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The Finkelstein reaction converts an alkyl chloride into an alkyl iodide using",
      "options": [
        {
          "text": "AgF",
          "feedback": "That's the Swarts reaction (fluorides)."
        },
        {
          "text": "I₂ with UV light",
          "feedback": "That's not halogen exchange."
        },
        {
          "text": "NaI in dry acetone",
          "correct": true,
          "feedback": "NaCl precipitates and drives it forward."
        },
        {
          "text": "KI in conc. H₂SO₄",
          "feedback": "H₂SO₄ oxidises HI."
        }
      ]
    },
    {
      "id": "haloalkane-preparation.p-socl2",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why is thionyl chloride the preferred reagent for converting an alcohol into an alkyl chloride?",
      "modelAnswer": "R–OH + SOCl₂ → R–Cl + SO₂ + HCl.\nBoth by-products, SO₂ and HCl, are gases that escape, so pure alkyl chloride is left."
    },
    {
      "id": "haloalkane-preparation.p-case-alkene-hbr",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A student adds HBr to propene in two experiments: (1) in the dark with no additives; (2) in the presence of benzoyl peroxide. Different products are obtained.",
      "parts": [
        {
          "kind": "mcq",
          "id": "haloalkane-preparation.p-case-alkene-hbr-1",
          "question": "In experiment 1 the main product is",
          "options": [
            {
              "text": "1,2-dibromopropane",
              "feedback": "That needs Br₂."
            },
            {
              "text": "propan-2-ol",
              "feedback": "No water involved."
            },
            {
              "text": "2-bromopropane",
              "correct": true,
              "feedback": "Markovnikov addition."
            },
            {
              "text": "1-bromopropane",
              "feedback": "That's with peroxide."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "haloalkane-preparation.p-case-alkene-hbr-2",
          "question": "In experiment 2 the main product is",
          "options": [
            {
              "text": "2-bromopropane",
              "feedback": "Peroxide reverses the orientation."
            },
            {
              "text": "1-bromopropane",
              "correct": true,
              "feedback": "Peroxide effect: anti-Markovnikov."
            },
            {
              "text": "propane",
              "feedback": "No reduction occurs."
            },
            {
              "text": "allyl bromide",
              "feedback": "That's substitution at the allylic position."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "haloalkane-preparation.p-case-alkene-hbr-3",
          "question": "Markovnikov's rule says that H adds to the carbon that",
          "options": [
            {
              "text": "is attached to the halogen",
              "feedback": "No halogen at the start."
            },
            {
              "text": "has fewer hydrogen atoms",
              "feedback": "That's where Br goes."
            },
            {
              "text": "already has more hydrogen atoms",
              "correct": true,
              "feedback": "Br goes to the more substituted carbon."
            },
            {
              "text": "is in the middle of the chain",
              "feedback": "It's about H count."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "haloalkane-preparation.p-case-alkene-hbr-4",
          "question": "The peroxide effect is seen with",
          "options": [
            {
              "text": "HCl only",
              "feedback": "HBr only."
            },
            {
              "text": "HBr only",
              "correct": true,
              "feedback": "Not with HCl or HI."
            },
            {
              "text": "all hydrogen halides",
              "feedback": "Only HBr."
            },
            {
              "text": "Br₂",
              "feedback": "Br₂ adds to give dibromides."
            }
          ]
        }
      ]
    },
    {
      "id": "haloalkane-preparation.p-prep-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe, with one equation each, five ways of preparing haloalkanes.",
      "modelAnswer": "From alcohols with HX: R–OH + HCl → R–Cl + H₂O, using anhydrous ZnCl₂ for primary and secondary alcohols.\nFrom alcohols with phosphorus halides: 3R–OH + PCl₃ → 3R–Cl + H₃PO₃ (or PCl₅ → POCl₃ + HCl).\nFrom alcohols with thionyl chloride: R–OH + SOCl₂ → R–Cl + SO₂ + HCl.\nBy adding HX to alkenes: CH₃CH=CH₂ + HBr → CH₃CHBrCH₃ (Markovnikov).\nBy halogen exchange: R–Cl + NaI → R–I + NaCl in dry acetone (Finkelstein), or R–Br + AgF → R–F + AgBr (Swarts)."
    },
    {
      "id": "haloalkane-preparation.p-h3po4",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is orthophosphoric acid, not sulphuric acid, used with KI to convert an alcohol into an alkyl iodide?",
      "modelAnswer": "Concentrated sulphuric acid is an oxidising agent and would oxidise the HI formed to iodine.\nOrthophosphoric acid supplies the H⁺ needed without oxidising HI, so the alkyl iodide can form."
    },
    {
      "id": "haloalkane-preparation.p-conversions",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How will you bring about these conversions? (a) Ethanol to iodoethane; (b) propene to 1-bromopropane; (c) chloroethane to fluoroethane.",
      "modelAnswer": "(a) Heat ethanol with KI and 95% orthophosphoric acid (or red P and I₂): C₂H₅OH → C₂H₅I.\n(b) Add HBr in the presence of a peroxide (anti-Markovnikov): CH₃CH=CH₂ + HBr → CH₃CH₂CH₂Br.\n(c) Swarts reaction: heat chloroethane with AgF (or Hg₂F₂, CoF₂, SbF₃): C₂H₅Cl + AgF → C₂H₅F + AgCl."
    },
    {
      "id": "haloalkane-preparation.p-identify",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "A hydrocarbon C₅H₁₀ does not react with chlorine in the dark, but gives a single monochloro compound C₅H₉Cl in bright sunlight. Identify the hydrocarbon and explain each observation.",
      "modelAnswer": "C₅H₁₀ has one degree of unsaturation, so it is either an alkene or a cycloalkane.\nIt does not react with chlorine in the dark, so it has no C=C double bond to undergo addition: it is a cycloalkane.\nIn sunlight, chlorine forms radicals that substitute a hydrogen.\nOnly one monochloro product forms, so all ten hydrogens must be equivalent.\nThe hydrocarbon is cyclopentane, which gives chlorocyclopentane, C₅H₉Cl."
    },
  ],
  // practice-bank:end
};
