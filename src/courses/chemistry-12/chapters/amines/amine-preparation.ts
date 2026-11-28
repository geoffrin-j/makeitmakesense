import type { Topic } from "../../schema";
import { ar } from "../shared";

export const aminePreparation: Topic = {
  id: "amine-preparation",
  title: "Preparing amines",
  summary: "Reduce nitro compounds, nitriles or amides; let ammonia attack alkyl halides; or use Gabriel and Hoffmann methods to get clean primary amines.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["Heating an alkyl halide with ammonia seems like the simplest way to make an amine. But the product flask contains primary, secondary and tertiary amines and a quaternary salt."],
      question: {
        kind: "mcq",
        id: "amine-preparation.mixture",
        question: "Why a mixture?",
        options: [
          {
            text: "The amine formed is itself a nucleophile and reacts with more alkyl halide",
            correct: true,
            feedback: "Yes. Each amine is alkylated further. A large excess of ammonia favours the primary amine.",
          },
          { text: "Ammonia decomposes", feedback: "Ammonia stays; its products keep reacting." },
          { text: "The alkyl halide isomerises", feedback: "Over-alkylation is the cause." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**1. Reduction of nitro compounds**: H₂ with finely divided Ni, Pd or Pt, or metals in acid: **Sn + HCl** or **Fe scrap + HCl**. Iron with HCl is preferred: the FeCl₂ formed is hydrolysed, releasing HCl, so only a little acid is needed. C₆H₅NO₂ → C₆H₅NH₂ (aniline).",
        "**2. Ammonolysis of alkyl halides**: heating with ethanolic NH₃ in a sealed tube at 373 K gives a mixture: $\\ce{RX + NH3 -> RNH2}$, then $\\ce{R2NH}$, $\\ce{R3N}$ and $\\ce{R4N+X-}$. The free amine is obtained from its salt with a strong base. Aryl halides don't react this way.",
        "**3. Reduction of nitriles** with LiAlH₄ or catalytic hydrogenation gives primary amines with **one more carbon** (ascending the series). **4. Reduction of amides** with LiAlH₄ gives amines with the same carbon count.",
      ],
    },
    {
      type: "name-it",
      term: "Gabriel phthalimide synthesis",
      statement:
        "Phthalimide is treated with **ethanolic KOH** to form potassium phthalimide, which is heated with an **alkyl halide** to give an N-alkylphthalimide; **alkaline hydrolysis** releases the **primary amine**. It gives **pure primary amines**. It **can't** make aromatic primary amines, because aryl halides don't undergo nucleophilic substitution with the phthalimide anion.",
    },
    {
      type: "name-it",
      term: "Hoffmann bromamide degradation",
      statement:
        "An **amide** is treated with **Br₂ in aqueous or ethanolic NaOH**: $\\ce{RCONH2 + Br2 + 4NaOH}$ $\\ce{-> RNH2 + Na2CO3}$ $\\ce{+ 2NaBr + 2H2O}$. The alkyl or aryl group migrates from the carbonyl carbon to nitrogen, and the amine has **one carbon fewer** than the amide (descending the series).",
    },
    {
      type: "predict",
      messages: ["Benzamide, C₆H₅CONH₂, is warmed with Br₂ and NaOH."],
      question: {
        kind: "mcq",
        id: "amine-preparation.hoffmann",
        question: "The amine formed is",
        options: [
          { text: "aniline, C₆H₅NH₂", correct: true, feedback: "One carbon fewer than benzamide." },
          { text: "benzylamine, C₆H₅CH₂NH₂", feedback: "That would keep the carbon: LiAlH₄ reduction does that." },
          { text: "no amine: aromatic amides don't react", feedback: "They do." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student plans to make aniline by Gabriel synthesis from bromobenzene."],
      question: {
        kind: "mcq",
        id: "amine-preparation.gabriel",
        question: "Why won't it work?",
        options: [
          {
            text: "Bromobenzene doesn't undergo nucleophilic substitution with the phthalimide anion",
            correct: true,
            feedback: "Yes. Make aniline by reducing nitrobenzene instead.",
          },
          { text: "Phthalimide doesn't react with KOH", feedback: "It does." },
          { text: "Aniline is a secondary amine", feedback: "It's primary." },
        ],
      },
    },
    {
      type: "worked",
      problem: "How would you prepare: (a) ethanamine from methyl bromide (one carbon more); (b) methanamine from ethanamide (one carbon fewer); (c) aniline from benzene?",
      steps: [
        "(a) CH₃Br + KCN → CH₃CN; reduce with LiAlH₄ (or H₂/Ni) → CH₃CH₂NH₂.",
        "(b) Hoffmann bromamide: CH₃CONH₂ + Br₂ + 4NaOH → CH₃NH₂.",
        "(c) Nitrate benzene (conc. HNO₃/H₂SO₄) → nitrobenzene; reduce with Fe + HCl → aniline.",
      ],
      answer: "Nitrile reduction; Hoffmann bromamide degradation; nitration then reduction.",
    },
    {
      type: "explain-it",
      id: "amine-preparation.explain",
      prompt: "Describe Gabriel phthalimide synthesis and Hoffmann bromamide degradation. What is the advantage of each, and the limitation of the Gabriel method?",
      modelAnswer:
        "In Gabriel phthalimide synthesis, phthalimide is treated with ethanolic potassium hydroxide to form potassium phthalimide, which is heated with an alkyl halide to give an N-alkylphthalimide; alkaline hydrolysis then gives the primary amine. Its advantage is that it gives pure primary amines, without secondary or tertiary amines. Its limitation is that aromatic primary amines cannot be prepared, because aryl halides do not undergo nucleophilic substitution with the phthalimide anion. In Hoffmann bromamide degradation, an amide is treated with bromine in aqueous or ethanolic sodium hydroxide: RCONH₂ + Br₂ + 4NaOH → RNH₂ + Na₂CO₃ + 2NaBr + 2H₂O. The alkyl or aryl group migrates to nitrogen, giving a primary amine with one carbon atom fewer than the amide, which is useful for stepping down a homologous series.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "amine-preparation.exam-fe",
          question: "Why is Fe + HCl preferred to Sn + HCl for reducing nitrobenzene?",
          modelAnswer: "The FeCl₂ formed is hydrolysed to release HCl, so only a small amount of acid is needed.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "amine-preparation.exam-ar",
          question:
            "**Assertion (A):** Ammonolysis of alkyl halides gives a mixture of amines.\n**Reason (R):** The primary amine formed reacts further with the alkyl halide.",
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
          id: "amine-preparation.exam-carbons",
          question: "Give one method that increases and one that decreases the number of carbon atoms when making a primary amine.",
          modelAnswer: "Increasing: convert an alkyl halide to a nitrile with KCN, then reduce with LiAlH₄ (one more carbon).\nDecreasing: Hoffmann bromamide degradation of an amide with Br₂ and NaOH (one carbon fewer).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "amine-preparation.exam-pure",
          question: "Which method gives a pure primary aliphatic amine?",
          options: [
            { text: "Gabriel phthalimide synthesis", correct: true, feedback: "No over-alkylation." },
            { text: "Ammonolysis of an alkyl halide", feedback: "Gives a mixture." },
            { text: "Reaction of an aryl halide with NH₃", feedback: "Aryl halides don't react." },
            { text: "Carbylamine reaction", feedback: "That's a test, not a preparation." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Gabriel phthalimide synthesis", meaning: "Phthalimide → (KOH) K-phthalimide → (RX) N-alkylphthalimide → (NaOH hydrolysis) RNH₂; pure 1° aliphatic amines only." },
        { term: "Hoffmann bromamide degradation", meaning: "RCONH₂ + Br₂ + 4NaOH → RNH₂ + Na₂CO₃ + 2NaBr + 2H₂O; one carbon fewer." },
      ],
      points: [
        "Nitro compounds: H₂/Ni, Pd or Pt; Sn/HCl; Fe/HCl (preferred).",
        "Ammonolysis (ethanolic NH₃, 373 K, sealed tube): mixture of 1°, 2°, 3° amines and R₄N⁺X⁻.",
        "RCN + LiAlH₄ (or H₂/Ni) → RCH₂NH₂ (one carbon more); RCONH₂ + LiAlH₄ → RCH₂NH₂ (same).",
      ],
      mistakes: ["Gabriel can't make aniline.", "Hoffmann removes a carbon; nitrile reduction adds one (from RX)."],
      examTips: ["Track the carbon count in conversion questions."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "amine-preparation.p-ar-gabriel",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Gabriel phthalimide synthesis gives pure primary amines.\n**Reason (R):** The phthalimide anion can be alkylated only once.",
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
      "id": "amine-preparation.p-nitro-red",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How is aniline prepared from nitrobenzene? Why is Fe/HCl preferred?",
      "modelAnswer": "Nitrobenzene is reduced with iron scrap and hydrochloric acid (or Sn/HCl, or H₂ with Ni/Pd/Pt) to aniline.\nFe/HCl is preferred because the FeCl₂ formed is hydrolysed to release HCl, so only a little acid is needed."
    },
    {
      "id": "amine-preparation.p-hoffmann",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe Hoffmann bromamide degradation with an equation. How does the carbon count change?",
      "modelAnswer": "An amide is treated with bromine in aqueous or ethanolic sodium hydroxide, and a primary amine is formed.\nRCONH₂ + Br₂ + 4NaOH → RNH₂ + Na₂CO₃ + 2NaBr + 2H₂O.\nThe amine has one carbon atom fewer than the amide, as the alkyl group moves from the carbonyl carbon to nitrogen."
    },
    {
      "id": "amine-preparation.p-case-routes",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A chemist wants three amines: aniline, ethanamine and methanamine. Available: nitrobenzene, Fe/HCl, ethanamide, Br₂/NaOH, methyl bromide, KCN and LiAlH₄.",
      "parts": [
        {
          "kind": "mcq",
          "id": "amine-preparation.p-case-routes-1",
          "question": "Aniline is made from",
          "options": [
            {
              "text": "benzamide with LiAlH₄",
              "feedback": "That gives benzylamine."
            },
            {
              "text": "bromobenzene with NH₃",
              "feedback": "Aryl halides don't react."
            },
            {
              "text": "nitrobenzene with Fe/HCl",
              "correct": true,
              "feedback": "Reduction."
            },
            {
              "text": "Gabriel synthesis",
              "feedback": "Can't make aryl amines."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-preparation.p-case-routes-2",
          "question": "Methanamine can be made from ethanamide by",
          "options": [
            {
              "text": "Fe/HCl",
              "feedback": "No."
            },
            {
              "text": "KCN",
              "feedback": "No."
            },
            {
              "text": "Br₂ and NaOH (Hoffmann)",
              "correct": true,
              "feedback": "One carbon fewer."
            },
            {
              "text": "LiAlH₄",
              "feedback": "That gives ethanamine."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-preparation.p-case-routes-3",
          "question": "Ethanamine can be made from methyl bromide via",
          "options": [
            {
              "text": "Hoffmann degradation",
              "feedback": "That removes a carbon."
            },
            {
              "text": "CH₃CN (with KCN), then LiAlH₄",
              "correct": true,
              "feedback": "One carbon more."
            },
            {
              "text": "Gabriel synthesis",
              "feedback": "That keeps the carbon count (gives methanamine)."
            },
            {
              "text": "Fe/HCl",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-preparation.p-case-routes-4",
          "question": "Reducing ethanamide with LiAlH₄ gives",
          "options": [
            {
              "text": "methanamine",
              "feedback": "That's Hoffmann."
            },
            {
              "text": "ethanenitrile",
              "feedback": "No."
            },
            {
              "text": "ethanamine",
              "correct": true,
              "feedback": "Same number of carbons."
            },
            {
              "text": "ethanol",
              "feedback": "Amides give amines."
            }
          ]
        }
      ]
    },
    {
      "id": "amine-preparation.p-prep-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe five methods of preparing amines, with an equation or reagent for each.",
      "modelAnswer": "Reduction of nitro compounds with H₂/Ni, Sn/HCl or Fe/HCl: C₆H₅NO₂ → C₆H₅NH₂.\nAmmonolysis of alkyl halides with ethanolic NH₃ at 373 K, giving a mixture of amines.\nReduction of nitriles (RCN → RCH₂NH₂) or amides (RCONH₂ → RCH₂NH₂) with LiAlH₄.\nGabriel phthalimide synthesis: potassium phthalimide + RX, then hydrolysis, gives pure RNH₂.\nHoffmann bromamide degradation: RCONH₂ + Br₂ + 4NaOH → RNH₂ + Na₂CO₃ + 2NaBr + 2H₂O."
    },
    {
      "id": "amine-preparation.p-one-less",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which reaction gives an amine with one carbon fewer than the starting compound?",
      "options": [
        {
          "text": "Reduction of amides with LiAlH₄",
          "feedback": "Same carbons."
        },
        {
          "text": "Reduction of nitriles",
          "feedback": "Same carbons as the nitrile."
        },
        {
          "text": "Gabriel synthesis",
          "feedback": "Same as the alkyl halide."
        },
        {
          "text": "Hoffmann bromamide degradation",
          "correct": true,
          "feedback": "From an amide."
        }
      ]
    },
    {
      "id": "amine-preparation.p-gabriel-limit",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why can't aromatic primary amines be prepared by Gabriel phthalimide synthesis?",
      "modelAnswer": "The method needs an alkyl halide to undergo nucleophilic substitution by the phthalimide anion.\nAryl halides do not undergo nucleophilic substitution with the phthalimide anion, so aryl amines can't be made."
    },
    {
      "id": "amine-preparation.p-case-ammonolysis",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Ethyl bromide is heated with ethanolic ammonia in a sealed tube at 373 K. The product mixture is analysed.",
      "parts": [
        {
          "kind": "mcq",
          "id": "amine-preparation.p-case-ammonolysis-1",
          "question": "The mixture contains",
          "options": [
            {
              "text": "ethene only",
              "feedback": "Not the main products."
            },
            {
              "text": "primary, secondary and tertiary amines and a quaternary salt",
              "correct": true,
              "feedback": "Over-alkylation."
            },
            {
              "text": "only ethanol",
              "feedback": "No."
            },
            {
              "text": "only ethanamine",
              "feedback": "A mixture forms."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-preparation.p-case-ammonolysis-2",
          "question": "To favour the primary amine, use",
          "options": [
            {
              "text": "excess ethyl bromide",
              "feedback": "Favours over-alkylation."
            },
            {
              "text": "a large excess of ammonia",
              "correct": true,
              "feedback": "Reduces further alkylation."
            },
            {
              "text": "no heating",
              "feedback": "Reaction needs heat."
            },
            {
              "text": "water as solvent",
              "feedback": "Not the key."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-preparation.p-case-ammonolysis-3",
          "question": "The quaternary salt is",
          "options": [
            {
              "text": "NH₄Br",
              "feedback": "No."
            },
            {
              "text": "C₂H₅NH₃⁺Br⁻",
              "feedback": "That's a primary amine salt."
            },
            {
              "text": "(C₂H₅)₄N⁺Br⁻",
              "correct": true,
              "feedback": "Tetraethylammonium bromide."
            },
            {
              "text": "(C₂H₅)₃N",
              "feedback": "Tertiary amine."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-preparation.p-case-ammonolysis-4",
          "question": "The free amine is obtained from its salt by",
          "options": [
            {
              "text": "adding acid",
              "feedback": "That keeps it as a salt."
            },
            {
              "text": "adding water",
              "feedback": "No."
            },
            {
              "text": "treating with a strong base such as NaOH",
              "correct": true,
              "feedback": "Deprotonates RNH₃⁺."
            },
            {
              "text": "heating alone",
              "feedback": "No."
            }
          ]
        }
      ]
    },
    {
      "id": "amine-preparation.p-conversions",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Convert: (a) benzene to aniline; (b) ethanoic acid to methanamine; (c) methyl bromide to ethanamine; (d) benzamide to aniline; (e) propanenitrile to propan-1-amine.",
      "modelAnswer": "(a) Nitrate benzene with conc. HNO₃/H₂SO₄, then reduce nitrobenzene with Fe/HCl.\n(b) Convert ethanoic acid to ethanamide (via NH₃, then heat), then Hoffmann degradation with Br₂/NaOH gives methanamine.\n(c) React methyl bromide with KCN to give ethanenitrile, then reduce with LiAlH₄ to ethanamine.\n(d) Hoffmann bromamide degradation of benzamide with Br₂/NaOH gives aniline.\n(e) Reduce propanenitrile with LiAlH₄ or H₂/Ni to propan-1-amine."
    },
    {
      "id": "amine-preparation.p-ar-ammonolysis",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Ammonolysis of an alkyl halide gives a mixture of primary, secondary and tertiary amines.\n**Reason (R):** Ammonolysis is carried out by heating with ethanolic ammonia in a sealed tube at 373 K.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: the mixture forms because the amines produced react further with the alkyl halide."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both true; the conditions don't explain the mixture."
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
      "id": "amine-preparation.p-hoffmann-identify",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "An amide A, C₃H₇NO, on Hoffmann bromamide degradation gives an amine B, which gives the carbylamine test. Identify A and B and write the reaction.",
      "modelAnswer": "Hoffmann degradation removes one carbon, so B has two carbons and is a primary amine (it gives the carbylamine test).\nSo A is propanamide, CH₃CH₂CONH₂, and B is ethanamine, CH₃CH₂NH₂.\nCH₃CH₂CONH₂ + Br₂ + 4NaOH → CH₃CH₂NH₂ + Na₂CO₃ + 2NaBr + 2H₂O."
    },
    {
      "id": "amine-preparation.p-case-gabriel",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A student uses Gabriel synthesis: phthalimide + ethanolic KOH → A; A + benzyl chloride → B; B + aqueous NaOH (hydrolysis) → C + sodium phthalate.",
      "parts": [
        {
          "kind": "mcq",
          "id": "amine-preparation.p-case-gabriel-1",
          "question": "A is",
          "options": [
            {
              "text": "N-benzylphthalimide",
              "feedback": "That's B."
            },
            {
              "text": "phthalic acid",
              "feedback": "No."
            },
            {
              "text": "benzylamine",
              "feedback": "That's C."
            },
            {
              "text": "potassium phthalimide",
              "correct": true,
              "feedback": "The N–H is acidic."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-preparation.p-case-gabriel-2",
          "question": "C is",
          "options": [
            {
              "text": "toluene",
              "feedback": "No."
            },
            {
              "text": "dibenzylamine",
              "feedback": "Over-alkylation can't occur."
            },
            {
              "text": "benzylamine, C₆H₅CH₂NH₂",
              "correct": true,
              "feedback": "A pure primary amine."
            },
            {
              "text": "aniline",
              "feedback": "Gabriel can't make aryl amines, and this halide is benzylic."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-preparation.p-case-gabriel-3",
          "question": "Using chlorobenzene instead of benzyl chloride would",
          "options": [
            {
              "text": "give a mixture",
              "feedback": "No reaction."
            },
            {
              "text": "fail, as aryl halides don't react with the phthalimide anion",
              "correct": true,
              "feedback": "No substitution."
            },
            {
              "text": "give benzylamine",
              "feedback": "No."
            },
            {
              "text": "give aniline",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amine-preparation.p-case-gabriel-4",
          "question": "The phthalimide N–H is acidic because",
          "options": [
            {
              "text": "nitrogen is very electronegative",
              "feedback": "The carbonyls matter."
            },
            {
              "text": "of the ring",
              "feedback": "The carbonyls do it."
            },
            {
              "text": "it is flanked by two C=O groups that stabilise the anion",
              "correct": true,
              "feedback": "Resonance."
            },
            {
              "text": "it is a primary amine",
              "feedback": "It's an imide."
            }
          ]
        }
      ]
    },
    {
      "id": "amine-preparation.p-prep-identify-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Compare the methods of preparing primary amines: ammonolysis, Gabriel synthesis, reduction of nitriles and Hoffmann degradation. For each, give an advantage or limitation, and say how the carbon count changes.",
      "modelAnswer": "Ammonolysis of alkyl halides is simple, but gives a mixture of 1°, 2° and 3° amines and quaternary salts; the carbon count is unchanged.\nGabriel synthesis gives pure primary amines with no over-alkylation, but cannot make aryl amines; the carbon count equals that of the alkyl halide.\nReduction of nitriles with LiAlH₄ or H₂/Ni gives primary amines with the same carbons as the nitrile, which is one more than the alkyl halide it came from.\nHoffmann bromamide degradation gives a primary amine with one carbon fewer than the amide.\nSo nitrile reduction is used to ascend a series and Hoffmann degradation to descend it."
    },
  ],
  // practice-bank:end
};
