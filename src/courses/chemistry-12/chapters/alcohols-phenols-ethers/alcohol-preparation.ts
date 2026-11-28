import type { Topic } from "../../schema";
import { ar } from "../shared";

export const alcoholPreparation: Topic = {
  id: "alcohol-preparation",
  title: "Preparing alcohols",
  summary: "Add water across an alkene, reduce a carbonyl compound, or build a bigger carbon skeleton with a Grignard reagent: three families of routes to alcohols.",
  minutes: 17,
  screens: [
    {
      type: "hook",
      messages: ["Propene can be turned into an alcohol in two ways. With dilute acid you get propan-2-ol; with diborane followed by alkaline H₂O₂ you get propan-1-ol."],
      question: {
        kind: "mcq",
        id: "alcohol-preparation.two",
        question: "Why do they give different alcohols?",
        options: [
          {
            text: "Acid hydration follows Markovnikov's rule; hydroboration–oxidation adds water the opposite way",
            correct: true,
            feedback: "Yes. Choosing the method lets you choose where the –OH ends up.",
          },
          { text: "Diborane is a stronger acid", feedback: "Diborane isn't acting as a Brønsted acid; boron adds to the less substituted carbon." },
          { text: "One of them is an error", feedback: "Both are standard methods." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**1. Acid-catalysed hydration of alkenes.** $\\ce{CH3CH=CH2 + H2O ->[H+] CH3CH(OH)CH3}$. Mechanism: (i) the alkene is protonated to the more stable carbocation; (ii) water attacks the carbocation; (iii) loss of H⁺ gives the alcohol. So addition follows **Markovnikov's rule**.",
        "**2. Hydroboration–oxidation.** Diborane, (BH₃)₂, adds to the alkene to give a trialkylborane, which is oxidised by **H₂O₂ in NaOH**. Boron goes to the carbon with **more** hydrogens, so the –OH ends up there: the net result is **anti-Markovnikov** addition of water. Propene gives **propan-1-ol** in excellent yield. (H. C. Brown, Nobel Prize 1979.)",
      ],
    },
    {
      type: "name-it",
      term: "From carbonyl compounds by reduction",
      statement:
        "Aldehydes and ketones are reduced by **H₂ with Pd, Pt or Ni**, or by **NaBH₄** or **LiAlH₄**: aldehydes give **primary** alcohols, ketones give **secondary** alcohols. Carboxylic acids are reduced to primary alcohols by the strong reductant **LiAlH₄**; because LiAlH₄ is expensive, acids are commercially first converted to **esters**, which are reduced by hydrogen with a catalyst (catalytic hydrogenation).",
    },
    {
      type: "chat",
      messages: [
        "**3. From Grignard reagents.** RMgX adds to the C=O of an aldehyde or ketone; hydrolysis then gives an alcohol with a **new C–C bond**.",
        "With **methanal (HCHO)** → a **primary** alcohol; with **any other aldehyde** → a **secondary** alcohol; with a **ketone** → a **tertiary** alcohol. For example, CH₃MgBr + HCHO then H₂O gives ethanol; CH₃MgBr + CH₃COCH₃ then H₂O gives 2-methylpropan-2-ol.",
      ],
    },
    {
      type: "predict",
      messages: ["You want a tertiary alcohol, 2-methylbutan-2-ol, $\\ce{(CH3)2C(OH)CH2CH3}$, from a Grignard reagent."],
      question: {
        kind: "mcq",
        id: "alcohol-preparation.grignard",
        question: "Which pair works?",
        options: [
          { text: "C₂H₅MgBr + propanone, then hydrolysis", correct: true, feedback: "Yes. The ethyl group adds to the C=O carbon of (CH₃)₂CO." },
          { text: "CH₃MgBr + methanal", feedback: "That gives ethanol, a primary alcohol." },
          { text: "C₂H₅MgBr + ethanal", feedback: "An aldehyde other than methanal gives a secondary alcohol: butan-2-ol." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student tries to reduce ethanoic acid to ethanol using NaBH₄."],
      question: {
        kind: "mcq",
        id: "alcohol-preparation.nabh4",
        question: "What's the problem?",
        options: [
          {
            text: "NaBH₄ is too weak to reduce carboxylic acids; LiAlH₄ is needed (or convert to an ester and hydrogenate)",
            correct: true,
            feedback: "Yes. NaBH₄ reduces aldehydes and ketones, not acids.",
          },
          { text: "NaBH₄ gives propanol", feedback: "No carbons are added by reduction." },
          { text: "Ethanoic acid is already an alcohol", feedback: "It's a carboxylic acid." },
        ],
      },
    },
    {
      type: "worked",
      problem: "How would you prepare: (a) propan-1-ol from propene; (b) propan-2-ol from propanone; (c) 2-methylpropan-2-ol from a Grignard reagent?",
      steps: [
        "(a) Hydroboration–oxidation: propene + (BH₃)₂, then H₂O₂/OH⁻ → CH₃CH₂CH₂OH (anti-Markovnikov).",
        "(b) Reduce the ketone: CH₃COCH₃ + NaBH₄ (or H₂/Ni) → CH₃CH(OH)CH₃.",
        "(c) CH₃MgBr + CH₃COCH₃ → adduct; hydrolysis with dilute acid → (CH₃)₃COH.",
      ],
      answer: "(a) hydroboration–oxidation; (b) NaBH₄ or catalytic hydrogenation; (c) methylmagnesium bromide with propanone, then hydrolysis.",
    },
    {
      type: "explain-it",
      id: "alcohol-preparation.explain",
      prompt: "Explain, with equations, how alcohols are prepared from alkenes by (a) acid-catalysed hydration and (b) hydroboration–oxidation. How do the products differ for propene?",
      modelAnswer:
        "(a) In acid-catalysed hydration, the alkene reacts with water in the presence of an acid: the alkene is first protonated to the more stable carbocation, water then attacks the carbocation, and loss of a proton gives the alcohol. The addition follows Markovnikov's rule, so propene gives propan-2-ol: CH₃CH=CH₂ + H₂O → CH₃CH(OH)CH₃. (b) In hydroboration–oxidation, diborane adds to the alkene, boron attaching to the less substituted carbon, to give a trialkylborane, which is then oxidised by hydrogen peroxide in aqueous sodium hydroxide. The net result is anti-Markovnikov addition of water, so propene gives propan-1-ol, CH₃CH₂CH₂OH.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "alcohol-preparation.exam-methanal",
          question: "Which alcohol is formed when CH₃MgBr reacts with methanal followed by hydrolysis?",
          modelAnswer: "Ethanol (a primary alcohol).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "alcohol-preparation.exam-ar",
          question:
            "**Assertion (A):** Hydroboration–oxidation of propene gives propan-1-ol.\n**Reason (R):** Addition of water in hydroboration–oxidation follows Markovnikov's rule.",
          options: ar(2, [
            "R is false: it is anti-Markovnikov.",
            "R is false.",
            "Correct. A is true; R is false.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "alcohol-preparation.exam-ketone",
          question: "Name the class of alcohol formed when a Grignard reagent reacts with (a) methanal, (b) ethanal, (c) propanone.",
          modelAnswer: "(a) Methanal gives a primary alcohol and (b) ethanal (or any other aldehyde) gives a secondary alcohol.\n(c) Propanone (a ketone) gives a tertiary alcohol.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "alcohol-preparation.exam-acid",
          question: "Commercially, carboxylic acids are converted to alcohols by",
          options: [
            { text: "first making esters, then catalytic hydrogenation", correct: true, feedback: "LiAlH₄ is too expensive on a large scale." },
            { text: "LiAlH₄ directly", feedback: "Works, but too costly commercially." },
            { text: "NaBH₄", feedback: "Too weak for acids." },
            { text: "Grignard reagents", feedback: "They react with the acidic H instead." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Hydroboration–oxidation", meaning: "Addition of (BH₃)₂ to an alkene, then oxidation by H₂O₂/OH⁻; anti-Markovnikov addition of water." }],
      points: [
        "Acid hydration: Markovnikov (propene → propan-2-ol); mechanism via carbocation.",
        "Hydroboration–oxidation: anti-Markovnikov (propene → propan-1-ol).",
        "Reduction: aldehyde → 1° alcohol; ketone → 2° alcohol (H₂/Pd, NaBH₄, LiAlH₄). Acids → 1° alcohols with LiAlH₄; commercially via esters + H₂/catalyst.",
        "Grignard: HCHO → 1°; other aldehydes → 2°; ketones → 3° alcohols.",
      ],
      mistakes: ["NaBH₄ doesn't reduce carboxylic acids.", "Only methanal gives a primary alcohol with RMgX."],
      examTips: ["For a Grignard synthesis, split the target at the carbinol carbon: one piece is R in RMgX, the rest is the carbonyl compound."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "alcohol-preparation.p-hydroboration",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is hydroboration–oxidation? Give the product from propene.",
      "modelAnswer": "Diborane adds to an alkene to give a trialkylborane, which is oxidised by hydrogen peroxide in aqueous NaOH to an alcohol.\nThe net addition of water is anti-Markovnikov, so propene gives propan-1-ol."
    },
    {
      "id": "alcohol-preparation.p-prep-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe, with one equation each, how alcohols are prepared by (a) acid-catalysed hydration of alkenes, (b) reduction of aldehydes and ketones, and (c) Grignard reagents. Say which class of alcohol each Grignard route gives.",
      "modelAnswer": "(a) Alkenes react with water in the presence of acid by Markovnikov addition: CH₃CH=CH₂ + H₂O → CH₃CH(OH)CH₃.\n(b) Aldehydes are reduced to primary alcohols and ketones to secondary alcohols by H₂/Pd, NaBH₄ or LiAlH₄: CH₃CHO + H₂ → CH₃CH₂OH.\n(c) A Grignard reagent adds to a carbonyl compound and the adduct is hydrolysed: CH₃MgBr + HCHO → CH₃CH₂OMgBr → CH₃CH₂OH.\nMethanal gives a primary alcohol, and any other aldehyde gives a secondary alcohol.\nKetones give tertiary alcohols, for example CH₃MgBr with propanone gives 2-methylpropan-2-ol."
    },
    {
      "id": "alcohol-preparation.p-grignard-tert",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which pair gives a tertiary alcohol after hydrolysis?",
      "options": [
        {
          "text": "CH₃MgBr + HCHO",
          "feedback": "Methanal → primary alcohol."
        },
        {
          "text": "CH₃MgBr + CH₃COCH₃",
          "correct": true,
          "feedback": "Ketone → tertiary alcohol."
        },
        {
          "text": "CH₃MgBr + CH₃CHO",
          "feedback": "Other aldehydes → secondary alcohols."
        },
        {
          "text": "CH₃MgBr + H₂O",
          "feedback": "That gives methane."
        }
      ]
    },
    {
      "id": "alcohol-preparation.p-grignard-design",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Show how you would prepare (a) propan-2-ol and (b) 2-methylbutan-2-ol using Grignard reagents.",
      "modelAnswer": "(a) CH₃MgBr reacts with ethanal, CH₃CHO, and the adduct is hydrolysed to propan-2-ol, CH₃CH(OH)CH₃.\n(b) C₂H₅MgBr reacts with propanone, CH₃COCH₃ (or CH₃MgBr with butanone).\nHydrolysis of the adduct with dilute acid gives 2-methylbutan-2-ol, (CH₃)₂C(OH)CH₂CH₃."
    },
    {
      "id": "alcohol-preparation.p-case-hydration",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Two routes convert but-1-ene into alcohols: (1) dilute H₂SO₄ and water; (2) diborane, then H₂O₂ in aqueous NaOH.",
      "parts": [
        {
          "kind": "mcq",
          "id": "alcohol-preparation.p-case-hydration-1",
          "question": "Route 1 gives mainly",
          "options": [
            {
              "text": "butan-2-ol",
              "correct": true,
              "feedback": "Markovnikov."
            },
            {
              "text": "2-methylpropan-2-ol",
              "feedback": "Different skeleton."
            },
            {
              "text": "butanal",
              "feedback": "Not an alcohol."
            },
            {
              "text": "butan-1-ol",
              "feedback": "That's route 2."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alcohol-preparation.p-case-hydration-2",
          "question": "Route 2 gives mainly",
          "options": [
            {
              "text": "butan-2-ol",
              "feedback": "That's route 1."
            },
            {
              "text": "butane",
              "feedback": "No."
            },
            {
              "text": "but-2-ene",
              "feedback": "No."
            },
            {
              "text": "butan-1-ol",
              "correct": true,
              "feedback": "Anti-Markovnikov."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alcohol-preparation.p-case-hydration-3",
          "question": "In route 1, the first step is",
          "options": [
            {
              "text": "addition of boron",
              "feedback": "That's route 2."
            },
            {
              "text": "attack by water on the alkene",
              "feedback": "Water attacks the carbocation, second."
            },
            {
              "text": "protonation of the alkene to a carbocation",
              "correct": true,
              "feedback": "Electrophilic attack by H⁺."
            },
            {
              "text": "loss of water",
              "feedback": "That's dehydration."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alcohol-preparation.p-case-hydration-4",
          "question": "In route 2, boron attaches to",
          "options": [
            {
              "text": "both carbons",
              "feedback": "One B per alkene carbon pair."
            },
            {
              "text": "oxygen",
              "feedback": "It adds across C=C."
            },
            {
              "text": "the carbon with more hydrogen atoms",
              "correct": true,
              "feedback": "So –OH ends up there."
            },
            {
              "text": "the carbon with fewer hydrogen atoms",
              "feedback": "Opposite."
            }
          ]
        }
      ]
    },
    {
      "id": "alcohol-preparation.p-ester-reduce",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Commercially, carboxylic acids are reduced to alcohols by",
      "options": [
        {
          "text": "Zn/HCl",
          "feedback": "Not used."
        },
        {
          "text": "converting to esters, then hydrogenating with a catalyst",
          "correct": true,
          "feedback": "LiAlH₄ is too expensive."
        },
        {
          "text": "NaBH₄",
          "feedback": "Too weak."
        },
        {
          "text": "hot copper",
          "feedback": "That dehydrogenates alcohols."
        }
      ]
    },
    {
      "id": "alcohol-preparation.p-mechanism-hydration",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write the mechanism of the acid-catalysed hydration of ethene to ethanol.",
      "modelAnswer": "Step 1: ethene is protonated by H₃O⁺ to form the ethyl carbocation, CH₃CH₂⁺ (electrophilic attack).\nStep 2: a water molecule attacks the carbocation (nucleophilic attack), giving a protonated alcohol, CH₃CH₂OH₂⁺.\nStep 3: the protonated alcohol loses H⁺ (deprotonation) to give ethanol, CH₃CH₂OH."
    },
    {
      "id": "alcohol-preparation.p-case-synthesis",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A chemist needs three alcohols: propan-1-ol, propan-2-ol and 2-methylpropan-2-ol. Available: propene, propanone, methylmagnesium bromide, diborane, H₂O₂/NaOH, dilute acid, NaBH₄.",
      "parts": [
        {
          "kind": "mcq",
          "id": "alcohol-preparation.p-case-synthesis-1",
          "question": "Propan-1-ol is best made from",
          "options": [
            {
              "text": "propanone with NaBH₄",
              "feedback": "That gives propan-2-ol."
            },
            {
              "text": "propene by hydroboration–oxidation",
              "correct": true,
              "feedback": "Anti-Markovnikov."
            },
            {
              "text": "CH₃MgBr with propanone",
              "feedback": "That gives a tertiary alcohol."
            },
            {
              "text": "propene with dilute acid",
              "feedback": "That gives propan-2-ol."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alcohol-preparation.p-case-synthesis-2",
          "question": "Propan-2-ol can be made from",
          "options": [
            {
              "text": "propene by hydroboration–oxidation",
              "feedback": "That gives propan-1-ol."
            },
            {
              "text": "CH₃MgBr with propanone",
              "feedback": "That gives 2-methylpropan-2-ol."
            },
            {
              "text": "diborane alone",
              "feedback": "Oxidation step is needed and propene is the substrate."
            },
            {
              "text": "propanone with NaBH₄",
              "correct": true,
              "feedback": "Ketone → secondary alcohol."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alcohol-preparation.p-case-synthesis-3",
          "question": "2-Methylpropan-2-ol is made from",
          "options": [
            {
              "text": "propene by hydroboration–oxidation",
              "feedback": "That gives propan-1-ol."
            },
            {
              "text": "propanone with NaBH₄",
              "feedback": "That gives propan-2-ol."
            },
            {
              "text": "propene with dilute acid",
              "feedback": "That gives propan-2-ol."
            },
            {
              "text": "CH₃MgBr with propanone, then hydrolysis",
              "correct": true,
              "feedback": "Ketone + Grignard → 3° alcohol."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alcohol-preparation.p-case-synthesis-4",
          "question": "The Grignard step must be carried out",
          "options": [
            {
              "text": "in dilute acid",
              "feedback": "Acid comes only in the hydrolysis step."
            },
            {
              "text": "in ethanol",
              "feedback": "Alcohols destroy Grignard reagents."
            },
            {
              "text": "in water",
              "feedback": "Water destroys Grignard reagents."
            },
            {
              "text": "in dry ether, with acid added only afterwards",
              "correct": true,
              "feedback": "Water would destroy the reagent."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
