import type { Topic } from "../../schema";
import { ar } from "../shared";

export const alphaHydrogen: Topic = {
  id: "alpha-hydrogen",
  title: "Reactions of the α-hydrogen: aldol and Cannizzaro",
  summary: "A hydrogen next to C=O is surprisingly acidic, so two carbonyl molecules can join (aldol). Without that hydrogen, an aldehyde does something stranger: half is oxidised and half reduced (Cannizzaro).",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["Ethanal with dilute NaOH gives 3-hydroxybutanal: two molecules join into one with four carbons. Methanal with concentrated NaOH gives methanol and sodium methanoate instead."],
      question: {
        kind: "mcq",
        id: "alpha-hydrogen.why",
        question: "What decides which reaction happens?",
        options: [
          {
            text: "Whether the aldehyde has a hydrogen on the α-carbon (next to C=O)",
            correct: true,
            feedback: "Yes. Ethanal has α-H and undergoes aldol; methanal has none, so it undergoes Cannizzaro.",
          },
          { text: "The colour of the aldehyde", feedback: "Not relevant." },
          { text: "Only the concentration of NaOH", feedback: "Concentration matters, but the α-H is the deciding structural feature." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Hydrogens on the carbon next to C=O (**α-hydrogens**) are **acidic**, because the strongly electron-withdrawing carbonyl group stabilises the conjugate base by resonance: the **enolate ion**.",
        "In dilute base, the enolate of one molecule attacks the C=O of another (a nucleophilic addition).",
      ],
    },
    {
      type: "name-it",
      term: "Aldol condensation",
      statement:
        "Aldehydes and ketones with **at least one α-hydrogen**, in the presence of **dilute alkali**, give **β-hydroxy aldehydes (aldols)** or **β-hydroxy ketones (ketols)**: $\\ce{2CH3CHO ->[NaOH]}$ $\\ce{CH3CH(OH)CH2CHO}$ (3-hydroxybutanal). On heating they lose water to give **α,β-unsaturated carbonyl compounds**: but-2-enal, CH₃CH=CHCHO. Propanone gives 4-hydroxy-4-methylpentan-2-one, then 4-methylpent-3-en-2-one.",
    },
    {
      type: "chat",
      messages: [
        "**Cross aldol condensation**: between two **different** aldehydes and/or ketones. If both have α-hydrogens, four products form (two self and two cross). Ethanal + propanal gives a mixture of four aldols.",
        "Ketones can be one partner too: benzaldehyde (no α-H) + acetophenone gives 1,3-diphenylprop-2-en-1-one (benzalacetophenone), a useful single product because benzaldehyde can only act as the acceptor.",
      ],
    },
    {
      type: "predict",
      messages: ["Ethanal and propanal (both with α-H) are mixed with dilute NaOH."],
      question: {
        kind: "mcq",
        id: "alpha-hydrogen.cross",
        question: "How many aldol products can form?",
        options: [
          { text: "4", correct: true, feedback: "Two self-condensations and two cross-condensations." },
          { text: "1", feedback: "Both can act as donor and acceptor." },
          { text: "2", feedback: "Count self and cross products: four." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Cannizzaro reaction",
      statement:
        "Aldehydes with **no α-hydrogen** (methanal, benzaldehyde, 2,2-dimethylpropanal) undergo **self-oxidation and reduction (disproportionation)** when heated with **concentrated alkali**: one molecule is reduced to an alcohol and another oxidised to a carboxylate salt. $\\ce{2HCHO + KOH}$ (conc.) $\\ce{-> CH3OH + HCOOK}$; $\\ce{2C6H5CHO + NaOH}$ (conc.) $\\ce{-> C6H5CH2OH}$ $\\ce{+ C6H5COONa}$.",
    },
    {
      type: "chat",
      messages: [
        "**Ring substitution.** Aromatic aldehydes and ketones undergo electrophilic substitution, but the **carbonyl group is deactivating and meta-directing**: benzaldehyde with conc. HNO₃/H₂SO₄ gives **m-nitrobenzaldehyde**.",
      ],
    },
    {
      type: "trap",
      messages: ["A student tries an aldol condensation with benzaldehyde alone and dilute NaOH."],
      question: {
        kind: "mcq",
        id: "alpha-hydrogen.benz",
        question: "Why doesn't it work?",
        options: [
          {
            text: "Benzaldehyde has no α-hydrogen, so no enolate forms; with concentrated alkali it gives Cannizzaro products instead",
            correct: true,
            feedback: "Yes. Benzyl alcohol and sodium benzoate.",
          },
          { text: "Benzaldehyde is too unreactive", feedback: "The issue is the missing α-H." },
          { text: "Dilute NaOH oxidises it", feedback: "No." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Predict the products: (a) propanal + dilute NaOH, then heat; (b) 2,2-dimethylpropanal + conc. NaOH; (c) benzaldehyde + conc. HNO₃/H₂SO₄.",
      steps: [
        "(a) Aldol: 3-hydroxy-2-methylpentanal, CH₃CH₂CH(OH)CH(CH₃)CHO; on heating it dehydrates to 2-methylpent-2-enal.",
        "(b) No α-H: Cannizzaro: 2,2-dimethylpropan-1-ol + sodium 2,2-dimethylpropanoate.",
        "(c) –CHO is meta-directing: 3-nitrobenzaldehyde.",
      ],
      answer: "2-Methylpent-2-enal; (CH₃)₃CCH₂OH + (CH₃)₃CCOONa; m-nitrobenzaldehyde.",
    },
    {
      type: "explain-it",
      id: "alpha-hydrogen.explain",
      prompt: "Why are α-hydrogens of aldehydes and ketones acidic? Explain aldol condensation and the Cannizzaro reaction with one example each, saying which aldehydes undergo each.",
      modelAnswer:
        "The carbonyl group is strongly electron-withdrawing, and when an α-hydrogen is lost as a proton, the resulting carbanion (enolate ion) is stabilised by resonance with the carbonyl group; this makes α-hydrogens acidic. In aldol condensation, aldehydes or ketones with at least one α-hydrogen react in dilute alkali: the enolate of one molecule adds to the carbonyl group of another, giving a β-hydroxy aldehyde or ketone, which loses water on heating to form an α,β-unsaturated compound; for example 2CH₃CHO gives 3-hydroxybutanal and then but-2-enal. In the Cannizzaro reaction, aldehydes with no α-hydrogen, such as methanal or benzaldehyde, heated with concentrated alkali undergo disproportionation: one molecule is oxidised to the carboxylate salt and another reduced to the alcohol; for example 2HCHO with conc. KOH gives CH₃OH and HCOOK.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "alpha-hydrogen.exam-aldol",
          question: "What is the aldol formed from ethanal?",
          modelAnswer: "3-Hydroxybutanal, CH₃CH(OH)CH₂CHO.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "alpha-hydrogen.exam-ar",
          question:
            "**Assertion (A):** Methanal undergoes the Cannizzaro reaction.\n**Reason (R):** Methanal has no α-hydrogen atom.",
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
          id: "alpha-hydrogen.exam-meta",
          question: "Why does nitration of benzaldehyde give mainly m-nitrobenzaldehyde?",
          modelAnswer: "The –CHO group withdraws electrons from the ring by resonance and induction, deactivating it.\nThe electron density is reduced most at the ortho and para positions, so the electrophile attacks the meta position.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "alpha-hydrogen.exam-which",
          question: "Which aldehyde undergoes the Cannizzaro reaction?",
          options: [
            { text: "(CH₃)₃CCHO", correct: true, feedback: "No α-hydrogen." },
            { text: "CH₃CHO", feedback: "Has α-H: aldol." },
            { text: "CH₃CH₂CHO", feedback: "Has α-H." },
            { text: "(CH₃)₂CHCHO", feedback: "Has one α-H." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Aldol condensation", meaning: "Aldehydes/ketones with α-H in dilute alkali → β-hydroxy carbonyl → (heat) α,β-unsaturated carbonyl." },
        { term: "Cannizzaro reaction", meaning: "Aldehydes without α-H in concentrated alkali → alcohol + carboxylate salt (disproportionation)." },
      ],
      points: [
        "α-H acidic: carbonyl group stabilises the enolate by resonance.",
        "2CH₃CHO → CH₃CH(OH)CH₂CHO → CH₃CH=CHCHO.",
        "Cross aldol with two α-H partners → four products; with one non-enolisable partner → cleaner.",
        "2HCHO + conc. KOH → CH₃OH + HCOOK; 2C₆H₅CHO + conc. NaOH → C₆H₅CH₂OH + C₆H₅COONa.",
        "–CHO/–COR: deactivating, meta-directing (benzaldehyde → m-nitrobenzaldehyde).",
      ],
      mistakes: ["Aldol: dilute alkali; Cannizzaro: concentrated alkali.", "Check for α-H before choosing the reaction."],
      examTips: ["Mark the α-carbons first in any aldol question."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "alpha-hydrogen.p-aldol-need",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Aldol condensation requires the carbonyl compound to have",
      "options": [
        {
          "text": "a benzene ring",
          "feedback": "Not needed."
        },
        {
          "text": "at least one α-hydrogen",
          "correct": true,
          "feedback": "To form the enolate."
        },
        {
          "text": "an –OH group",
          "feedback": "Not needed."
        },
        {
          "text": "no α-hydrogen",
          "feedback": "That's Cannizzaro."
        }
      ]
    },
    {
      "id": "alpha-hydrogen.p-ar-cannizzaro",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Benzaldehyde undergoes the Cannizzaro reaction.\n**Reason (R):** Benzaldehyde has two α-hydrogen atoms.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: benzaldehyde has no α-hydrogen."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true precisely because it has no α-H."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "alpha-hydrogen.p-aldol-ethanal",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write the aldol condensation of ethanal, naming the products.",
      "modelAnswer": "In dilute NaOH, two molecules of ethanal combine: 2CH₃CHO → CH₃CH(OH)CH₂CHO.\nThe product, 3-hydroxybutanal, is an aldol (a β-hydroxy aldehyde).\nOn heating it loses water to give but-2-enal, CH₃CH=CHCHO."
    },
    {
      "id": "alpha-hydrogen.p-case-aldol",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "A student mixes ethanal with dilute NaOH and gets 3-hydroxybutanal. Separately, methanal heated with concentrated NaOH gives methanol and sodium methanoate.",
      "parts": [
        {
          "kind": "mcq",
          "id": "alpha-hydrogen.p-case-aldol-1",
          "question": "The first reaction is",
          "options": [
            {
              "text": "aldol condensation",
              "correct": true,
              "feedback": "Needs α-H."
            },
            {
              "text": "Cannizzaro reaction",
              "feedback": "That's the second."
            },
            {
              "text": "Clemmensen reduction",
              "feedback": "No."
            },
            {
              "text": "haloform reaction",
              "feedback": "No halogen."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alpha-hydrogen.p-case-aldol-2",
          "question": "The second reaction is",
          "options": [
            {
              "text": "esterification",
              "feedback": "No."
            },
            {
              "text": "Wolff–Kishner reduction",
              "feedback": "No."
            },
            {
              "text": "aldol condensation",
              "feedback": "Methanal has no α-H."
            },
            {
              "text": "Cannizzaro reaction",
              "correct": true,
              "feedback": "No α-H, concentrated alkali."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alpha-hydrogen.p-case-aldol-3",
          "question": "In the second reaction, methanal is",
          "options": [
            {
              "text": "unchanged",
              "feedback": "It reacts."
            },
            {
              "text": "only reduced",
              "feedback": "Methanoate shows oxidation too."
            },
            {
              "text": "both oxidised and reduced",
              "correct": true,
              "feedback": "Disproportionation."
            },
            {
              "text": "only oxidised",
              "feedback": "Methanol shows reduction too."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alpha-hydrogen.p-case-aldol-4",
          "question": "Heating 3-hydroxybutanal gives",
          "options": [
            {
              "text": "but-2-enal",
              "correct": true,
              "feedback": "Loss of water."
            },
            {
              "text": "butanal",
              "feedback": "Dehydration gives C=C."
            },
            {
              "text": "ethanal again",
              "feedback": "No."
            },
            {
              "text": "butan-1-ol",
              "feedback": "No."
            }
          ]
        }
      ]
    },
    {
      "id": "alpha-hydrogen.p-meta",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Nitration of benzaldehyde gives mainly",
      "options": [
        {
          "text": "p-nitrobenzaldehyde",
          "feedback": "Not para."
        },
        {
          "text": "m-nitrobenzaldehyde",
          "correct": true,
          "feedback": "–CHO is meta-directing."
        },
        {
          "text": "o-nitrobenzaldehyde",
          "feedback": "Not ortho."
        },
        {
          "text": "nitrobenzene",
          "feedback": "The –CHO stays."
        }
      ]
    },
    {
      "id": "alpha-hydrogen.p-cross",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is cross aldol condensation? How many products form when ethanal and propanal are used?",
      "modelAnswer": "Cross aldol condensation is an aldol reaction between two different aldehydes and/or ketones.\nWith ethanal and propanal, both having α-hydrogens, four products form: two from self-condensation and two from cross-condensation."
    },
    {
      "id": "alpha-hydrogen.p-cannizzaro-eq",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Explain the Cannizzaro reaction with the example of benzaldehyde. Why can't ethanal undergo it?",
      "modelAnswer": "Aldehydes with no α-hydrogen, heated with concentrated alkali, undergo disproportionation: one molecule is reduced and another oxidised.\nBenzaldehyde gives benzyl alcohol and sodium benzoate: 2C₆H₅CHO + NaOH → C₆H₅CH₂OH + C₆H₅COONa.\nEthanal has α-hydrogens, so in alkali it forms an enolate and undergoes aldol condensation instead."
    },
    {
      "id": "alpha-hydrogen.p-alpha-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Why are α-hydrogens acidic? Explain aldol condensation, cross aldol condensation and the Cannizzaro reaction, with an example of each.",
      "modelAnswer": "The carbonyl group withdraws electrons, and the carbanion formed by losing an α-hydrogen (the enolate) is stabilised by resonance, so α-hydrogens are acidic.\nAldol: aldehydes or ketones with α-H in dilute alkali give β-hydroxy carbonyl compounds, e.g. 2CH₃CHO → CH₃CH(OH)CH₂CHO, which dehydrate on heating.\nCross aldol: between two different carbonyl compounds; if both have α-H, four products form (e.g. ethanal + propanal).\nCannizzaro: aldehydes without α-H, with concentrated alkali, disproportionate into an alcohol and a carboxylate salt.\nFor example, 2HCHO + KOH → CH₃OH + HCOOK."
    },
    {
      "id": "alpha-hydrogen.p-cannizzaro-which",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which pair undergoes a cross Cannizzaro reaction?",
      "options": [
        {
          "text": "Methanal and ethanal",
          "feedback": "Ethanal has α-H."
        },
        {
          "text": "Ethanal and propanal",
          "feedback": "Both have α-H: aldol."
        },
        {
          "text": "Methanal and benzaldehyde",
          "correct": true,
          "feedback": "Neither has α-H."
        },
        {
          "text": "Propanone and benzaldehyde",
          "feedback": "Propanone has α-H."
        }
      ]
    },
    {
      "id": "alpha-hydrogen.p-aldol-propanone",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Write the aldol condensation of propanone and name the products.",
      "modelAnswer": "In alkali, two propanone molecules combine to give 4-hydroxy-4-methylpentan-2-one, (CH₃)₂C(OH)CH₂COCH₃ (a ketol).\nOn heating it loses water to give 4-methylpent-3-en-2-one, (CH₃)₂C=CHCOCH₃."
    },
    {
      "id": "alpha-hydrogen.p-benzalacetophenone",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Benzaldehyde reacts with acetophenone in dilute NaOH. Explain why one main product forms, and name it.",
      "modelAnswer": "Benzaldehyde has no α-hydrogen, so it can only act as the electrophile (acceptor), not form an enolate.\nAcetophenone has α-hydrogens, so its enolate attacks benzaldehyde.\nAfter dehydration the product is 1,3-diphenylprop-2-en-1-one (benzalacetophenone), C₆H₅CH=CHCOC₆H₅."
    },
    {
      "id": "alpha-hydrogen.p-case-cross",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A perfumer wants cinnamaldehyde, C₆H₅CH=CHCHO, from benzaldehyde and ethanal in dilute NaOH.",
      "parts": [
        {
          "kind": "mcq",
          "id": "alpha-hydrogen.p-case-cross-1",
          "question": "Which molecule forms the enolate?",
          "options": [
            {
              "text": "Ethanal",
              "correct": true,
              "feedback": "It has α-H."
            },
            {
              "text": "Both",
              "feedback": "Only ethanal."
            },
            {
              "text": "Benzaldehyde",
              "feedback": "No α-H."
            },
            {
              "text": "Neither",
              "feedback": "Ethanal does."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alpha-hydrogen.p-case-cross-2",
          "question": "The aldol formed first is",
          "options": [
            {
              "text": "benzyl alcohol",
              "feedback": "Cannizzaro product."
            },
            {
              "text": "3-hydroxybutanal",
              "feedback": "That's ethanal self-aldol (a side product)."
            },
            {
              "text": "benzoic acid",
              "feedback": "No."
            },
            {
              "text": "3-hydroxy-3-phenylpropanal",
              "correct": true,
              "feedback": "C₆H₅CH(OH)CH₂CHO."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alpha-hydrogen.p-case-cross-3",
          "question": "Cinnamaldehyde forms by",
          "options": [
            {
              "text": "dehydration of the aldol",
              "correct": true,
              "feedback": "Gives C=C conjugated with the ring."
            },
            {
              "text": "reduction",
              "feedback": "No."
            },
            {
              "text": "oxidation",
              "feedback": "No."
            },
            {
              "text": "decarboxylation",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alpha-hydrogen.p-case-cross-4",
          "question": "A side reaction to minimise is",
          "options": [
            {
              "text": "Cannizzaro of ethanal",
              "feedback": "It has α-H."
            },
            {
              "text": "self-aldol of ethanal",
              "correct": true,
              "feedback": "Ethanal can react with itself."
            },
            {
              "text": "iodoform reaction",
              "feedback": "No iodine."
            },
            {
              "text": "aldol of benzaldehyde with itself",
              "feedback": "Impossible: no α-H."
            }
          ]
        }
      ]
    },
    {
      "id": "alpha-hydrogen.p-synthesis-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Using reactions from this chapter, outline how to convert (a) ethanal to but-2-enal, (b) benzaldehyde to benzyl alcohol and benzoic acid in one step, (c) propanone to 2-methylpropan-2-ol, (d) benzene to benzoic acid, (e) ethanoic acid to methane.",
      "modelAnswer": "(a) Aldol condensation of ethanal in dilute NaOH gives 3-hydroxybutanal, which dehydrates on heating to but-2-enal.\n(b) Cannizzaro reaction: heating benzaldehyde with concentrated NaOH gives benzyl alcohol and sodium benzoate (then acidify).\n(c) Propanone with CH₃MgBr in dry ether, then hydrolysis, gives 2-methylpropan-2-ol.\n(d) Friedel–Crafts alkylation to toluene (CH₃Cl/AlCl₃), then oxidation with alkaline KMnO₄ and acidification, gives benzoic acid.\n(e) Convert to sodium ethanoate with NaOH, then heat with soda lime to give methane."
    },
  ],
  // practice-bank:end
};
