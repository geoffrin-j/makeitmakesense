import type { Topic } from "../../schema";
import { ar } from "../shared";

export const aminoAcids: Topic = {
  id: "amino-acids",
  title: "Amino acids",
  summary: "Twenty-odd amino acids are the building blocks of every protein. Each has an amino group and a carboxyl group, so in solution it carries both charges at once.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Glycine (H₂N–CH₂–COOH) has a small molar mass, yet it's a crystalline solid that melts (with decomposition) above 500 K, and dissolves in water but not in ether."],
      question: {
        kind: "mcq",
        id: "amino-acids.salt",
        question: "Why does it behave like a salt rather than a small organic molecule?",
        options: [
          {
            text: "It exists as a dipolar ion (zwitterion), ⁺H₃N–CH₂–COO⁻, held together by strong ionic attractions",
            correct: true,
            feedback: "Yes. The acidic –COOH gives its proton to the basic –NH₂.",
          },
          { text: "It contains a metal", feedback: "No metal: the charges are internal." },
          { text: "It's a polymer", feedback: "It's a single small molecule." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Amino acids contain an **amino group (–NH₂)** and a **carboxyl group (–COOH)**. Those in proteins are **α-amino acids**: both groups on the same (α) carbon: H₂N–CH(R)–COOH. R is the **side chain**, different for each amino acid.",
        "They're given trivial names and three-letter symbols: glycine (Gly, R = H), alanine (Ala, R = CH₃), and so on. Depending on the side chain, they are **neutral** (equal numbers of –NH₂ and –COOH), **acidic** (more –COOH) or **basic** (more –NH₂).",
      ],
    },
    {
      type: "name-it",
      term: "Essential and non-essential amino acids",
      statement:
        "Amino acids that the body can **synthesise** are **non-essential**. Those that **cannot** be made in the body and **must be obtained from the diet** are **essential amino acids**: for example valine, leucine, isoleucine, lysine, threonine, methionine, phenylalanine and tryptophan (also histidine and arginine for growing children). All naturally occurring α-amino acids except glycine are **optically active** (the α-carbon is chiral) and most have the **L-configuration**.",
    },
    {
      type: "predict",
      messages: ["In water, glycine exists mainly as ⁺H₃N–CH₂–COO⁻."],
      question: {
        kind: "mcq",
        id: "amino-acids.amphoteric",
        question: "How does this zwitterion react with both acids and bases?",
        options: [
          {
            text: "–COO⁻ accepts a proton from an acid; –NH₃⁺ gives a proton to a base: it is amphoteric",
            correct: true,
            feedback: "Yes. It acts as both a base and an acid.",
          },
          { text: "It only reacts with acids", feedback: "–NH₃⁺ can donate a proton to bases too." },
          { text: "It reacts with neither", feedback: "It reacts with both." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Zwitterion",
      statement:
        "In aqueous solution, the carboxyl group loses a proton and the amino group accepts one, giving a **dipolar ion** called a **zwitterion**: $\\ce{H2N-CHR-COOH <=> H3N+-CHR-COO-}$. It is neutral overall but carries both charges, so amino acids are **amphoteric**, behave like **salts** (high melting points, water-soluble, insoluble in non-polar solvents), and are colourless crystalline solids.",
    },
    {
      type: "trap",
      messages: ["A student says: \"All amino acids are optically active, because they all have an α-carbon.\""],
      question: {
        kind: "mcq",
        id: "amino-acids.glycine",
        question: "Which common amino acid is the exception?",
        options: [
          { text: "Glycine: its R group is H, so the α-carbon carries two H atoms", correct: true, feedback: "No chiral carbon." },
          { text: "Alanine", feedback: "R = CH₃: chiral." },
          { text: "Lysine", feedback: "Chiral." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Classify each as neutral, acidic or basic and say whether it is optically active: (a) glycine, H₂NCH₂COOH; (b) alanine, H₂NCH(CH₃)COOH; (c) aspartic acid, H₂NCH(CH₂COOH)COOH; (d) lysine, H₂NCH((CH₂)₄NH₂)COOH.",
      steps: [
        "(a) Glycine: one –NH₂, one –COOH: neutral; not optically active (two H on α-C).",
        "(b) Alanine: neutral; optically active.",
        "(c) Aspartic acid: two –COOH, one –NH₂: acidic; optically active.",
        "(d) Lysine: two –NH₂, one –COOH: basic; optically active.",
      ],
      answer: "Neutral (inactive); neutral; acidic; basic.",
    },
    {
      type: "explain-it",
      id: "amino-acids.explain",
      prompt: "What are α-amino acids? Distinguish essential from non-essential amino acids, and explain why amino acids have high melting points and are soluble in water.",
      modelAnswer:
        "α-Amino acids contain an amino group and a carboxyl group attached to the same (α) carbon, H₂N–CH(R)–COOH, where R is a side chain; they are the building blocks of proteins. Non-essential amino acids can be synthesised in the body, while essential amino acids, such as valine, leucine and lysine, cannot and must be obtained from food. In aqueous solution and in the solid, the carboxyl group donates a proton to the amino group, forming a zwitterion, ⁺H₃N–CH(R)–COO⁻. Because of these strong ionic (dipolar) attractions, amino acids behave like salts: they have high melting points and dissolve in water but not in non-polar solvents.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "amino-acids.exam-zwitter",
          question: "What is a zwitterion?",
          modelAnswer: "A dipolar ion carrying both a positive and a negative charge, e.g. ⁺H₃N–CH(R)–COO⁻.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "amino-acids.exam-ar",
          question:
            "**Assertion (A):** Amino acids are amphoteric.\n**Reason (R):** In the zwitterion, –NH₃⁺ can donate a proton and –COO⁻ can accept one.",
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
          id: "amino-acids.exam-essential",
          question: "What are essential amino acids? Name two.",
          modelAnswer: "Essential amino acids cannot be synthesised by the body and must be supplied in the diet.\nExamples include valine and lysine (also leucine, phenylalanine, tryptophan).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "amino-acids.exam-optical",
          question: "Which amino acid is optically inactive?",
          options: [
            { text: "Glycine", correct: true, feedback: "R = H: no chiral carbon." },
            { text: "Alanine", feedback: "Chiral." },
            { text: "Valine", feedback: "Chiral." },
            { text: "Serine", feedback: "Chiral." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "α-Amino acid", meaning: "H₂N–CH(R)–COOH: amino and carboxyl groups on the same carbon." },
        { term: "Essential amino acids", meaning: "Amino acids that the body can't make and must be supplied in food." },
        { term: "Zwitterion", meaning: "A dipolar ion, ⁺H₃N–CHR–COO⁻, formed by internal proton transfer." },
      ],
      points: [
        "Neutral (equal –NH₂ and –COOH), acidic (extra –COOH), basic (extra –NH₂).",
        "Essential: valine, leucine, isoleucine, lysine, threonine, methionine, phenylalanine, tryptophan (histidine, arginine for children).",
        "Zwitterion → salt-like: high m.p., water-soluble, insoluble in non-polar solvents; amphoteric.",
        "All except glycine are optically active; most are L.",
      ],
      mistakes: ["Glycine isn't chiral."],
      examTips: ["Draw the zwitterion when asked about melting point or amphoteric behaviour."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "amino-acids.p-ar-zwitter",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Amino acids have high melting points.\n**Reason (R):** Amino acids exist as zwitterions with strong ionic attractions.",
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
      "id": "amino-acids.p-essential",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are essential amino acids? Give two examples.",
      "modelAnswer": "Essential amino acids cannot be synthesised by the body and must be obtained from the diet.\nExamples are valine and lysine (also leucine, phenylalanine, tryptophan)."
    },
    {
      "id": "amino-acids.p-ar-glycine",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Glycine is optically active.\n**Reason (R):** Glycine is an α-amino acid.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: glycine has no chiral carbon."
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
          "feedback": "Correct. A is false (R = H), though R is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "amino-acids.p-amphoteric",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why are amino acids amphoteric?",
      "modelAnswer": "In solution they exist as zwitterions, ⁺H₃N–CHR–COO⁻.\nThe –NH₃⁺ group can donate a proton to a base and the –COO⁻ group can accept a proton from an acid."
    },
    {
      "id": "amino-acids.p-case-amino",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "An α-amino acid has the formula H₂N–CH(R)–COOH. In water it exists mainly as a dipolar ion.",
      "parts": [
        {
          "kind": "mcq",
          "id": "amino-acids.p-case-amino-1",
          "question": "The dipolar ion is called a",
          "options": [
            {
              "text": "carbocation",
              "feedback": "No."
            },
            {
              "text": "free radical",
              "feedback": "No."
            },
            {
              "text": "anion",
              "feedback": "Neutral overall."
            },
            {
              "text": "zwitterion",
              "correct": true,
              "feedback": "⁺H₃N–CHR–COO⁻."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amino-acids.p-case-amino-2",
          "question": "Amino acids are",
          "options": [
            {
              "text": "neutral and unreactive",
              "feedback": "No."
            },
            {
              "text": "only acidic",
              "feedback": "No."
            },
            {
              "text": "only basic",
              "feedback": "No."
            },
            {
              "text": "amphoteric",
              "correct": true,
              "feedback": "React with acids and bases."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amino-acids.p-case-amino-3",
          "question": "Amino acids with an extra –COOH in R are",
          "options": [
            {
              "text": "neutral",
              "feedback": "No."
            },
            {
              "text": "non-protein",
              "feedback": "No."
            },
            {
              "text": "acidic",
              "correct": true,
              "feedback": "e.g. aspartic acid."
            },
            {
              "text": "basic",
              "feedback": "That's extra –NH₂."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "amino-acids.p-case-amino-4",
          "question": "Essential amino acids are those which",
          "options": [
            {
              "text": "must be obtained from the diet",
              "correct": true,
              "feedback": "The body can't make them."
            },
            {
              "text": "contain sulphur",
              "feedback": "Not the definition."
            },
            {
              "text": "are optically inactive",
              "feedback": "No."
            },
            {
              "text": "the body makes in excess",
              "feedback": "No."
            }
          ]
        }
      ]
    },
    {
      "id": "amino-acids.p-amino-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain the structure and classification of amino acids, the zwitterion, essential amino acids and optical activity.",
      "modelAnswer": "α-Amino acids have an amino and a carboxyl group on the same carbon, H₂N–CH(R)–COOH.\nThey are neutral, acidic or basic according to the numbers of amino and carboxyl groups.\nIn water they exist as zwitterions, ⁺H₃N–CHR–COO⁻, so they are amphoteric, salt-like, high-melting and water-soluble.\nEssential amino acids cannot be made by the body and must be in the diet, e.g. valine and lysine.\nAll naturally occurring α-amino acids except glycine are optically active, and most have the L-configuration."
    },
    {
      "id": "amino-acids.p-chiral",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Why are all common α-amino acids except glycine optically active?",
      "modelAnswer": "In an α-amino acid H₂N–CH(R)–COOH, the α-carbon carries H, NH₂, COOH and R, four different groups, so it is chiral.\nIn glycine R is H, so the α-carbon has two H atoms and is not chiral."
    },
  ],
  // practice-bank:end
};
