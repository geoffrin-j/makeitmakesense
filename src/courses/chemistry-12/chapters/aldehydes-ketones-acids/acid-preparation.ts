import type { Topic } from "../../schema";
import { ar } from "../shared";

export const acidPreparation: Topic = {
  id: "acid-preparation",
  title: "Preparing carboxylic acids",
  summary: "Oxidise alcohols, aldehydes or side chains; hydrolyse nitriles, amides, acid chlorides, anhydrides or esters; or add a Grignard reagent to dry ice.",
  minutes: 16,
  screens: [
    {
      type: "hook",
      messages: ["Toluene, ethylbenzene and propylbenzene are each heated with alkaline KMnO₄ and then acidified. All three give the same product."],
      question: {
        kind: "mcq",
        id: "acid-preparation.side-chain",
        question: "What is it?",
        options: [
          {
            text: "Benzoic acid: the whole side chain is oxidised down to –COOH, whatever its length",
            correct: true,
            feedback: "Yes. Any alkyl side chain with a benzylic hydrogen is cut back to –COOH.",
          },
          { text: "Three different acids with one, two and three carbons", feedback: "The chain is oxidised all the way to one carbon on the ring." },
          { text: "Phenol", feedback: "The ring keeps a carbon substituent." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**1. From primary alcohols and aldehydes**: oxidise with KMnO₄ (neutral, acidic or alkaline), K₂Cr₂O₇ or CrO₃ in acid: $\\ce{RCH2OH -> RCOOH}$.",
        "**2. From alkylbenzenes**: vigorous oxidation with chromic acid or acidic/alkaline KMnO₄ converts the side chain to –COOH, regardless of its length. Primary and secondary alkyl groups are oxidised this way; **tertiary** groups (with no benzylic H) are not.",
        "**3. From nitriles and amides**: nitriles are hydrolysed by dilute acid or base to amides, then to acids: $\\ce{RCN -> RCONH2}$ $\\ce{-> RCOOH}$ (dilute acid or base). Mild conditions stop at the amide.",
      ],
    },
    {
      type: "name-it",
      term: "From Grignard reagents",
      statement:
        "Grignard reagents react with **carbon dioxide (dry ice)** to form salts of carboxylic acids, which give the acids on acidification: $\\ce{RMgX + CO2 -> RCOOMgX}$, then $\\ce{RCOOMgX ->[H3O+] RCOOH}$. Since RMgX and RCN are both made from alkyl halides, both routes convert an alkyl halide into an acid with **one more carbon** atom (ascending the series).",
    },
    {
      type: "chat",
      messages: [
        "**4. From acyl halides and anhydrides**: hydrolysis with water gives the acid (or its salt with aqueous base). **5. From esters**: acidic hydrolysis gives the acid directly; basic hydrolysis (saponification) gives the carboxylate salt, which is acidified.",
      ],
    },
    {
      type: "predict",
      messages: ["Bromoethane is converted into a Grignard reagent, which is poured onto dry ice; then dilute acid is added."],
      question: {
        kind: "mcq",
        id: "acid-preparation.grignard",
        question: "The product is",
        options: [
          { text: "propanoic acid", correct: true, feedback: "Yes. Ethyl + CO₂ → C₂H₅COOH: one carbon more." },
          { text: "ethanoic acid", feedback: "CO₂ adds a carbon." },
          { text: "ethanol", feedback: "That would need methanal, not CO₂." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student oxidises tert-butylbenzene, C₆H₅C(CH₃)₃, with hot alkaline KMnO₄ to make benzoic acid."],
      question: {
        kind: "mcq",
        id: "acid-preparation.tert",
        question: "What happens?",
        options: [
          {
            text: "Little or no benzoic acid forms: the tert-butyl group has no benzylic hydrogen and resists oxidation",
            correct: true,
            feedback: "Yes. Side-chain oxidation needs a hydrogen on the carbon attached to the ring.",
          },
          { text: "Benzoic acid forms easily", feedback: "Tertiary groups aren't oxidised this way." },
          { text: "Phenol forms", feedback: "No." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Starting from bromobenzene, give two ways to make benzoic acid.",
      steps: [
        "Grignard route: C₆H₅Br + Mg (dry ether) → C₆H₅MgBr; add dry ice; then acid → C₆H₅COOH.",
        "A nitrile route won't work, because aryl halides don't undergo SN2 with CN⁻. The other way is to start from toluene instead: C₆H₅CH₃ + alkaline KMnO₄, then H₃O⁺ → C₆H₅COOH.",
      ],
      answer: "Grignard reagent + CO₂ then acid; or (from toluene) side-chain oxidation.",
    },
    {
      type: "explain-it",
      id: "acid-preparation.explain",
      prompt: "Describe four methods of preparing carboxylic acids, with an equation for each.",
      modelAnswer:
        "Primary alcohols and aldehydes are oxidised by KMnO₄ or K₂Cr₂O₇ in acid: CH₃CH₂OH → CH₃COOH. Alkylbenzenes are oxidised by chromic acid or alkaline KMnO₄ to aromatic acids, the whole side chain becoming –COOH: C₆H₅CH₃ → C₆H₅COOH. Nitriles are hydrolysed by dilute acid or alkali through amides to acids: CH₃CN + 2H₂O + H⁺ → CH₃COOH + NH₄⁺. Grignard reagents react with dry ice to give carboxylate salts, which on acidification give acids: CH₃MgBr + CO₂ → CH₃COOMgBr → CH₃COOH. Acids are also obtained by hydrolysing acyl halides, anhydrides and esters.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "acid-preparation.exam-toluene",
          question: "Name the product of oxidising ethylbenzene with alkaline KMnO₄ followed by acidification.",
          modelAnswer: "Benzoic acid.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "acid-preparation.exam-ar",
          question:
            "**Assertion (A):** Grignard reagents can be used to prepare carboxylic acids with one more carbon than the alkyl halide.\n**Reason (R):** Grignard reagents react with carbon dioxide to give carboxylate salts.",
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
          id: "acid-preparation.exam-nitrile",
          question: "How is ethanoic acid prepared from methyl bromide? Give two steps.",
          modelAnswer: "Methyl bromide reacts with KCN to give ethanenitrile, CH₃CN.\nHydrolysis of the nitrile with dilute acid gives ethanoic acid, CH₃COOH.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "acid-preparation.exam-ester",
          question: "Alkaline hydrolysis of ethyl ethanoate gives directly",
          options: [
            { text: "sodium ethanoate and ethanol", correct: true, feedback: "Saponification; acidify to get the acid." },
            { text: "ethanoic acid and ethanol", feedback: "That's acid hydrolysis." },
            { text: "ethanal", feedback: "No." },
            { text: "ethyl alcohol only", feedback: "The carboxylate forms too." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "1° alcohols / aldehydes + KMnO₄, K₂Cr₂O₇ or CrO₃ (acid) → RCOOH.",
        "Alkylbenzenes + chromic acid or KMnO₄ → benzoic acid (any 1°/2° side chain; tertiary not oxidised).",
        "RCN → (H⁺ or OH⁻, H₂O) RCONH₂ → RCOOH.",
        "RMgX + CO₂ (dry ice) → RCOOMgX → (H₃O⁺) RCOOH: one carbon more.",
        "Hydrolysis of acyl halides, anhydrides, esters (base → salt, then acidify).",
      ],
      mistakes: ["Tertiary alkyl side chains aren't oxidised.", "Saponification gives the salt, not the free acid."],
      examTips: ["Count carbons: KCN and CO₂ routes add one carbon."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "acid-preparation.p-grignard-co2",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How is ethanoic acid prepared from methylmagnesium bromide?",
      "modelAnswer": "Methylmagnesium bromide reacts with carbon dioxide (dry ice) to give CH₃COOMgBr.\nAcid hydrolysis of this salt gives ethanoic acid, CH₃COOH."
    },
    {
      "id": "acid-preparation.p-side",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which does NOT give benzoic acid on oxidation with alkaline KMnO₄?",
      "options": [
        {
          "text": "Isopropylbenzene",
          "feedback": "Has a benzylic H: gives benzoic acid."
        },
        {
          "text": "Ethylbenzene",
          "feedback": "Gives benzoic acid."
        },
        {
          "text": "Toluene",
          "feedback": "Gives benzoic acid."
        },
        {
          "text": "tert-Butylbenzene",
          "correct": true,
          "feedback": "No benzylic H."
        }
      ]
    },
    {
      "id": "acid-preparation.p-nitrile",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How is benzoic acid prepared from benzonitrile?",
      "modelAnswer": "Benzonitrile is hydrolysed by dilute acid (or alkali) first to benzamide, C₆H₅CONH₂.\nFurther hydrolysis gives benzoic acid (acidifying if alkali was used)."
    },
    {
      "id": "acid-preparation.p-case-ascend",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A chemist wants to make propanoic acid from bromoethane by two different routes, each adding one carbon atom.",
      "parts": [
        {
          "kind": "mcq",
          "id": "acid-preparation.p-case-ascend-1",
          "question": "Route 1 first uses",
          "options": [
            {
              "text": "Mg in dry ether",
              "feedback": "That's route 2."
            },
            {
              "text": "KCN, giving propanenitrile",
              "correct": true,
              "feedback": "Then hydrolysis."
            },
            {
              "text": "alcoholic KOH",
              "feedback": "That gives ethene."
            },
            {
              "text": "NaOH(aq)",
              "feedback": "That gives ethanol."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-preparation.p-case-ascend-2",
          "question": "Route 1 then needs",
          "options": [
            {
              "text": "acid hydrolysis",
              "correct": true,
              "feedback": "RCN → RCOOH."
            },
            {
              "text": "Clemmensen reduction",
              "feedback": "No."
            },
            {
              "text": "oxidation with PCC",
              "feedback": "No."
            },
            {
              "text": "decarboxylation",
              "feedback": "That removes a carbon."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-preparation.p-case-ascend-3",
          "question": "Route 2 uses",
          "options": [
            {
              "text": "Na in dry ether",
              "feedback": "That's Wurtz."
            },
            {
              "text": "HCN",
              "feedback": "No."
            },
            {
              "text": "Mg in dry ether, then dry ice, then acid",
              "correct": true,
              "feedback": "Grignard + CO₂."
            },
            {
              "text": "LiAlH₄",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "acid-preparation.p-case-ascend-4",
          "question": "Both routes produce an acid with",
          "options": [
            {
              "text": "one more carbon than the halide",
              "correct": true,
              "feedback": "C₂ → C₃."
            },
            {
              "text": "double the carbons",
              "feedback": "No."
            },
            {
              "text": "one fewer carbon",
              "feedback": "That's decarboxylation."
            },
            {
              "text": "the same number",
              "feedback": "One carbon is added."
            }
          ]
        }
      ]
    },
    {
      "id": "acid-preparation.p-prep-acid-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Describe five methods of preparing carboxylic acids, giving an example of each.",
      "modelAnswer": "Oxidation of primary alcohols or aldehydes with KMnO₄ or K₂Cr₂O₇: CH₃CH₂OH → CH₃COOH.\nOxidation of alkylbenzenes with alkaline KMnO₄ or chromic acid: C₆H₅CH₃ → C₆H₅COOH.\nHydrolysis of nitriles (via amides) with dilute acid or base: CH₃CN → CH₃COOH.\nGrignard reagents with dry ice, then acid: CH₃MgBr + CO₂ → CH₃COOH.\nHydrolysis of acyl halides, anhydrides or esters: CH₃COOC₂H₅ + H₂O → CH₃COOH + C₂H₅OH."
    },
    {
      "id": "acid-preparation.p-ar-grignard",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Grignard reagents must be added to dry ice, not water, to make carboxylic acids.\n**Reason (R):** Water would protonate the Grignard reagent to an alkane.",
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
  ],
  // practice-bank:end
};
