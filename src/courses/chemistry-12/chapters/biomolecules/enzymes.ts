import type { Topic } from "../../schema";
import { ar } from "../shared";

export const enzymes: Topic = {
  id: "enzymes",
  title: "Enzymes",
  summary: "Digesting a meal at body temperature would take years without enzymes. These protein catalysts are fast, tiny in amount needed, and extremely choosy about what they act on.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["In the lab, hydrolysing sucrose needs boiling with acid. In your body, the enzyme sucrase does it at 37 °C in seconds."],
      question: {
        kind: "mcq",
        id: "enzymes.how",
        question: "How does the enzyme do it?",
        options: [
          {
            text: "It provides a pathway with a much lower activation energy, like any catalyst",
            correct: true,
            feedback: "Yes. Enzymes are biological catalysts.",
          },
          { text: "It raises body temperature", feedback: "Body temperature stays at 37 °C." },
          { text: "It is used up in the reaction", feedback: "Like any catalyst, it's regenerated." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Enzymes",
      statement:
        "Enzymes are **biocatalysts**: they catalyse the reactions of life. **Almost all enzymes are globular proteins.** They are **highly specific**, acting on a particular reaction or a particular class of compounds, and they are needed only in **small quantities**. Like chemical catalysts, they work by **lowering the activation energy**.",
    },
    {
      type: "chat",
      messages: [
        "Naming: enzymes are often named after the compound they act on, ending in **-ase**: **maltase** hydrolyses maltose to glucose; **sucrase** (invertase) hydrolyses sucrose. Some are named after the reaction they catalyse: enzymes that catalyse oxidation of one substrate with reduction of another are **oxidoreductases**.",
        "Specificity comes from shape: the substrate fits into a particular region of the folded enzyme, the **active site**, much like a key in a lock. That's why an enzyme loses activity if it is denatured.",
      ],
    },
    {
      type: "predict",
      messages: ["An enzyme hydrolyses lactose but has no effect on maltose."],
      question: {
        kind: "mcq",
        id: "enzymes.specific",
        question: "This illustrates enzymes'",
        options: [
          { text: "specificity", correct: true, feedback: "Each enzyme fits particular substrates." },
          { text: "instability", feedback: "It's about selectivity." },
          { text: "need for high temperature", feedback: "No." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says: \"Since enzymes speed up reactions, adding more enzyme to a reaction at equilibrium will shift it towards products.\""],
      question: {
        kind: "mcq",
        id: "enzymes.equilibrium",
        question: "What's wrong?",
        options: [
          {
            text: "Like any catalyst, an enzyme speeds up both directions equally and doesn't change the equilibrium position",
            correct: true,
            feedback: "Yes. It only helps equilibrium be reached faster.",
          },
          { text: "Nothing", feedback: "Catalysts don't shift equilibrium." },
          { text: "Enzymes only work backwards", feedback: "They speed up both directions." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Name the enzyme and products: (a) maltose hydrolysis; (b) sucrose hydrolysis; (c) fermentation of glucose to ethanol (from Unit 7).",
      steps: [
        "(a) Maltase: maltose → 2 glucose.",
        "(b) Sucrase (invertase): sucrose → glucose + fructose.",
        "(c) Zymase (in yeast): glucose → ethanol + CO₂.",
      ],
      answer: "Maltase; invertase/sucrase; zymase.",
    },
    {
      type: "explain-it",
      id: "enzymes.explain",
      prompt: "What are enzymes? State three characteristics and explain how they increase the rate of reactions.",
      modelAnswer:
        "Enzymes are biological catalysts that speed up reactions in living organisms; almost all are globular proteins. They are highly specific, each catalysing a particular reaction or acting on a particular class of compounds, for example maltase hydrolyses maltose to glucose. They are needed only in very small quantities, and like other catalysts they are not used up. They increase the rate by providing an alternative pathway with a lower activation energy, so the reaction proceeds rapidly at body temperature. Their specificity arises because the substrate must fit the active site of the folded enzyme, which is why denatured enzymes lose their activity.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "enzymes.exam-maltase",
          question: "Which enzyme converts maltose into glucose?",
          modelAnswer: "Maltase.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "enzymes.exam-ar",
          question:
            "**Assertion (A):** Almost all enzymes are globular proteins.\n**Reason (R):** Enzymes lower the activation energy of reactions.",
          options: ar(1, [
            "R doesn't explain A: being proteins is about their composition, lowering Ea is about how they work.",
            "Correct. Both true, unrelated.",
            "R is true.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "enzymes.exam-naming",
          question: "How are enzymes named? Give two examples.",
          modelAnswer: "Enzymes are often named after the compound they act on, with the ending -ase, e.g. maltase acts on maltose.\nSome are named after the reaction they catalyse, e.g. oxidoreductases catalyse oxidation–reduction reactions.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "enzymes.exam-heat",
          question: "Why does an enzyme stop working if heated to 80 °C?",
          options: [
            { text: "It is denatured, so its active site loses its shape", correct: true, feedback: "Shape is essential for function." },
            { text: "It is hydrolysed to amino acids at once", feedback: "Heat denatures; it doesn't hydrolyse peptide bonds directly." },
            { text: "Its activation energy rises", feedback: "The enzyme simply stops working." },
            { text: "It becomes a carbohydrate", feedback: "No." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Enzyme", meaning: "A biological catalyst, almost always a globular protein, highly specific, needed in small amounts." }],
      points: [
        "Lower activation energy; don't change the equilibrium position; not used up.",
        "Named with -ase after the substrate (maltase, sucrase/invertase) or the reaction (oxidoreductases).",
        "Specificity: substrate fits the active site (lock and key); denaturation destroys activity.",
      ],
      mistakes: ["Enzymes don't shift equilibrium."],
      examTips: ["Link specificity to the enzyme's 3-D shape."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "enzymes.p-ar-enzyme",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Enzymes are needed only in small quantities.\n**Reason (R):** Almost all enzymes are globular proteins.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: small amounts suffice because enzymes are catalysts, regenerated each cycle."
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
      "id": "enzymes.p-enzymes",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What are enzymes? Give two characteristics and one example.",
      "modelAnswer": "Enzymes are biological catalysts; almost all are globular proteins.\nThey are highly specific to particular reactions or substrates, and are needed only in small amounts because they lower the activation energy and are regenerated.\nFor example, maltase hydrolyses maltose into glucose."
    },
    {
      "id": "enzymes.p-ar-specific",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** A denatured enzyme loses its activity.\n**Reason (R):** Enzyme action depends on the precise shape of its active site.",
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
      "id": "enzymes.p-mechanism",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "How do enzymes speed up reactions, and why are they specific?",
      "modelAnswer": "Enzymes provide an alternative pathway with a lower activation energy, so reactions proceed rapidly at body temperature.\nThey are not used up, so small amounts are enough.\nEach enzyme's substrate must fit its active site, which depends on the enzyme's precise folded shape, so enzymes act only on particular substrates."
    },
    {
      "id": "enzymes.p-case-maltase",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Maltase hydrolyses maltose to glucose at 37 °C. If the enzyme solution is first boiled, no glucose forms. Maltase has no effect on sucrose.",
      "parts": [
        {
          "kind": "mcq",
          "id": "enzymes.p-case-maltase-1",
          "question": "Maltase acts as a",
          "options": [
            {
              "text": "product",
              "feedback": "No."
            },
            {
              "text": "reactant",
              "feedback": "Not used up."
            },
            {
              "text": "inhibitor",
              "feedback": "No."
            },
            {
              "text": "catalyst",
              "correct": true,
              "feedback": "Biocatalyst."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "enzymes.p-case-maltase-2",
          "question": "Boiling stops it because",
          "options": [
            {
              "text": "the reaction becomes endothermic",
              "feedback": "No."
            },
            {
              "text": "the enzyme is denatured",
              "correct": true,
              "feedback": "Shape lost."
            },
            {
              "text": "maltose evaporates",
              "feedback": "No."
            },
            {
              "text": "glucose is destroyed",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "enzymes.p-case-maltase-3",
          "question": "No action on sucrose shows enzymes are",
          "options": [
            {
              "text": "slow",
              "feedback": "No."
            },
            {
              "text": "non-specific",
              "feedback": "Opposite."
            },
            {
              "text": "carbohydrates",
              "feedback": "Proteins."
            },
            {
              "text": "specific",
              "correct": true,
              "feedback": "Shape of active site."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "enzymes.p-case-maltase-4",
          "question": "Enzymes speed up reactions by",
          "options": [
            {
              "text": "raising temperature",
              "feedback": "No."
            },
            {
              "text": "adding energy",
              "feedback": "No."
            },
            {
              "text": "lowering the activation energy",
              "correct": true,
              "feedback": "Alternative pathway."
            },
            {
              "text": "shifting equilibrium",
              "feedback": "No."
            }
          ]
        }
      ]
    },
    {
      "id": "enzymes.p-naming",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "An enzyme hydrolyses lactose. Suggest a name, and explain why it doesn't act on maltose.",
      "modelAnswer": "By the -ase convention it is called lactase.\nEnzymes are specific: lactose fits its active site, but maltose, with a different structure, does not."
    },
    {
      "id": "enzymes.p-case-lactose",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Some adults feel unwell after drinking milk because they make little lactase. Yoghurt, in which bacteria have broken down much of the lactose, causes fewer problems.",
      "parts": [
        {
          "kind": "mcq",
          "id": "enzymes.p-case-lactose-1",
          "question": "Lactase hydrolyses lactose into",
          "options": [
            {
              "text": "glucose and fructose",
              "feedback": "That's sucrose."
            },
            {
              "text": "two glucose",
              "feedback": "That's maltose."
            },
            {
              "text": "galactose and glucose",
              "correct": true,
              "feedback": "Its two units."
            },
            {
              "text": "amino acids",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "enzymes.p-case-lactose-2",
          "question": "Lactase is an example of enzyme",
          "options": [
            {
              "text": "hormone action",
              "feedback": "No."
            },
            {
              "text": "denaturation",
              "feedback": "No."
            },
            {
              "text": "specificity",
              "correct": true,
              "feedback": "Acts on lactose."
            },
            {
              "text": "vitamin action",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "enzymes.p-case-lactose-3",
          "question": "Lactase, like most enzymes, is a",
          "options": [
            {
              "text": "steroid",
              "feedback": "No."
            },
            {
              "text": "globular protein",
              "correct": true,
              "feedback": "Almost all enzymes are."
            },
            {
              "text": "carbohydrate",
              "feedback": "No."
            },
            {
              "text": "nucleic acid",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "enzymes.p-case-lactose-4",
          "question": "Enzymes catalyse reactions by",
          "options": [
            {
              "text": "changing ΔG",
              "feedback": "No."
            },
            {
              "text": "being consumed",
              "feedback": "Regenerated."
            },
            {
              "text": "lowering the activation energy",
              "correct": true,
              "feedback": "Alternative pathway."
            },
            {
              "text": "raising the temperature",
              "feedback": "No."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
