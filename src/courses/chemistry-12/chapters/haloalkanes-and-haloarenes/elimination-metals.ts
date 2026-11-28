import type { Topic } from "../../schema";
import { ar } from "../shared";

export const eliminationMetals: Topic = {
  id: "elimination-metals",
  title: "Elimination and reaction with metals",
  summary: "Hot alcoholic KOH pulls off HX to make an alkene; magnesium in dry ether turns a halide into a Grignard reagent; sodium joins two alkyl groups together.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["Bromoethane with aqueous KOH gives ethanol. Bromoethane with KOH dissolved in hot ethanol gives ethene gas instead."],
      question: {
        kind: "mcq",
        id: "elimination-metals.alc",
        question: "What changes in alcoholic KOH?",
        options: [
          {
            text: "Ethoxide/hydroxide acts as a base and removes H and Br from neighbouring carbons (elimination)",
            correct: true,
            feedback: "Yes. In aqueous solution OH⁻ acts mostly as a nucleophile; in hot alcohol, as a base.",
          },
          { text: "Ethanol reacts with bromoethane to make ethene", feedback: "Ethanol is the solvent; the base causes elimination." },
          { text: "KOH decomposes", feedback: "KOH stays intact; it removes HBr." },
        ],
      },
    },
    {
      type: "name-it",
      term: "β-Elimination (dehydrohalogenation)",
      statement:
        "A haloalkane with a β-hydrogen, heated with **alcoholic KOH**, loses HX: a hydrogen from the β-carbon and the halogen from the α-carbon are removed, giving an **alkene**. $\\ce{CH3CH2Br + KOH(alc) -> CH2=CH2 + KBr + H2O}$. This is **β-elimination** or **dehydrohalogenation**.",
    },
    {
      type: "chat",
      messages: [
        "If there are β-hydrogens on more than one side, more than one alkene can form. **Zaitsev's (Saytzeff's) rule**: the **more substituted alkene** (fewer hydrogens on the double-bond carbons) is the main product.",
        "2-Bromobutane gives mainly **but-2-ene** (about 80%) and some but-1-ene (about 20%).",
        "Substitution and elimination compete. Primary halides prefer SN2; tertiary halides prefer elimination or SN1; a bulky, strong base favours elimination.",
      ],
    },
    {
      type: "predict",
      messages: ["2-Bromo-2-methylbutane, $\\ce{CH3CBr(CH3)CH2CH3}$, is heated with alcoholic KOH."],
      question: {
        kind: "mcq",
        id: "elimination-metals.zaitsev",
        question: "The main product is",
        options: [
          { text: "2-methylbut-2-ene", correct: true, feedback: "Yes. The more substituted alkene, (CH₃)₂C=CHCH₃." },
          { text: "2-methylbut-1-ene", feedback: "That's the less substituted (minor) alkene." },
          { text: "2-methylbutan-2-ol", feedback: "That's substitution, favoured by aqueous KOH." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Grignard reagents",
      statement:
        "Haloalkanes react with **magnesium in dry ether** to give **alkylmagnesium halides, RMgX**, the Grignard reagents (Victor Grignard, 1900): $\\ce{CH3CH2Br + Mg ->[dry ether] CH3CH2MgBr}$. The C–Mg bond is covalent but highly polar (carbon negative); the Mg–X bond is ionic. They react with any source of protons (water, alcohols, amines) to give hydrocarbons: $\\ce{RMgX + H2O -> RH + Mg(OH)X}$. So all moisture must be excluded.",
    },
    {
      type: "chat",
      messages: [
        "**Wurtz reaction**: alkyl halides with **sodium in dry ether** give hydrocarbons with **double** the number of carbon atoms: $\\ce{2CH3Br + 2Na ->[dry ether] CH3-CH3 + 2NaBr}$.",
      ],
    },
    {
      type: "trap",
      messages: ["A student prepares CH₃MgBr in ether that hasn't been dried, and gets methane gas instead."],
      question: {
        kind: "mcq",
        id: "elimination-metals.water",
        question: "What happened?",
        options: [
          {
            text: "Water in the ether protonated the Grignard reagent: CH₃MgBr + H₂O → CH₄ + Mg(OH)Br",
            correct: true,
            feedback: "Yes. Grignard reagents are destroyed by any trace of water.",
          },
          { text: "Ether oxidised the reagent", feedback: "Ether is the solvent; water is the culprit." },
          { text: "Magnesium was too pure", feedback: "The problem is moisture." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Give the main product: (a) 2-bromopentane + alcoholic KOH; (b) 1-bromopropane + Mg (dry ether), then water; (c) 2 C₂H₅Br + 2Na (dry ether).",
      steps: [
        "(a) Zaitsev: the more substituted alkene, pent-2-ene (CH₃CH=CHCH₂CH₃), is the major product.",
        "(b) CH₃CH₂CH₂MgBr forms, then water protonates it: propane, CH₃CH₂CH₃.",
        "(c) Wurtz: two ethyl groups join, giving butane, C₄H₁₀.",
      ],
      answer: "Pent-2-ene; propane; butane.",
    },
    {
      type: "explain-it",
      id: "elimination-metals.explain",
      prompt: "What is dehydrohalogenation? State Zaitsev's rule with an example. How are Grignard reagents prepared, and why must they be kept dry?",
      modelAnswer:
        "Dehydrohalogenation, or β-elimination, is the removal of a hydrogen atom from the β-carbon and a halogen from the α-carbon of a haloalkane, by heating with alcoholic KOH, to give an alkene. Zaitsev's rule states that when more than one alkene can form, the more highly substituted alkene (with fewer hydrogens on the double-bonded carbons) is the major product; for example 2-bromobutane gives mainly but-2-ene rather than but-1-ene. Grignard reagents, RMgX, are prepared by reacting a haloalkane with magnesium metal in dry ether. They must be kept dry because they react with any source of protons, including water, to form hydrocarbons: RMgX + H₂O → RH + Mg(OH)X.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "elimination-metals.exam-wurtz",
          question: "What is the product when bromomethane is treated with sodium in dry ether?",
          modelAnswer: "Ethane (Wurtz reaction).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "elimination-metals.exam-ar",
          question:
            "**Assertion (A):** 2-Bromobutane on heating with alcoholic KOH gives but-2-ene as the major product.\n**Reason (R):** The more substituted alkene is more stable and forms preferentially.",
          options: ar(0, [
            "Correct. Zaitsev's rule.",
            "R explains A.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "elimination-metals.exam-aq-alc",
          question: "What products does bromoethane give with (a) aqueous KOH and (b) alcoholic KOH? Name the type of reaction in each case.",
          modelAnswer: "(a) With aqueous KOH it gives ethanol by nucleophilic substitution.\n(b) With alcoholic KOH it gives ethene by β-elimination (dehydrohalogenation).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "elimination-metals.exam-alkenes",
          question: "How many different alkenes (counting structural isomers only) can form from 2-bromobutane by dehydrohalogenation?",
          options: [
            { text: "2", correct: true, feedback: "But-1-ene and but-2-ene." },
            { text: "1", feedback: "β-hydrogens on both sides give two alkenes." },
            { text: "3", feedback: "Only two structural isomers (but-2-ene also has cis/trans forms)." },
            { text: "0", feedback: "It has β-hydrogens, so elimination is possible." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Dehydrohalogenation", meaning: "Loss of HX from a haloalkane (H from β-carbon, X from α-carbon) with alcoholic KOH to give an alkene." },
        { term: "Zaitsev's rule", meaning: "In dehydrohalogenation, the more substituted alkene is the major product." },
        { term: "Grignard reagent", meaning: "An alkylmagnesium halide, RMgX, made from R–X and Mg in dry ether." },
        { term: "Wurtz reaction", meaning: "2R–X + 2Na (dry ether) → R–R + 2NaX." },
      ],
      points: [
        "Aqueous KOH: substitution (alcohol). Alcoholic KOH: elimination (alkene).",
        "2-Bromobutane → but-2-ene (≈80%) + but-1-ene (≈20%).",
        "RMgX + H₂O → RH + Mg(OH)X: keep dry. C–Mg bond polar covalent, Mg–X ionic.",
        "1° halides favour SN2; 3° favour elimination/SN1; bulky strong bases favour elimination.",
      ],
      mistakes: ["Don't confuse aqueous and alcoholic KOH.", "Wurtz doubles the carbon count."],
      examTips: ["For Zaitsev questions, write every β-hydrogen alkene and pick the most substituted."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "elimination-metals.p-ar-grignard",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Grignard reagents must be prepared in dry ether.\n**Reason (R):** Grignard reagents react with water to form hydrocarbons.",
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
      "id": "elimination-metals.p-zaitsev",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What is dehydrohalogenation? State Zaitsev's rule, and give the main product from 2-bromobutane.",
      "modelAnswer": "Dehydrohalogenation is the removal of H from the β-carbon and X from the α-carbon of a haloalkane, by heating with alcoholic KOH, to give an alkene.\nZaitsev's rule: the more substituted alkene (with fewer hydrogens on the double-bonded carbons) is the main product.\nSo 2-bromobutane gives mainly but-2-ene (about 80%), with some but-1-ene."
    },
    {
      "id": "elimination-metals.p-wurtz",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "1-Bromopropane with sodium in dry ether gives",
      "options": [
        {
          "text": "propene",
          "feedback": "That's elimination."
        },
        {
          "text": "hexane",
          "correct": true,
          "feedback": "Wurtz: two propyl groups join."
        },
        {
          "text": "propane",
          "feedback": "That needs a proton source."
        },
        {
          "text": "butane",
          "feedback": "Count: 3 + 3 = 6 carbons."
        }
      ]
    },
    {
      "id": "elimination-metals.p-aq-vs-alc",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What happens when 2-bromopropane is heated with (a) aqueous KOH, (b) alcoholic KOH?",
      "modelAnswer": "(a) With aqueous KOH, nucleophilic substitution gives propan-2-ol, CH₃CH(OH)CH₃.\n(b) With alcoholic KOH, dehydrohalogenation gives propene, CH₃CH=CH₂."
    },
    {
      "id": "elimination-metals.p-case-grignard",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A student prepares ethylmagnesium bromide by adding bromoethane to magnesium turnings in dry ether. A drop of water falls in by accident and a gas bubbles off.",
      "parts": [
        {
          "kind": "mcq",
          "id": "elimination-metals.p-case-grignard-1",
          "question": "The reagent formed is",
          "options": [
            {
              "text": "C₂H₅Mg",
              "feedback": "Halogen remains: RMgX."
            },
            {
              "text": "C₄H₁₀",
              "feedback": "That's a Wurtz product."
            },
            {
              "text": "MgBr₂ only",
              "feedback": "The ethyl group is bonded to Mg."
            },
            {
              "text": "C₂H₅MgBr",
              "correct": true,
              "feedback": "A Grignard reagent."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "elimination-metals.p-case-grignard-2",
          "question": "The gas formed with water is",
          "options": [
            {
              "text": "ethene",
              "feedback": "No elimination here."
            },
            {
              "text": "HBr",
              "feedback": "Mg(OH)Br forms."
            },
            {
              "text": "ethane",
              "correct": true,
              "feedback": "C₂H₅MgBr + H₂O → C₂H₆ + Mg(OH)Br."
            },
            {
              "text": "hydrogen",
              "feedback": "The proton goes to the ethyl group."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "elimination-metals.p-case-grignard-3",
          "question": "In C₂H₅MgBr, the C–Mg bond is",
          "options": [
            {
              "text": "non-polar",
              "feedback": "Mg is electropositive, so it's polar."
            },
            {
              "text": "purely ionic",
              "feedback": "The Mg–Br bond is the ionic one."
            },
            {
              "text": "covalent but highly polar, with carbon negative",
              "correct": true,
              "feedback": "Carbon pulls electrons from Mg."
            },
            {
              "text": "a hydrogen bond",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "elimination-metals.p-case-grignard-4",
          "question": "Ether must be dry because Grignard reagents",
          "options": [
            {
              "text": "explode in water",
              "feedback": "They're protonated."
            },
            {
              "text": "are oxidised by ether",
              "feedback": "Ether is the solvent."
            },
            {
              "text": "react with any source of protons",
              "correct": true,
              "feedback": "Water, alcohols, amines."
            },
            {
              "text": "dissolve in water",
              "feedback": "They react, not just dissolve."
            }
          ]
        }
      ]
    },
    {
      "id": "elimination-metals.p-elim-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain β-elimination with an example and state Zaitsev's rule. Explain how the nature of the alkyl halide and of the base decides whether substitution or elimination occurs. Write the Wurtz reaction.",
      "modelAnswer": "β-Elimination (dehydrohalogenation) removes H from the β-carbon and X from the α-carbon on heating with alcoholic KOH: CH₃CH₂Br → CH₂=CH₂ + HBr.\nZaitsev's rule: the more substituted alkene is the major product, so 2-bromobutane gives mainly but-2-ene.\nPrimary halides tend to react by SN2, while tertiary halides tend to undergo elimination or SN1, because the crowded carbon resists attack.\nA bulky or strong base favours elimination, because it removes a proton more easily than it reaches the carbon.\nIn the Wurtz reaction, alkyl halides react with sodium in dry ether to give an alkane with twice as many carbons: 2CH₃Br + 2Na → C₂H₆ + 2NaBr."
    },
    {
      "id": "elimination-metals.p-major",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "2-Bromo-3-methylbutane with alcoholic KOH gives mainly",
      "options": [
        {
          "text": "3-methylbut-1-ene",
          "feedback": "Less substituted: minor."
        },
        {
          "text": "2-methylbutan-2-ol",
          "feedback": "That's substitution, and it would be at the wrong carbon."
        },
        {
          "text": "2-methylbut-2-ene",
          "correct": true,
          "feedback": "Most substituted alkene (Zaitsev)."
        },
        {
          "text": "2-methylbut-1-ene",
          "feedback": "Not formed directly from this halide."
        }
      ]
    },
    {
      "id": "elimination-metals.p-grignard-to-alkane",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "How would you convert 2-bromopropane into propane? Write the equations.",
      "modelAnswer": "Make the Grignard reagent with magnesium in dry ether: CH₃CHBrCH₃ + Mg → (CH₃)₂CHMgBr.\nThen add water: (CH₃)₂CHMgBr + H₂O → CH₃CH₂CH₃ + Mg(OH)Br."
    },
    {
      "id": "elimination-metals.p-case-zaitsev",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "2-Bromobutane is heated with ethanolic KOH. Gas chromatography shows two alkenes: about 80% of one and 20% of the other.",
      "parts": [
        {
          "kind": "mcq",
          "id": "elimination-metals.p-case-zaitsev-1",
          "question": "The 80% product is",
          "options": [
            {
              "text": "butane",
              "feedback": "No reduction."
            },
            {
              "text": "butan-2-ol",
              "feedback": "Substitution product, favoured by aqueous KOH."
            },
            {
              "text": "but-2-ene",
              "correct": true,
              "feedback": "More substituted alkene."
            },
            {
              "text": "but-1-ene",
              "feedback": "The minor product."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "elimination-metals.p-case-zaitsev-2",
          "question": "This follows",
          "options": [
            {
              "text": "the peroxide effect",
              "feedback": "That's HBr addition."
            },
            {
              "text": "Markovnikov's rule",
              "feedback": "That's for addition."
            },
            {
              "text": "Zaitsev's rule",
              "correct": true,
              "feedback": "More substituted alkene preferred."
            },
            {
              "text": "Hückel's rule",
              "feedback": "That's aromaticity."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "elimination-metals.p-case-zaitsev-3",
          "question": "The hydrogen removed comes from",
          "options": [
            {
              "text": "the oxygen of KOH",
              "feedback": "From the haloalkane."
            },
            {
              "text": "a β-carbon",
              "correct": true,
              "feedback": "β-Elimination."
            },
            {
              "text": "the α-carbon",
              "feedback": "The α-carbon loses Br."
            },
            {
              "text": "the solvent",
              "feedback": "From the haloalkane."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "elimination-metals.p-case-zaitsev-4",
          "question": "But-2-ene can exist as",
          "options": [
            {
              "text": "a racemic mixture",
              "feedback": "No chiral centre."
            },
            {
              "text": "enantiomers",
              "feedback": "It's not chiral."
            },
            {
              "text": "cis and trans isomers",
              "correct": true,
              "feedback": "Each C=C carbon has two different groups."
            },
            {
              "text": "only one form",
              "feedback": "Geometrical isomers exist."
            }
          ]
        }
      ]
    },
    {
      "id": "elimination-metals.p-synthesis",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Starting from 1-bromopropane, explain how you would prepare (a) propene, (b) propan-1-ol, (c) hexane, (d) propane, (e) butanenitrile. Give reagents and conditions.",
      "modelAnswer": "(a) Propene: heat with alcoholic KOH (dehydrohalogenation).\n(b) Propan-1-ol: heat with aqueous KOH (nucleophilic substitution, SN2).\n(c) Hexane: sodium in dry ether (Wurtz reaction), joining two propyl groups.\n(d) Propane: magnesium in dry ether to give propylmagnesium bromide, then water.\n(e) Butanenitrile: alcoholic KCN, which adds one carbon (CH₃CH₂CH₂CN)."
    },
  ],
  // practice-bank:end
};
