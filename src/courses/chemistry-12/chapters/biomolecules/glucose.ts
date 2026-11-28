import type { Topic } from "../../schema";
import { ar } from "../shared";

export const glucose: Topic = {
  id: "glucose",
  title: "Glucose",
  summary: "Chemists worked out glucose's structure one reaction at a time: a six-carbon straight chain, an aldehyde group, five –OH groups. Then some facts didn't fit, and the answer was a ring.",
  minutes: 22,
  screens: [
    {
      type: "hook",
      messages: ["Glucose has an aldehyde group, yet it does not give Schiff's test or form a bisulphite compound, which simple aldehydes do."],
      question: {
        kind: "mcq",
        id: "glucose.ring",
        question: "What does this suggest?",
        options: [
          {
            text: "Most glucose exists not as an open chain but as a ring, in which the –CHO group is tied up",
            correct: true,
            feedback: "Yes. The open-chain form explains most reactions; the ring explains the exceptions.",
          },
          { text: "Glucose has no carbonyl group", feedback: "Other tests show it has one." },
          { text: "Schiff's reagent is faulty", feedback: "It works for other aldehydes." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Glucose occurs free in sweet fruits and honey, and combined in sucrose, starch and cellulose.",
        "**Preparation**: (1) **from sucrose**: boil with dilute HCl or H₂SO₄ in alcoholic solution: sucrose → glucose + fructose. (2) **from starch** (commercially): boil with dilute H₂SO₄ at **393 K under 2–3 atm**: $\\ce{(C6H10O5)_n + nH2O ->[H+] nC6H12O6}$.",
      ],
    },
    {
      type: "name-it",
      term: "Evidence for the open-chain structure",
      statement:
        "(1) Molecular formula **C₆H₁₂O₆**. (2) Prolonged heating with **HI** gives **n-hexane**: the six carbons are in a **straight chain**. (3) Glucose forms an **oxime** with hydroxylamine and a **cyanohydrin** with HCN: it has a **carbonyl group**. (4) **Bromine water** (mild oxidant) gives **gluconic acid** (six carbons): the carbonyl is an **aldehyde** (–CHO). (5) **Acetic anhydride** gives a **pentaacetate**: there are **five –OH groups**, on different carbons since it's stable. (6) **Nitric acid** oxidises both glucose and gluconic acid to **saccharic acid**, a dicarboxylic acid: there's a **primary alcohol (–CH₂OH)** group. So: OHC–(CHOH)₄–CH₂OH.",
    },
    {
      type: "predict",
      messages: ["Glucose is warmed with bromine water."],
      question: {
        kind: "mcq",
        id: "glucose.br2",
        question: "The product shows that",
        options: [
          { text: "the carbonyl group is an aldehyde (gluconic acid forms with the same number of carbons)", correct: true, feedback: "A mild oxidant oxidises only –CHO to –COOH." },
          { text: "there are five –OH groups", feedback: "That's the pentaacetate result." },
          { text: "the chain is straight", feedback: "That's the HI result." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Configuration.** Glucose is **D-(+)-glucose**: 'D' means the –OH on the lowest asymmetric carbon (C-5) is on the right in the Fischer projection, like D-(+)-glyceraldehyde; '(+)' means it is **dextrorotatory**. D and L describe configuration, not the direction of rotation.",
        "**Cyclic structure.** The open chain can't explain: (1) no Schiff's test and no bisulphite product; (2) the pentaacetate doesn't react with hydroxylamine (no free –CHO); (3) glucose exists in **two crystalline forms**: **α** (m.p. 419 K, from concentrated solution at 303 K) and **β** (m.p. 423 K, from a hot saturated solution at 371 K).",
      ],
    },
    {
      type: "name-it",
      term: "Cyclic structure and anomers",
      statement:
        "The –OH at **C-5** adds to the –CHO group, forming a **six-membered ring** (a cyclic hemiacetal): the **pyranose** structure, named after pyran. C-1 becomes a new asymmetric centre, the **anomeric carbon**, so there are two forms, **α-D-glucopyranose** and **β-D-glucopyranose**, which differ only in the configuration at C-1. They are called **anomers**. In water, the ring opens and closes, and a tiny amount of open-chain form is in equilibrium with both.",
    },
    {
      type: "trap",
      messages: ["A student says: \"D-glucose is dextrorotatory because it is D.\""],
      question: {
        kind: "mcq",
        id: "glucose.dl",
        question: "What's wrong?",
        options: [
          {
            text: "D refers to configuration (related to D-glyceraldehyde); the (+) sign shows the rotation, and the two are independent",
            correct: true,
            feedback: "Yes. D-fructose, for example, is laevorotatory.",
          },
          { text: "Nothing", feedback: "D and + are independent." },
          { text: "D-glucose is laevorotatory", feedback: "It's dextrorotatory, but not because it's D." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Which experiment shows each feature of glucose? (a) six carbons in a straight chain; (b) an aldehyde group; (c) five –OH groups; (d) a primary alcohol group.",
      steps: [
        "(a) Heating with HI gives n-hexane.",
        "(b) Bromine water gives gluconic acid (oxidation of –CHO without losing carbons); oxime/cyanohydrin formation shows C=O.",
        "(c) Acetylation with acetic anhydride gives a pentaacetate.",
        "(d) HNO₃ oxidises gluconic acid further to saccharic acid (two –COOH), so the other end was –CH₂OH.",
      ],
      answer: "HI; bromine water; acetic anhydride; nitric acid.",
    },
    {
      type: "explain-it",
      id: "glucose.explain",
      prompt: "Give evidence for the open-chain structure of glucose, and explain which facts led to its cyclic structure.",
      modelAnswer:
        "Glucose has the formula C₆H₁₂O₆. On prolonged heating with HI it gives n-hexane, so its six carbons form a straight chain. It forms an oxime with hydroxylamine and a cyanohydrin with HCN, showing a carbonyl group, and bromine water oxidises it to six-carbon gluconic acid, showing the carbonyl is an aldehyde. Acetylation gives a pentaacetate, showing five –OH groups, and nitric acid oxidises it to saccharic acid, a dicarboxylic acid, showing a primary alcohol group; so it is OHC–(CHOH)₄–CH₂OH. However, glucose does not give Schiff's test or form a bisulphite addition product, its pentaacetate does not react with hydroxylamine, and it exists in two crystalline forms, α (m.p. 419 K) and β (m.p. 423 K). These are explained by a six-membered (pyranose) ring formed when the –OH at C-5 adds to the –CHO group, making C-1 an anomeric carbon with α and β configurations.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "glucose.exam-hi",
          question: "What does the formation of n-hexane from glucose with HI show?",
          modelAnswer: "All six carbon atoms of glucose are linked in a straight chain.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "glucose.exam-ar",
          question:
            "**Assertion (A):** α- and β-D-glucose are called anomers.\n**Reason (R):** They differ only in the configuration at C-1.",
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
          id: "glucose.exam-prep",
          question: "How is glucose prepared commercially from starch? Write the equation.",
          modelAnswer: "Starch is boiled with dilute sulphuric acid at 393 K under a pressure of 2–3 atm.\n(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆ (in the presence of H⁺).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "glucose.exam-pentaacetate",
          question: "Glucose pentaacetate does not react with hydroxylamine. This shows that",
          options: [
            { text: "there is no free –CHO group in the pentaacetate", correct: true, feedback: "Supports the cyclic structure." },
            { text: "glucose has no –OH groups", feedback: "It has five." },
            { text: "glucose is a ketose", feedback: "It's an aldose." },
            { text: "hydroxylamine is inert", feedback: "It reacts with glucose itself." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Anomers", meaning: "Cyclic sugars differing only in configuration at the anomeric carbon (C-1 in glucose): α and β." },
        { term: "Pyranose", meaning: "A six-membered sugar ring (like pyran)." },
      ],
      points: [
        "Preparation: sucrose + dil. acid (alcoholic) → glucose + fructose; starch + dil. H₂SO₄ at 393 K, 2–3 atm → glucose.",
        "Evidence: HI → n-hexane (straight chain); NH₂OH → oxime, HCN → cyanohydrin (C=O); Br₂ water → gluconic acid (–CHO); (CH₃CO)₂O → pentaacetate (5 –OH); HNO₃ → saccharic acid (–CH₂OH).",
        "D-(+)-glucose: D = configuration at C-5 (like D-glyceraldehyde); + = dextrorotatory.",
        "Ring: no Schiff's test or NaHSO₃ product; pentaacetate doesn't react with NH₂OH; α (419 K) and β (423 K) forms; C-5 –OH forms the pyranose ring.",
      ],
      mistakes: ["D/L is configuration, not rotation."],
      examTips: ["Pair each reagent with the structural feature it proves."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "glucose.p-pentaacetate",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What does the formation of glucose pentaacetate show? What does the reaction of glucose with HI show?",
      "modelAnswer": "Acetylation of glucose with acetic anhydride gives a pentaacetate, showing five –OH groups on different carbons.\nProlonged heating with HI gives n-hexane, showing the six carbons are in a straight chain."
    },
    {
      "id": "glucose.p-case-structure",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Glucose was studied by several reactions: with HI it gave n-hexane; with hydroxylamine an oxime; with bromine water gluconic acid; with acetic anhydride a pentaacetate.",
      "parts": [
        {
          "kind": "mcq",
          "id": "glucose.p-case-structure-1",
          "question": "n-Hexane shows",
          "options": [
            {
              "text": "an aldehyde",
              "feedback": "That's bromine water."
            },
            {
              "text": "five –OH groups",
              "feedback": "That's the pentaacetate."
            },
            {
              "text": "a straight chain of six carbons",
              "correct": true,
              "feedback": "No branching."
            },
            {
              "text": "a ring",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "glucose.p-case-structure-2",
          "question": "The oxime shows",
          "options": [
            {
              "text": "a carboxyl group",
              "feedback": "No."
            },
            {
              "text": "a carbonyl group",
              "correct": true,
              "feedback": "C=O reacts with NH₂OH."
            },
            {
              "text": "a ring",
              "feedback": "No."
            },
            {
              "text": "an amino group",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "glucose.p-case-structure-3",
          "question": "Gluconic acid shows the carbonyl is",
          "options": [
            {
              "text": "an ester",
              "feedback": "No."
            },
            {
              "text": "a ketone",
              "feedback": "Ketones aren't oxidised by bromine water."
            },
            {
              "text": "an acid",
              "feedback": "It becomes one."
            },
            {
              "text": "an aldehyde",
              "correct": true,
              "feedback": "Mild oxidation of –CHO."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "glucose.p-case-structure-4",
          "question": "The pentaacetate shows",
          "options": [
            {
              "text": "five carbons",
              "feedback": "Six carbons."
            },
            {
              "text": "a five-membered ring",
              "feedback": "No."
            },
            {
              "text": "five C=O groups",
              "feedback": "No."
            },
            {
              "text": "five –OH groups",
              "correct": true,
              "feedback": "Each acetylated."
            }
          ]
        }
      ]
    },
    {
      "id": "glucose.p-glucose-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Give evidence for the open-chain structure of glucose, and explain why a cyclic structure was proposed.",
      "modelAnswer": "Heating with HI gives n-hexane, so the six carbons form a straight chain; oxime and cyanohydrin formation show a carbonyl group.\nBromine water oxidises glucose to gluconic acid, showing the carbonyl is an aldehyde.\nA pentaacetate shows five –OH groups, and nitric acid gives saccharic acid, showing a primary alcohol group.\nHowever, glucose gives no Schiff's test or bisulphite product, and its pentaacetate does not react with hydroxylamine, so there is no free –CHO.\nIt also exists as α and β forms, explained by a six-membered pyranose ring formed by the C-5 –OH adding to the –CHO."
    },
    {
      "id": "glucose.p-anomers",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "α- and β-D-glucose differ in configuration at",
      "options": [
        {
          "text": "C-2",
          "feedback": "No."
        },
        {
          "text": "C-6",
          "feedback": "Not asymmetric."
        },
        {
          "text": "C-1",
          "correct": true,
          "feedback": "The anomeric carbon."
        },
        {
          "text": "C-5",
          "feedback": "That decides D/L."
        }
      ]
    },
    {
      "id": "glucose.p-ar-dl",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Glucose is D-(+)-glucose.\n**Reason (R):** Glucose is an aldohexose.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: D refers to configuration at C-5, + to rotation."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both true, unrelated."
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
      "id": "glucose.p-schiff",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two facts that the open-chain structure of glucose cannot explain.",
      "modelAnswer": "Glucose does not give Schiff's test or form a bisulphite addition product, even though it has an aldehyde group.\nGlucose pentaacetate does not react with hydroxylamine, and glucose exists in two crystalline forms, α and β."
    },
    {
      "id": "glucose.p-saccharic",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Oxidation of glucose with nitric acid gives saccharic acid. This shows glucose contains",
      "options": [
        {
          "text": "a ring",
          "feedback": "No."
        },
        {
          "text": "a ketone group",
          "feedback": "No."
        },
        {
          "text": "a primary alcohol group (–CH₂OH)",
          "correct": true,
          "feedback": "Oxidised to the second –COOH."
        },
        {
          "text": "a carboxyl group",
          "feedback": "It's formed."
        }
      ]
    },
    {
      "id": "glucose.p-ar-anomers",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** α-D-Glucose and β-D-glucose are anomers.\n**Reason (R):** They differ in configuration at the anomeric carbon, C-1.",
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
      "id": "glucose.p-cyclic",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "How does the cyclic structure of glucose explain the existence of α and β forms?",
      "modelAnswer": "The –OH at C-5 adds to the –CHO at C-1, forming a six-membered ring and making C-1 a new asymmetric (anomeric) carbon.\nThe –OH on C-1 can point either way, giving two anomers, α (m.p. 419 K) and β (m.p. 423 K)."
    },
    {
      "id": "glucose.p-case-cyclic",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Glucose has an aldehyde group according to its reactions with HCN and bromine water, but it does not give Schiff's test, its pentaacetate doesn't react with hydroxylamine, and it crystallises in two forms: α (m.p. 419 K) and β (m.p. 423 K).",
      "parts": [
        {
          "kind": "mcq",
          "id": "glucose.p-case-cyclic-1",
          "question": "These puzzles are explained by",
          "options": [
            {
              "text": "impurities",
              "feedback": "No."
            },
            {
              "text": "glucose being a ketone",
              "feedback": "It's an aldose."
            },
            {
              "text": "glucose being a polymer",
              "feedback": "No."
            },
            {
              "text": "a cyclic hemiacetal structure",
              "correct": true,
              "feedback": "Six-membered ring."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "glucose.p-case-cyclic-2",
          "question": "The ring forms by addition of the –OH at",
          "options": [
            {
              "text": "C-2 to C-1",
              "feedback": "No."
            },
            {
              "text": "C-4 to C-1",
              "feedback": "That would be five-membered."
            },
            {
              "text": "C-5 to the –CHO at C-1",
              "correct": true,
              "feedback": "Pyranose."
            },
            {
              "text": "C-6 to C-1",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "glucose.p-case-cyclic-3",
          "question": "The ring is called",
          "options": [
            {
              "text": "lactone",
              "feedback": "No."
            },
            {
              "text": "furanose",
              "feedback": "Five-membered."
            },
            {
              "text": "benzene",
              "feedback": "No."
            },
            {
              "text": "pyranose",
              "correct": true,
              "feedback": "Like pyran, six-membered."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "glucose.p-case-cyclic-4",
          "question": "The α and β forms are",
          "options": [
            {
              "text": "identical",
              "feedback": "Different m.p."
            },
            {
              "text": "anomers differing at C-1",
              "correct": true,
              "feedback": "Anomeric carbon."
            },
            {
              "text": "enantiomers",
              "feedback": "Not mirror images."
            },
            {
              "text": "structural isomers",
              "feedback": "Same connectivity."
            }
          ]
        }
      ]
    },
    {
      "id": "glucose.p-prep-structure-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Describe two methods of preparing glucose and explain the configuration D-(+)-glucose and its cyclic structure.",
      "modelAnswer": "Glucose is made by boiling sucrose with dilute HCl or H₂SO₄ in alcoholic solution, giving glucose and fructose.\nCommercially, starch is boiled with dilute H₂SO₄ at 393 K under 2–3 atm, giving glucose.\n'D' means the –OH on C-5 lies on the right in the Fischer projection, relating it to D-(+)-glyceraldehyde; '(+)' means it is dextrorotatory.\nIn the cyclic form the C-5 –OH adds to the C-1 aldehyde, giving a six-membered pyranose ring.\nC-1 becomes the anomeric carbon, giving α- and β-D-glucopyranose, which differ only at C-1."
    },
  ],
  // practice-bank:end
};
