import type { Topic } from "../../schema";
import { ar } from "../shared";

export const alcoholReactions: Topic = {
  id: "alcohol-reactions",
  title: "Reactions of alcohols",
  summary: "Alcohols react by breaking either the O–H bond (esters, alkoxides) or the C–O bond (halides, alkenes), and they can be oxidised to aldehydes, ketones and acids.",
  minutes: 20,
  screens: [
    {
      type: "hook",
      messages: ["Three unlabelled bottles contain butan-1-ol, butan-2-ol and 2-methylpropan-2-ol. Add Lucas reagent (conc. HCl + anhydrous ZnCl₂) to each at room temperature."],
      question: {
        kind: "mcq",
        id: "alcohol-reactions.lucas",
        question: "Which turns cloudy immediately?",
        options: [
          {
            text: "2-Methylpropan-2-ol, the tertiary alcohol",
            correct: true,
            feedback: "Yes. Tertiary alcohols react fastest with HCl; the insoluble chloride makes the solution turbid at once.",
          },
          { text: "Butan-1-ol", feedback: "Primary alcohols don't go cloudy at room temperature." },
          { text: "All three at the same time", feedback: "The rate differs: 3° immediately, 2° in about 5 minutes, 1° not at room temperature." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**O–H cleavage.** Alcohols react with sodium to give alkoxides, and with acids, acid chlorides or anhydrides to give **esters** (esterification): $\\ce{R-OH + R'COOH <=>[H+] R'COOR + H2O}$. With carboxylic acids the reaction is reversible, so water is removed as it forms. Acetylation with $\\ce{(CH3CO)2O}$ uses a little pyridine to neutralise the HCl or acid formed.",
        "**C–O cleavage with HX.** $\\ce{R-OH + HX -> R-X + H2O}$. Order of reactivity **3° > 2° > 1°**. The **Lucas test** uses this: alcohols dissolve in Lucas reagent, but their chlorides don't. Tertiary: turbid at once. Secondary: turbid in about 5 minutes. Primary: no turbidity at room temperature.",
        "With phosphorus halides: $\\ce{3R-OH + PBr3 -> 3R-Br + H3PO3}$.",
      ],
    },
    {
      type: "name-it",
      term: "Dehydration",
      statement:
        "Heated with a protic acid (conc. H₂SO₄ or H₃PO₄) or with ZnCl₂ or alumina, alcohols lose water to give **alkenes**. Ethanol needs conc. H₂SO₄ at **443 K**; secondary alcohols need milder conditions and tertiary alcohols milder still (tertiary: 85% H₃PO₄ at 358 K). Ease of dehydration: **3° > 2° > 1°**. Mechanism (ethanol): (1) protonation of –OH to form an oxonium ion; (2) loss of water to give a carbocation (slow, rate-determining); (3) loss of H⁺ to form the alkene.",
    },
    {
      type: "predict",
      messages: ["Butan-2-ol is heated with concentrated H₂SO₄."],
      question: {
        kind: "mcq",
        id: "alcohol-reactions.dehydration",
        question: "The main alkene is",
        options: [
          { text: "but-2-ene", correct: true, feedback: "Yes. The more substituted alkene (Zaitsev), via the 2° carbocation." },
          { text: "but-1-ene", feedback: "The minor product." },
          { text: "butane", feedback: "Dehydration gives alkenes, not alkanes." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Oxidation** forms a C=O bond with loss of hydrogen from O–H and C–H. A **primary** alcohol is oxidised to an **aldehyde**, which is easily oxidised further to a **carboxylic acid** by strong oxidants (acidified K₂Cr₂O₇ or KMnO₄). To stop at the aldehyde, use **CrO₃ in an anhydrous medium** or, better, **pyridinium chlorochromate (PCC)**.",
        "A **secondary** alcohol gives a **ketone** (with chromic anhydride, CrO₃). A **tertiary** alcohol is **not oxidised** under these conditions; with strong oxidants at high temperature, C–C bonds break and mixtures of acids with fewer carbons form.",
        "**Dehydrogenation**: alcohol vapour passed over heated **copper at 573 K** gives aldehydes (1°) or ketones (2°); tertiary alcohols are dehydrated to alkenes instead.",
      ],
    },
    {
      type: "trap",
      messages: ["A student wants propanal from propan-1-ol and uses hot acidified KMnO₄."],
      question: {
        kind: "mcq",
        id: "alcohol-reactions.pcc",
        question: "What will actually form?",
        options: [
          {
            text: "Mostly propanoic acid: the aldehyde is oxidised further. PCC would stop at propanal",
            correct: true,
            feedback: "Yes. Strong oxidants don't stop at the aldehyde.",
          },
          { text: "Propanal in good yield", feedback: "The aldehyde won't survive hot KMnO₄." },
          { text: "Propanone", feedback: "That comes from propan-2-ol." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Give the main organic product: (a) propan-2-ol + CrO₃; (b) ethanol + conc. H₂SO₄ at 443 K; (c) butan-1-ol + PCC; (d) 2-methylpropan-2-ol + Cu at 573 K.",
      steps: [
        "(a) Secondary alcohol → ketone: propanone, CH₃COCH₃.",
        "(b) Dehydration: ethene, CH₂=CH₂.",
        "(c) PCC stops at the aldehyde: butanal, CH₃CH₂CH₂CHO.",
        "(d) A tertiary alcohol can't lose H from the carbinol carbon, so it is dehydrated: 2-methylpropene, (CH₃)₂C=CH₂.",
      ],
      answer: "Propanone; ethene; butanal; 2-methylpropene.",
    },
    {
      type: "explain-it",
      id: "alcohol-reactions.explain",
      prompt: "Describe the Lucas test and explain how it distinguishes primary, secondary and tertiary alcohols. Write the mechanism of the acid-catalysed dehydration of ethanol.",
      modelAnswer:
        "Lucas reagent is concentrated hydrochloric acid with anhydrous zinc chloride. Alcohols dissolve in it, but the alkyl chlorides formed are insoluble and make the solution turbid. Since the reactivity of alcohols with HCl is 3° > 2° > 1°, tertiary alcohols give turbidity immediately, secondary alcohols in about five minutes, and primary alcohols give no turbidity at room temperature. In the dehydration of ethanol with concentrated sulphuric acid at 443 K, ethanol is first protonated to form an ethyl oxonium ion; this slowly loses a water molecule to give the ethyl carbocation, which is the rate-determining step; finally the carbocation loses a proton to form ethene.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "alcohol-reactions.exam-pcc",
          question: "Name a reagent that converts a primary alcohol to an aldehyde without further oxidation.",
          modelAnswer: "Pyridinium chlorochromate (PCC), or CrO₃ in an anhydrous medium.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "alcohol-reactions.exam-ar",
          question:
            "**Assertion (A):** Tertiary alcohols are dehydrated more easily than primary alcohols.\n**Reason (R):** Tertiary carbocations are more stable than primary carbocations.",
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
          id: "alcohol-reactions.exam-ester",
          question: "Write the equation for the esterification of ethanol with ethanoic acid. Why is water removed as it forms?",
          modelAnswer: "C₂H₅OH + CH₃COOH ⇌ CH₃COOC₂H₅ + H₂O, with an acid catalyst.\nThe reaction is reversible, so removing water shifts the equilibrium towards the ester.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "alcohol-reactions.exam-copper",
          question: "Vapours of an alcohol passed over copper at 573 K give an alkene. The alcohol is",
          options: [
            { text: "tertiary", correct: true, feedback: "Tertiary alcohols are dehydrated rather than dehydrogenated." },
            { text: "primary", feedback: "That gives an aldehyde." },
            { text: "secondary", feedback: "That gives a ketone." },
            { text: "methanol", feedback: "That gives methanal." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Lucas test", meaning: "Conc. HCl + anhydrous ZnCl₂: 3° alcohols turbid at once, 2° in ~5 min, 1° not at room temperature." }],
      points: [
        "O–H cleavage: Na → alkoxide; esterification with acids (reversible, H⁺), acid chlorides, anhydrides (pyridine).",
        "C–O cleavage: HX (3° > 2° > 1°), PX₃, PCl₅, SOCl₂ → R–X.",
        "Dehydration: conc. H₂SO₄ at 443 K (ethanol); ease 3° > 2° > 1°; mechanism: protonation, carbocation (slow), loss of H⁺.",
        "Oxidation: 1° → aldehyde (PCC, anhydrous CrO₃) → acid (KMnO₄, K₂Cr₂O₇); 2° → ketone (CrO₃); 3° not oxidised.",
        "Cu at 573 K: 1° → aldehyde, 2° → ketone, 3° → alkene.",
      ],
      mistakes: ["Strong oxidants don't stop at the aldehyde.", "Tertiary alcohols are not oxidised under normal conditions."],
      examTips: ["State the reagent and temperature (443 K, 573 K) in conversion questions."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "alcohol-reactions.p-lucas",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Lucas reagent is",
      "options": [
        {
          "text": "conc. H₂SO₄ + K₂Cr₂O₇",
          "feedback": "That's an oxidising mixture."
        },
        {
          "text": "Br₂ in CS₂",
          "feedback": "That brominates phenol."
        },
        {
          "text": "NaOH + CHCl₃",
          "feedback": "That's Reimer–Tiemann."
        },
        {
          "text": "conc. HCl + anhydrous ZnCl₂",
          "correct": true,
          "feedback": "Distinguishes 1°, 2°, 3° alcohols."
        }
      ]
    },
    {
      "id": "alcohol-reactions.p-ar-tertiary-ox",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Tertiary alcohols are readily oxidised to ketones by acidified K₂Cr₂O₇.\n**Reason (R):** Tertiary alcohols have no hydrogen atom on the carbinol carbon.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: they resist oxidation."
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
      "id": "alcohol-reactions.p-oxidation",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What are the products of oxidising (a) a primary alcohol with PCC, (b) a primary alcohol with acidified KMnO₄, (c) a secondary alcohol with CrO₃?",
      "modelAnswer": "(a) PCC stops at the aldehyde, so a primary alcohol gives an aldehyde.\n(b) Strong oxidants such as acidified KMnO₄ oxidise the aldehyde further, giving a carboxylic acid.\n(c) A secondary alcohol is oxidised by CrO₃ to a ketone."
    },
    {
      "id": "alcohol-reactions.p-case-lucas",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Three alcohols, P, Q and R, each C₄H₁₀O, are tested with Lucas reagent at room temperature. P turns cloudy immediately, Q turns cloudy after about five minutes, and R stays clear.",
      "parts": [
        {
          "kind": "mcq",
          "id": "alcohol-reactions.p-case-lucas-1",
          "question": "P is",
          "options": [
            {
              "text": "butan-2-ol",
              "feedback": "Secondary: about 5 minutes."
            },
            {
              "text": "butan-1-ol",
              "feedback": "Primary: no turbidity."
            },
            {
              "text": "ethoxyethane",
              "feedback": "Not an alcohol."
            },
            {
              "text": "2-methylpropan-2-ol",
              "correct": true,
              "feedback": "Tertiary: instant turbidity."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alcohol-reactions.p-case-lucas-2",
          "question": "Q is",
          "options": [
            {
              "text": "butan-1-ol",
              "feedback": "That would stay clear."
            },
            {
              "text": "butan-2-ol",
              "correct": true,
              "feedback": "Secondary."
            },
            {
              "text": "2-methylpropan-2-ol",
              "feedback": "That's P."
            },
            {
              "text": "2-methylpropan-1-ol",
              "feedback": "Primary: stays clear."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alcohol-reactions.p-case-lucas-3",
          "question": "The cloudiness is caused by",
          "options": [
            {
              "text": "an alkene",
              "feedback": "Chloride forms."
            },
            {
              "text": "water",
              "feedback": "No."
            },
            {
              "text": "precipitated ZnCl₂",
              "feedback": "ZnCl₂ stays dissolved."
            },
            {
              "text": "the insoluble alkyl chloride formed",
              "correct": true,
              "feedback": "Alcohols dissolve in the reagent; chlorides don't."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alcohol-reactions.p-case-lucas-4",
          "question": "The order of reactivity is",
          "options": [
            {
              "text": "1° > 2° > 3°",
              "feedback": "Reversed."
            },
            {
              "text": "2° > 3° > 1°",
              "feedback": "Tertiary is fastest."
            },
            {
              "text": "all equal",
              "feedback": "They differ clearly."
            },
            {
              "text": "3° > 2° > 1°",
              "correct": true,
              "feedback": "Follows carbocation stability."
            }
          ]
        }
      ]
    },
    {
      "id": "alcohol-reactions.p-ar-dehyd",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Tertiary alcohols are dehydrated more readily than primary alcohols.\n**Reason (R):** Tertiary carbocations are more stable than primary carbocations.",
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
      "id": "alcohol-reactions.p-copper",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What happens when vapours of (a) propan-1-ol, (b) propan-2-ol and (c) 2-methylpropan-2-ol are passed over hot copper at 573 K?",
      "modelAnswer": "(a) Propan-1-ol is dehydrogenated to propanal, and (b) propan-2-ol to propanone.\n(c) 2-Methylpropan-2-ol, a tertiary alcohol, is dehydrated to 2-methylpropene."
    },
    {
      "id": "alcohol-reactions.p-case-oxidation",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Three alcohols are oxidised: X (C₃H₈O) gives an aldehyde with PCC and an acid with KMnO₄; Y (C₃H₈O) gives a ketone with CrO₃; Z (C₄H₁₀O) resists oxidation but is dehydrated over hot copper.",
      "parts": [
        {
          "kind": "mcq",
          "id": "alcohol-reactions.p-case-oxidation-1",
          "question": "X is",
          "options": [
            {
              "text": "propan-1-ol",
              "correct": true,
              "feedback": "Primary."
            },
            {
              "text": "propan-2-ol",
              "feedback": "That's Y."
            },
            {
              "text": "methoxyethane",
              "feedback": "An ether can't be oxidised like this."
            },
            {
              "text": "2-methylpropan-2-ol",
              "feedback": "That's C₄."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alcohol-reactions.p-case-oxidation-2",
          "question": "Y gives",
          "options": [
            {
              "text": "propanal",
              "feedback": "That's from X."
            },
            {
              "text": "propanone",
              "correct": true,
              "feedback": "Secondary alcohol → ketone."
            },
            {
              "text": "propene",
              "feedback": "Oxidation, not dehydration."
            },
            {
              "text": "propanoic acid",
              "feedback": "Secondary alcohols give ketones."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alcohol-reactions.p-case-oxidation-3",
          "question": "Z is",
          "options": [
            {
              "text": "butan-1-ol",
              "feedback": "Primary: easily oxidised."
            },
            {
              "text": "2-methylpropan-2-ol",
              "correct": true,
              "feedback": "Tertiary: resists oxidation."
            },
            {
              "text": "butan-2-ol",
              "feedback": "Secondary: gives a ketone."
            },
            {
              "text": "ethoxyethane",
              "feedback": "An ether."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alcohol-reactions.p-case-oxidation-4",
          "question": "Z over hot copper at 573 K gives",
          "options": [
            {
              "text": "butanal",
              "feedback": "No."
            },
            {
              "text": "2-methylpropene",
              "correct": true,
              "feedback": "Tertiary alcohols are dehydrated."
            },
            {
              "text": "no reaction",
              "feedback": "It is dehydrated."
            },
            {
              "text": "butanone",
              "feedback": "Tertiary alcohols can't form ketones."
            }
          ]
        }
      ]
    },
    {
      "id": "alcohol-reactions.p-dehydration-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain the acid-catalysed dehydration of ethanol with its mechanism. Why does the ease of dehydration follow 3° > 2° > 1°, and what product does butan-2-ol give?",
      "modelAnswer": "Ethanol is heated with concentrated H₂SO₄ at 443 K to give ethene and water.\nStep 1: ethanol is protonated to form an ethyl oxonium ion, C₂H₅OH₂⁺.\nStep 2: the oxonium ion loses water to form a carbocation (slow, rate-determining); step 3: the carbocation loses H⁺ to give ethene.\nSince the slow step forms a carbocation, alcohols that form more stable carbocations dehydrate more easily: 3° > 2° > 1°.\nButan-2-ol gives mainly but-2-ene, the more substituted alkene (Zaitsev's rule)."
    },
    {
      "id": "alcohol-reactions.p-ar-pcc",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** PCC oxidises primary alcohols to aldehydes in good yield.\n**Reason (R):** PCC is a complex of chromium trioxide with pyridine and HCl.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: it's a description, not the reason it stops at the aldehyde."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both true; R doesn't explain why oxidation stops."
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
      "id": "alcohol-reactions.p-identify",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "An alcohol A (C₄H₁₀O) gives turbidity with Lucas reagent in about five minutes, and on oxidation gives a ketone B. Identify A and B, and the alkene formed when A is dehydrated.",
      "modelAnswer": "Turbidity in about five minutes shows A is a secondary alcohol, so A is butan-2-ol, CH₃CH(OH)CH₂CH₃.\nOxidation of a secondary alcohol gives a ketone, so B is butanone, CH₃COCH₂CH₃.\nDehydration of butan-2-ol gives mainly but-2-ene (the more substituted alkene)."
    },
    {
      "id": "alcohol-reactions.p-conversions",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "How will you convert: (a) propan-1-ol to propan-2-ol; (b) ethanol to ethoxyethane; (c) propan-2-ol to 2-bromopropane; (d) ethanol to ethanoic acid; (e) butan-1-ol to butanal? Give reagents and conditions.",
      "modelAnswer": "(a) Dehydrate with conc. H₂SO₄ to propene, then add water with dilute acid (Markovnikov) to give propan-2-ol.\n(b) Heat with conc. H₂SO₄ at 413 K (intermolecular dehydration).\n(c) Treat with HBr (or PBr₃): CH₃CH(OH)CH₃ → CH₃CHBrCH₃.\n(d) Oxidise with acidified K₂Cr₂O₇ or KMnO₄.\n(e) Oxidise with PCC (or pass over Cu at 573 K), which stops at the aldehyde."
    },
  ],
  // practice-bank:end
};
