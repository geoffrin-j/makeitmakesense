import type { Topic } from "../../schema";
import { ar } from "../shared";

export const alcPhenolAcidity: Topic = {
  id: "alc-phenol-acidity",
  title: "Acidity of alcohols and phenols",
  summary: "Phenol turns blue litmus faintly red and dissolves in NaOH; ethanol does neither. Resonance in the phenoxide ion makes the difference.",
  minutes: 17,
  screens: [
    {
      type: "hook",
      messages: ["Sodium metal fizzes with both ethanol and phenol, releasing hydrogen. But only phenol dissolves in aqueous sodium hydroxide."],
      question: {
        kind: "mcq",
        id: "alc-phenol-acidity.naoh",
        question: "What does this show?",
        options: [
          {
            text: "Both are acidic enough to react with Na, but only phenol is acidic enough to react with NaOH",
            correct: true,
            feedback: "Yes. Phenol (pKa 10) is a much stronger acid than ethanol (pKa about 16).",
          },
          { text: "Ethanol isn't acidic at all", feedback: "It does react with sodium, releasing H₂: it's very weakly acidic." },
          { text: "Phenol is a base", feedback: "It neutralises NaOH, so it acts as an acid." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Alcohols react with active metals: $\\ce{2R-OH + 2Na -> 2R-O-Na+ + H2}$, giving sodium alkoxides. Phenols react with Na and also with **NaOH**: $\\ce{C6H5OH + NaOH -> C6H5O-Na+ + H2O}$.",
        "In alcohols the O–H bond is polar. **Alkyl groups release electrons** (+I effect), increasing electron density on oxygen and making it harder to lose H⁺. So acid strength: **1° > 2° > 3° alcohols**.",
        "Alcohols are even **weaker acids than water**: $\\ce{R-O- + H2O -> R-OH + OH-}$ shows the alkoxide is a stronger base than hydroxide. Alkoxides are strong bases.",
      ],
    },
    {
      type: "name-it",
      term: "Why phenol is more acidic than alcohols",
      statement:
        "In phenol the –OH is attached to an **sp²** carbon, which is more electronegative and pulls electron density from oxygen, increasing the polarity of O–H. More importantly, the **phenoxide ion is stabilised by resonance**: its negative charge is delocalised over the ring (ortho and para carbons). The alkoxide ion's charge is localised on oxygen. Phenol itself is also resonance-stabilised, but its resonance structures involve charge separation and are less stable, so ionisation is favoured more for phenol.",
    },
    {
      type: "visual",
      visual: "acidity-ladder",
      caption: "Pick a compound to see its pKa on the scale. Electron-withdrawing groups at ortho or para push phenols to stronger acidity; electron-releasing groups make them weaker.",
    },
    {
      type: "predict",
      messages: ["p-Nitrophenol has pKa 7.1; phenol 10.0; p-cresol (p-methylphenol) 10.2."],
      question: {
        kind: "mcq",
        id: "alc-phenol-acidity.nitro",
        question: "Why is p-nitrophenol the strongest acid of the three?",
        options: [
          {
            text: "The –NO₂ group withdraws electrons and spreads the phenoxide's negative charge further, stabilising it",
            correct: true,
            feedback: "Yes. Electron-withdrawing groups at o and p increase acidity; electron-releasing groups like –CH₃ decrease it.",
          },
          { text: "–NO₂ releases electrons to oxygen", feedback: "–NO₂ is strongly electron-withdrawing." },
          { text: "p-Nitrophenol has more hydrogen atoms", feedback: "Acidity depends on stabilising the anion." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Substituent effects: **electron-withdrawing** groups (–NO₂) increase acidity, most strongly at **ortho and para** where they can delocalise the charge; that's why o- (7.2) and p-nitrophenol (7.1) are stronger than m-nitrophenol (8.3). 2,4,6-Trinitrophenol (picric acid) is a strong acid.",
        "**Electron-releasing** groups (–CH₃, alkyl) **decrease** acidity: cresols (pKa about 10.1–10.2) are slightly weaker than phenol. The lower the pKa, the stronger the acid.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"m-Nitrophenol should be the strongest nitrophenol, because nothing blocks the nitro group at the meta position.\""],
      question: {
        kind: "mcq",
        id: "alc-phenol-acidity.meta",
        question: "What's wrong?",
        options: [
          {
            text: "At meta, –NO₂ can't take part in delocalising the phenoxide's negative charge; it acts only through its inductive effect",
            correct: true,
            feedback: "Yes. So meta (8.3) is weaker than ortho (7.2) and para (7.1).",
          },
          { text: "Nothing: meta is strongest", feedback: "Experiment shows meta is weakest of the three." },
          { text: "Meta-nitro groups release electrons", feedback: "They still withdraw by induction, just not by resonance." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Arrange in increasing order of acid strength: ethanol, phenol, water, p-nitrophenol, p-cresol.",
      steps: [
        "Ethanol (pKa ≈ 15.9) is weaker than water (≈ 15.7), because the ethyl group releases electrons.",
        "p-Cresol (10.2) is slightly weaker than phenol (10.0): –CH₃ releases electrons.",
        "p-Nitrophenol (7.1) is strongest: –NO₂ withdraws electrons and stabilises the anion.",
      ],
      answer: "Ethanol < water < p-cresol < phenol < p-nitrophenol.",
    },
    {
      type: "explain-it",
      id: "alc-phenol-acidity.explain",
      prompt: "Explain why phenol is more acidic than ethanol, and why o- and p-nitrophenols are more acidic than phenol.",
      modelAnswer:
        "When phenol loses a proton it forms the phenoxide ion, whose negative charge is delocalised over the benzene ring by resonance, stabilising the ion. When ethanol loses a proton the ethoxide ion forms, whose charge is localised on oxygen, and the ethyl group's electron-releasing (+I) effect makes it even less stable. Also, in phenol the –OH is attached to an sp² carbon, which withdraws electron density and makes the O–H bond more polar. Therefore phenol ionises more readily and is the stronger acid. A nitro group at the ortho or para position is strongly electron-withdrawing and helps delocalise the negative charge of the phenoxide ion further by resonance, stabilising it more, so o- and p-nitrophenols are stronger acids than phenol.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "alc-phenol-acidity.exam-pka",
          question: "Which is the stronger acid: a compound with pKa 7 or one with pKa 10?",
          modelAnswer: "The one with pKa 7: a lower pKa means a stronger acid.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "alc-phenol-acidity.exam-ar",
          question:
            "**Assertion (A):** Phenol is more acidic than ethanol.\n**Reason (R):** The phenoxide ion is stabilised by resonance, while the ethoxide ion is not.",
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
          id: "alc-phenol-acidity.exam-alcohols",
          question: "Arrange primary, secondary and tertiary alcohols in order of decreasing acid strength, and explain.",
          modelAnswer: "Acid strength decreases 1° > 2° > 3°.\nAlkyl groups release electrons (+I effect), increasing electron density on oxygen and destabilising the alkoxide ion; tertiary alcohols have the most alkyl groups.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "alc-phenol-acidity.exam-strongest",
          question: "Which is the strongest acid?",
          options: [
            { text: "2,4,6-Trinitrophenol", correct: true, feedback: "Three o/p –NO₂ groups make picric acid a strong acid." },
            { text: "p-Nitrophenol", feedback: "One –NO₂ group: less acidic than picric acid." },
            { text: "Phenol", feedback: "pKa 10." },
            { text: "Ethanol", feedback: "Weakest." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      formulas: [{ tex: "\\ce{2R-OH + 2Na -> 2RONa + H2}", note: "Alcohols and phenols both react with Na; only phenols with NaOH." }],
      points: [
        "Acidity of alcohols: 1° > 2° > 3° (+I of alkyl groups); alcohols are weaker acids than water; alkoxides are strong bases.",
        "Phenol (pKa 10) ≫ ethanol (≈ 15.9): phenoxide resonance-stabilised; sp² carbon.",
        "pKa: o-nitrophenol 7.2, m-nitrophenol 8.3, p-nitrophenol 7.1, phenol 10.0, cresols ≈ 10.1–10.2.",
        "Electron-withdrawing groups at o/p increase acidity; electron-releasing groups decrease it.",
      ],
      mistakes: ["Lower pKa = stronger acid.", "Meta –NO₂ helps only by induction."],
      examTips: ["Always compare the stability of the conjugate bases (alkoxide vs phenoxide)."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "alc-phenol-acidity.p-ar-phenol",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Phenol is more acidic than ethanol.\n**Reason (R):** The phenoxide ion is stabilised by resonance.",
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
      "id": "alc-phenol-acidity.p-acidity-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Explain why (a) alcohols are weaker acids than water, (b) phenol is more acidic than ethanol, and (c) p-nitrophenol is more acidic than phenol, while p-cresol is less acidic.",
      "modelAnswer": "(a) Alkyl groups release electrons (+I effect), increasing electron density on oxygen and destabilising the alkoxide ion, so alcohols lose H⁺ less readily than water.\n(b) In phenol the –OH is on an sp² carbon, and the phenoxide ion is stabilised by delocalisation of its negative charge over the ring.\nThe ethoxide ion has no such stabilisation, so phenol is the stronger acid.\n(c) The –NO₂ group at para withdraws electrons and further delocalises the negative charge, stabilising the phenoxide, so p-nitrophenol is more acidic.\nThe –CH₃ group in p-cresol releases electrons, destabilising the phenoxide, so p-cresol is less acidic than phenol."
    },
    {
      "id": "alc-phenol-acidity.p-strongest",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the strongest acid?",
      "options": [
        {
          "text": "p-Cresol",
          "feedback": "pKa 10.2."
        },
        {
          "text": "Ethanol",
          "feedback": "pKa about 15.9."
        },
        {
          "text": "Phenol",
          "feedback": "pKa 10.0."
        },
        {
          "text": "p-Nitrophenol",
          "correct": true,
          "feedback": "pKa 7.1."
        }
      ]
    },
    {
      "id": "alc-phenol-acidity.p-nitro-order",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Arrange o-, m- and p-nitrophenol and phenol in order of increasing acid strength, and explain the position of m-nitrophenol.",
      "modelAnswer": "Phenol (10.0) < m-nitrophenol (8.3) < o-nitrophenol (7.2) ≈ p-nitrophenol (7.1).\nAll nitro groups withdraw electrons and stabilise the phenoxide ion, so each nitrophenol is stronger than phenol.\nAt the meta position the nitro group withdraws only by induction, as it cannot share the delocalised negative charge, so m-nitrophenol is the weakest of the three."
    },
    {
      "id": "alc-phenol-acidity.p-case-pka",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "pKa values: ethanol 15.9, water 15.7, phenol 10.0, p-cresol 10.2, m-nitrophenol 8.3, o-nitrophenol 7.2, p-nitrophenol 7.1.",
      "parts": [
        {
          "kind": "mcq",
          "id": "alc-phenol-acidity.p-case-pka-1",
          "question": "Which reacts with aqueous NaOH?",
          "options": [
            {
              "text": "Water",
              "feedback": "No reaction to speak of."
            },
            {
              "text": "Phenol",
              "correct": true,
              "feedback": "Acidic enough (pKa 10)."
            },
            {
              "text": "Ethanol",
              "feedback": "Weaker than water."
            },
            {
              "text": "None",
              "feedback": "Phenol does."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alc-phenol-acidity.p-case-pka-2",
          "question": "Ethanol is weaker than water because",
          "options": [
            {
              "text": "ethanol has more hydrogen atoms",
              "feedback": "Not the reason."
            },
            {
              "text": "ethanol is a gas",
              "feedback": "It's a liquid."
            },
            {
              "text": "ethoxide is resonance-stabilised",
              "feedback": "It isn't."
            },
            {
              "text": "the ethyl group releases electrons, destabilising ethoxide",
              "correct": true,
              "feedback": "+I effect."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alc-phenol-acidity.p-case-pka-3",
          "question": "p-Cresol is slightly weaker than phenol because",
          "options": [
            {
              "text": "of hydrogen bonding",
              "feedback": "Not the main factor."
            },
            {
              "text": "–CH₃ withdraws electrons",
              "feedback": "It releases."
            },
            {
              "text": "–CH₃ releases electrons",
              "correct": true,
              "feedback": "Destabilises phenoxide."
            },
            {
              "text": "p-cresol has no –OH",
              "feedback": "It has –OH."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "alc-phenol-acidity.p-case-pka-4",
          "question": "The strongest acid listed is",
          "options": [
            {
              "text": "p-nitrophenol",
              "correct": true,
              "feedback": "Lowest pKa (7.1)."
            },
            {
              "text": "o-nitrophenol",
              "feedback": "7.2: very close, but slightly weaker."
            },
            {
              "text": "m-nitrophenol",
              "feedback": "8.3."
            },
            {
              "text": "phenol",
              "feedback": "10.0."
            }
          ]
        }
      ]
    },
    {
      "id": "alc-phenol-acidity.p-picric",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is the strongest acid?",
      "options": [
        {
          "text": "Ethanoic acid",
          "feedback": "pKa 4.76; picric acid is about 0.4."
        },
        {
          "text": "2,4,6-Trinitrophenol",
          "correct": true,
          "feedback": "Three o/p nitro groups."
        },
        {
          "text": "p-Nitrophenol",
          "feedback": "One nitro group."
        },
        {
          "text": "2,4-Dinitrophenol",
          "feedback": "Two nitro groups."
        }
      ]
    },
    {
      "id": "alc-phenol-acidity.p-phenoxide-vs",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Phenol is itself resonance-stabilised, yet it ionises more readily than ethanol. Explain.",
      "modelAnswer": "The resonance structures of phenol involve separation of positive and negative charge, so they contribute less and stabilise phenol only a little.\nThe resonance structures of the phenoxide ion carry only a negative charge spread over the ring, so they stabilise it much more, favouring ionisation."
    },
    {
      "id": "alc-phenol-acidity.p-acidity-explain-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Arrange ethanol, water, phenol, p-cresol, p-nitrophenol and 2,4,6-trinitrophenol in increasing acid strength, and explain each step of the order.",
      "modelAnswer": "Order: ethanol < water < p-cresol < phenol < p-nitrophenol < 2,4,6-trinitrophenol.\nEthanol is weaker than water because the ethyl group's +I effect destabilises the ethoxide ion.\nPhenols are much stronger than water because the phenoxide ion's negative charge is delocalised over the ring; p-cresol is slightly weaker than phenol because –CH₃ releases electrons.\np-Nitrophenol is stronger because the para –NO₂ withdraws electrons and further delocalises the negative charge.\n2,4,6-Trinitrophenol is strongest, as three ortho/para nitro groups stabilise the phenoxide so much that it is a strong acid."
    },
  ],
  // practice-bank:end
};
