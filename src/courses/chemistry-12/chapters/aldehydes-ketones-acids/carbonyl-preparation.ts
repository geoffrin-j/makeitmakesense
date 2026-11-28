import type { Topic } from "../../schema";
import { ar } from "../shared";

export const carbonylPreparation: Topic = {
  id: "carbonyl-preparation",
  title: "Preparing aldehydes and ketones",
  summary: "Oxidise alcohols, split alkenes with ozone, add water to alkynes, or reduce acid derivatives carefully. Named reactions (Rosenmund, Stephen, Etard, Gatterman–Koch) are tools for stopping at the aldehyde.",
  minutes: 20,
  screens: [
    {
      type: "hook",
      messages: ["Making an aldehyde is tricky: most oxidising agents carry on and give a carboxylic acid, and most reducing agents carry on and give an alcohol."],
      question: {
        kind: "mcq",
        id: "carbonyl-preparation.stop",
        question: "What do the named aldehyde syntheses have in common?",
        options: [
          {
            text: "They use special reagents or conditions that stop exactly at the aldehyde stage",
            correct: true,
            feedback: "Yes. Poisoned catalysts, mild hydrides, or trapping the aldehyde as an intermediate.",
          },
          { text: "They all use very strong oxidising agents", feedback: "Strong oxidants would overshoot to the acid." },
          { text: "They make ketones first", feedback: "They target aldehydes directly." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**General methods.** (1) **Oxidation of alcohols**: 1° → aldehydes, 2° → ketones (Unit 7). (2) **Dehydrogenation**: alcohol vapour over heated Ag or Cu. (3) **Ozonolysis** of alkenes, then Zn and water: gives aldehydes, ketones or both, depending on the alkene. (4) **Hydration of alkynes** with H₂SO₄ and HgSO₄: ethyne gives **ethanal**; all other alkynes give **ketones**.",
      ],
    },
    {
      type: "name-it",
      term: "Aldehydes from acid derivatives",
      statement:
        "**Rosenmund reduction**: acyl chlorides are hydrogenated over **palladium on barium sulphate** (a poisoned catalyst): $\\ce{RCOCl + H2 ->[Pd–BaSO4]}$ $\\ce{RCHO + HCl}$. **Stephen reaction**: nitriles are reduced by **SnCl₂ + HCl** to imines, which hydrolyse to aldehydes: $\\ce{RCN ->[SnCl2/HCl] RCH=NH}$, then $\\ce{RCH=NH ->[H3O+] RCHO}$. Nitriles and **esters** are also reduced to aldehydes by **DIBAL-H** (diisobutylaluminium hydride) followed by hydrolysis.",
    },
    {
      type: "chat",
      messages: [
        "**Aromatic aldehydes from methylbenzenes.** (a) **Etard reaction**: chromyl chloride (CrO₂Cl₂) oxidises the methyl group to a chromium complex, which hydrolyses to **benzaldehyde**. (b) **Chromic oxide in acetic anhydride**: the methyl group becomes a benzylidene diacetate, which hydrolyses to benzaldehyde. (c) Side-chain chlorination to benzal chloride, C₆H₅CHCl₂, then hydrolysis (a commercial method).",
        "**Gatterman–Koch reaction**: benzene or its derivatives with **CO and HCl** in the presence of **anhydrous AlCl₃ or CuCl** give benzaldehyde.",
      ],
    },
    {
      type: "predict",
      messages: ["Propyne is treated with water in the presence of H₂SO₄ and HgSO₄."],
      question: {
        kind: "mcq",
        id: "carbonyl-preparation.propyne",
        question: "The product is",
        options: [
          { text: "propanone", correct: true, feedback: "Yes. Only ethyne gives an aldehyde; other alkynes give ketones." },
          { text: "propanal", feedback: "Markovnikov addition puts the oxygen on C-2." },
          { text: "propan-2-ol", feedback: "The enol rearranges to the ketone." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Ketones",
      statement:
        "**From acyl chlorides + dialkylcadmium**: $\\ce{2RCOCl + R'2Cd}$ $\\ce{-> 2RCOR' + CdCl2}$ (made from a Grignard reagent and CdCl₂). **From nitriles + Grignard reagents**, then hydrolysis: $\\ce{CH3CH2CN + C6H5MgBr}$, then $\\ce{H3O+}$, gives $\\ce{C6H5COCH2CH3}$. **Friedel–Crafts acylation**: benzene + an acyl chloride with anhydrous AlCl₃ gives an aryl ketone: $\\ce{C6H6 + CH3COCl ->[AlCl3]}$ $\\ce{C6H5COCH3 + HCl}$.",
    },
    {
      type: "trap",
      messages: ["A student reduces ethanoyl chloride with H₂ over ordinary palladium and gets ethanol instead of ethanal."],
      question: {
        kind: "mcq",
        id: "carbonyl-preparation.poison",
        question: "What did they miss?",
        options: [
          {
            text: "The catalyst must be poisoned (Pd on BaSO₄) so it stops at the aldehyde",
            correct: true,
            feedback: "Yes. Ordinary Pd reduces the aldehyde further to the alcohol.",
          },
          { text: "They needed more hydrogen", feedback: "More hydrogen would make it worse." },
          { text: "Acyl chlorides can't be reduced", feedback: "They can; the catalyst must be controlled." },
        ],
      },
    },
    {
      type: "worked",
      problem: "How would you prepare (a) benzaldehyde from toluene; (b) acetophenone from benzene; (c) propanal from propanenitrile; (d) ethanal from ethyne?",
      steps: [
        "(a) Etard reaction: toluene + CrO₂Cl₂ in CS₂, then hydrolysis → benzaldehyde.",
        "(b) Friedel–Crafts acylation: benzene + CH₃COCl, anhydrous AlCl₃ → C₆H₅COCH₃.",
        "(c) Stephen reaction: SnCl₂/HCl → imine; hydrolysis → CH₃CH₂CHO (or DIBAL-H, then H₂O).",
        "(d) Hydration: ethyne + H₂O with H₂SO₄/HgSO₄ → CH₃CHO.",
      ],
      answer: "Etard; Friedel–Crafts acylation; Stephen (or DIBAL-H); mercury-catalysed hydration.",
    },
    {
      type: "explain-it",
      id: "carbonyl-preparation.explain",
      prompt: "Write short notes, with equations, on (a) Rosenmund reduction, (b) Stephen reaction, (c) Etard reaction and (d) Gatterman–Koch reaction.",
      modelAnswer:
        "(a) Rosenmund reduction: an acyl chloride is hydrogenated over palladium supported on barium sulphate, a partly poisoned catalyst, to give an aldehyde without further reduction: RCOCl + H₂ → RCHO + HCl. (b) Stephen reaction: a nitrile is reduced by stannous chloride in hydrochloric acid to an imine, which is hydrolysed to an aldehyde: RCN → RCH=NH → RCHO. (c) Etard reaction: toluene is oxidised by chromyl chloride, CrO₂Cl₂, to a chromium complex, which on hydrolysis gives benzaldehyde. (d) Gatterman–Koch reaction: benzene reacts with carbon monoxide and hydrogen chloride in the presence of anhydrous AlCl₃ or CuCl to give benzaldehyde.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "carbonyl-preparation.exam-dibal",
          question: "What is DIBAL-H used for?",
          modelAnswer: "Reducing nitriles and esters to aldehydes (after hydrolysis).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "carbonyl-preparation.exam-ar",
          question:
            "**Assertion (A):** In Rosenmund reduction, palladium is supported on barium sulphate.\n**Reason (R):** Barium sulphate poisons the catalyst so that the aldehyde is not reduced further.",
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
          id: "carbonyl-preparation.exam-cd",
          question: "How is a ketone prepared from an acyl chloride using a dialkylcadmium? Write the equation for propanone.",
          modelAnswer: "A dialkylcadmium (made from a Grignard reagent and CdCl₂) reacts with an acyl chloride to give a ketone.\n2CH₃COCl + (CH₃)₂Cd → 2CH₃COCH₃ + CdCl₂.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "carbonyl-preparation.exam-gk",
          question: "The Gatterman–Koch reaction uses",
          options: [
            { text: "CO + HCl with anhydrous AlCl₃/CuCl", correct: true, feedback: "Formylation of benzene." },
            { text: "CrO₂Cl₂", feedback: "That's the Etard reaction." },
            { text: "SnCl₂/HCl", feedback: "That's the Stephen reaction." },
            { text: "H₂ over Pd–BaSO₄", feedback: "That's Rosenmund." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Rosenmund reduction", meaning: "RCOCl + H₂ (Pd–BaSO₄) → RCHO + HCl." },
        { term: "Stephen reaction", meaning: "RCN + SnCl₂/HCl → RCH=NH → (H₃O⁺) RCHO." },
        { term: "Etard reaction", meaning: "Toluene + CrO₂Cl₂ → chromium complex → (H₃O⁺) benzaldehyde." },
        { term: "Gatterman–Koch reaction", meaning: "Benzene + CO + HCl (anhyd. AlCl₃/CuCl) → benzaldehyde." },
      ],
      points: [
        "Oxidation (1° → aldehyde, 2° → ketone); dehydrogenation over Cu/Ag; ozonolysis; alkyne hydration (HgSO₄/H₂SO₄: ethyne → ethanal, others → ketones).",
        "DIBAL-H reduces nitriles and esters to aldehydes.",
        "Toluene → benzaldehyde: Etard (CrO₂Cl₂); CrO₃ in acetic anhydride; or via C₆H₅CHCl₂ and hydrolysis.",
        "Ketones: RCOCl + R′₂Cd; RCN + R′MgX then H₃O⁺; Friedel–Crafts acylation (RCOCl/AlCl₃).",
      ],
      mistakes: ["Only ethyne gives an aldehyde on hydration.", "Rosenmund needs a poisoned catalyst."],
      examTips: ["Learn each named reaction as: reactant → reagent → product."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "carbonyl-preparation.p-rosenmund",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the Rosenmund reduction? Write an equation.",
      "modelAnswer": "An acyl chloride is hydrogenated over palladium on barium sulphate (a poisoned catalyst) to give an aldehyde.\nFor example, C₆H₅COCl + H₂ → C₆H₅CHO + HCl."
    },
    {
      "id": "carbonyl-preparation.p-etard-gk",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "How is benzaldehyde prepared by (a) the Etard reaction and (b) the Gatterman–Koch reaction?",
      "modelAnswer": "(a) Toluene is oxidised by chromyl chloride (CrO₂Cl₂) to a chromium complex.\nHydrolysis of the complex gives benzaldehyde.\n(b) Benzene is treated with CO and HCl in the presence of anhydrous AlCl₃ or CuCl, giving benzaldehyde."
    },
    {
      "id": "carbonyl-preparation.p-case-alkyne",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Water adds to alkynes in the presence of dilute H₂SO₄ and HgSO₄. A student hydrates ethyne and propyne separately.",
      "parts": [
        {
          "kind": "mcq",
          "id": "carbonyl-preparation.p-case-alkyne-1",
          "question": "Ethyne gives",
          "options": [
            {
              "text": "propanone",
              "feedback": "Only two carbons."
            },
            {
              "text": "ethanal",
              "correct": true,
              "feedback": "The only alkyne giving an aldehyde."
            },
            {
              "text": "ethanol",
              "feedback": "The enol rearranges to a carbonyl."
            },
            {
              "text": "ethanoic acid",
              "feedback": "No oxidation."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carbonyl-preparation.p-case-alkyne-2",
          "question": "Propyne gives",
          "options": [
            {
              "text": "propene",
              "feedback": "No."
            },
            {
              "text": "propanal",
              "feedback": "Oxygen goes to C-2."
            },
            {
              "text": "propan-1-ol",
              "feedback": "No."
            },
            {
              "text": "propanone",
              "correct": true,
              "feedback": "Markovnikov: a ketone."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carbonyl-preparation.p-case-alkyne-3",
          "question": "The catalyst is",
          "options": [
            {
              "text": "AlCl₃",
              "feedback": "That's Friedel–Crafts."
            },
            {
              "text": "Pd–BaSO₄",
              "feedback": "That's Rosenmund."
            },
            {
              "text": "HgSO₄ with dilute H₂SO₄",
              "correct": true,
              "feedback": "Mercury(II) salt."
            },
            {
              "text": "CrO₂Cl₂",
              "feedback": "That's Etard."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carbonyl-preparation.p-case-alkyne-4",
          "question": "All other alkynes besides ethyne give",
          "options": [
            {
              "text": "acids",
              "feedback": "No."
            },
            {
              "text": "ketones",
              "correct": true,
              "feedback": "By Markovnikov addition."
            },
            {
              "text": "aldehydes",
              "feedback": "Only ethyne gives an aldehyde."
            },
            {
              "text": "alcohols",
              "feedback": "No."
            }
          ]
        }
      ]
    },
    {
      "id": "carbonyl-preparation.p-prep-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Give five methods of preparing aldehydes and/or ketones, naming the reaction where there is one.",
      "modelAnswer": "Oxidation of alcohols: primary alcohols give aldehydes (with PCC) and secondary alcohols give ketones.\nOzonolysis of alkenes followed by Zn and water gives aldehydes or ketones.\nHydration of alkynes with HgSO₄ and H₂SO₄: ethyne gives ethanal; other alkynes give ketones.\nRosenmund reduction of acyl chlorides (H₂, Pd–BaSO₄) or Stephen reduction of nitriles (SnCl₂/HCl) gives aldehydes.\nFriedel–Crafts acylation of benzene with an acyl chloride and AlCl₃ gives aromatic ketones such as acetophenone."
    },
    {
      "id": "carbonyl-preparation.p-ar-rosenmund",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** In Rosenmund reduction the catalyst is palladium on barium sulphate.\n**Reason (R):** Barium sulphate poisons palladium so the aldehyde is not reduced further.",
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
      "id": "carbonyl-preparation.p-stephen",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe the Stephen reaction and the DIBAL-H method of making aldehydes.",
      "modelAnswer": "In the Stephen reaction, a nitrile is reduced by stannous chloride and HCl to an imine, RCH=NH.\nHydrolysis of the imine gives the aldehyde, RCHO.\nDIBAL-H (diisobutylaluminium hydride) selectively reduces nitriles to imines and esters to aldehydes, which give aldehydes on hydrolysis."
    },
    {
      "id": "carbonyl-preparation.p-ozonolysis",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Ozonolysis of 2-methylbut-2-ene, (CH₃)₂C=CHCH₃, followed by Zn/H₂O gives",
      "options": [
        {
          "text": "butanone and methanal",
          "feedback": "Split position wrong."
        },
        {
          "text": "two molecules of propanone",
          "feedback": "One side has only one CH₃ plus H."
        },
        {
          "text": "propanone and ethanal",
          "correct": true,
          "feedback": "Split at the C=C."
        },
        {
          "text": "propanal and ethanal",
          "feedback": "The (CH₃)₂C= side gives a ketone."
        }
      ]
    },
    {
      "id": "carbonyl-preparation.p-acetophenone",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "How would you prepare acetophenone from (a) benzene and (b) benzonitrile?",
      "modelAnswer": "(a) Friedel–Crafts acylation: benzene + CH₃COCl with anhydrous AlCl₃ gives C₆H₅COCH₃.\n(b) Benzonitrile + CH₃MgBr, then acid hydrolysis, gives C₆H₅COCH₃."
    },
    {
      "id": "carbonyl-preparation.p-conversions",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Convert: (a) ethanol to propanoic acid; (b) toluene to benzaldehyde; (c) propanone to propane.",
      "modelAnswer": "(a) Ethanol → bromoethane (PBr₃) → propanenitrile (KCN) → propanoic acid (acid hydrolysis).\n(b) Toluene with chromyl chloride (Etard reaction), then hydrolysis, gives benzaldehyde.\n(c) Propanone by Clemmensen (Zn–Hg/HCl) or Wolff–Kishner reduction gives propane."
    },
    {
      "id": "carbonyl-preparation.p-case-ozone",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "An alkene A, C₆H₁₂, on ozonolysis followed by Zn/H₂O gives only propanone.",
      "parts": [
        {
          "kind": "mcq",
          "id": "carbonyl-preparation.p-case-ozone-1",
          "question": "A is",
          "options": [
            {
              "text": "2-methylpent-2-ene",
              "feedback": "Gives propanone and propanal."
            },
            {
              "text": "hex-1-ene",
              "feedback": "Gives pentanal and methanal."
            },
            {
              "text": "2,3-dimethylbut-2-ene",
              "correct": true,
              "feedback": "(CH₃)₂C=C(CH₃)₂ splits into two propanones."
            },
            {
              "text": "hex-3-ene",
              "feedback": "Gives propanal."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carbonyl-preparation.p-case-ozone-2",
          "question": "The role of Zn/H₂O is to",
          "options": [
            {
              "text": "add carbon",
              "feedback": "No."
            },
            {
              "text": "form a Grignard reagent",
              "feedback": "No."
            },
            {
              "text": "oxidise the products",
              "feedback": "Opposite."
            },
            {
              "text": "prevent the aldehydes or ketones from being oxidised by H₂O₂ formed",
              "correct": true,
              "feedback": "Reductive work-up."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carbonyl-preparation.p-case-ozone-3",
          "question": "Propanone from this reaction gives",
          "options": [
            {
              "text": "a positive iodoform test",
              "correct": true,
              "feedback": "CH₃CO–."
            },
            {
              "text": "a silver mirror",
              "feedback": "Ketone."
            },
            {
              "text": "Fehling's red precipitate",
              "feedback": "Ketone."
            },
            {
              "text": "CO₂ with NaHCO₃",
              "feedback": "Not acidic."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "carbonyl-preparation.p-case-ozone-4",
          "question": "Hex-3-ene by ozonolysis would give",
          "options": [
            {
              "text": "two of propanone",
              "feedback": "That's A."
            },
            {
              "text": "two molecules of propanal",
              "correct": true,
              "feedback": "CH₃CH₂CHO ×2."
            },
            {
              "text": "ethanal and butanal",
              "feedback": "That's hex-2-ene."
            },
            {
              "text": "methanal",
              "feedback": "No."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
