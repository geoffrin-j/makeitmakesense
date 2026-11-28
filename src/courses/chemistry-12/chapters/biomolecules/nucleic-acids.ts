import type { Topic } from "../../schema";
import { ar } from "../shared";

export const nucleicAcids: Topic = {
  id: "nucleic-acids",
  title: "Nucleic acids",
  summary: "DNA carries the instructions for every protein in your body, written in four bases. Its two strands match base for base, which is how it copies itself.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["A forensic lab can link a single hair to one person among millions by reading its DNA."],
      question: {
        kind: "mcq",
        id: "nucleic-acids.fingerprint",
        question: "Why is DNA so useful for identifying people?",
        options: [
          {
            text: "The sequence of bases in DNA is unique to each person and the same in every cell",
            correct: true,
            feedback: "Yes. This is DNA fingerprinting, and it can't be altered by any known treatment.",
          },
          { text: "DNA is the same in everyone", feedback: "Its sequence differs between individuals." },
          { text: "DNA changes from cell to cell", feedback: "It's the same in every cell of a person." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Heredity is carried by **chromosomes** in the cell nucleus, made of proteins and **nucleic acids**: **DNA** (deoxyribonucleic acid) and **RNA** (ribonucleic acid). Nucleic acids are long chains of **nucleotides**, so they are also called **polynucleotides**.",
        "Complete hydrolysis gives three things: a **pentose sugar**, **phosphoric acid** and nitrogen-containing heterocyclic **bases**. In DNA the sugar is **β-D-2-deoxyribose**; in RNA it is **β-D-ribose**.",
      ],
    },
    {
      type: "name-it",
      term: "Bases, nucleosides and nucleotides",
      statement:
        "**DNA bases**: adenine (A), guanine (G), cytosine (C) and **thymine (T)**. **RNA bases**: A, G, C and **uracil (U)** in place of thymine. A **nucleoside** is a base attached to the **1′ position** of the sugar. A **nucleotide** is a nucleoside linked to **phosphoric acid at the 5′ position**. Nucleotides join through **phosphodiester linkages** between the **5′ and 3′ carbons** of the sugars.",
    },
    {
      type: "chat",
      messages: [
        "The sequence of nucleotides in a chain is the nucleic acid's **primary structure**.",
        "**James Watson and Francis Crick** proposed the **double helix** for DNA's secondary structure: two chains wound round each other, held by **hydrogen bonds between pairs of bases**. The strands are **complementary**: **adenine pairs with thymine**, and **cytosine pairs with guanine**.",
        "RNA has a **single-stranded** helix that sometimes folds back on itself. There are three kinds: **messenger RNA (m-RNA)**, **ribosomal RNA (r-RNA)** and **transfer RNA (t-RNA)**.",
      ],
    },
    {
      type: "visual",
      visual: "dna-pairing",
      caption: "Build a DNA strand and see its complementary strand. Count the A–T and G–C pairs, and switch to RNA to see uracil replace thymine.",
    },
    {
      type: "predict",
      messages: ["One DNA strand reads 5′–ATGCCA–3′."],
      question: {
        kind: "mcq",
        id: "nucleic-acids.complement",
        question: "The complementary strand (read in the same direction across) is",
        options: [
          { text: "TACGGT", correct: true, feedback: "A↔T, G↔C." },
          { text: "ATGCCA", feedback: "That's the same strand." },
          { text: "UACGGU", feedback: "DNA has T, not U." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Functions**: DNA is the chemical basis of **heredity**, the store of genetic information, and maintains the identity of species over millions of years. It can **replicate** itself during cell division, passing identical copies to daughter cells. Nucleic acids also direct **protein synthesis**: the proteins are made by RNA molecules, but the message comes from DNA.",
        "**DNA fingerprinting** is used in forensic labs to identify criminals, to settle paternity, to identify bodies after accidents by comparison with relatives, and to identify racial groups in studies of evolution.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"RNA contains thymine and deoxyribose, like DNA.\""],
      question: {
        kind: "mcq",
        id: "nucleic-acids.rna",
        question: "What does RNA actually contain?",
        options: [
          { text: "Uracil instead of thymine, and ribose instead of 2-deoxyribose", correct: true, feedback: "Two key differences." },
          { text: "Exactly the same as DNA", feedback: "The sugar and one base differ." },
          { text: "Thymine and ribose", feedback: "RNA has uracil." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A double-stranded DNA sample contains 20% adenine. Find the percentages of thymine, guanine and cytosine.",
      steps: [
        "A pairs with T, so T = A = 20%.",
        "A + T = 40%, so G + C = 60%.",
        "G pairs with C, so G = C = 30%.",
      ],
      answer: "T 20%, G 30%, C 30%.",
    },
    {
      type: "explain-it",
      id: "nucleic-acids.explain",
      prompt: "What are nucleosides and nucleotides? Describe the double helix structure of DNA and give two differences between DNA and RNA.",
      modelAnswer:
        "A nucleoside is formed when a nitrogenous base is attached to the 1′ position of a pentose sugar; a nucleotide is a nucleoside linked to phosphoric acid at the 5′ position of the sugar. Nucleotides are joined by phosphodiester links between the 5′ and 3′ carbons of the sugars to form nucleic acid chains. Watson and Crick proposed that DNA is a double helix: two polynucleotide chains are wound round each other and held together by hydrogen bonds between complementary base pairs, adenine with thymine and cytosine with guanine. DNA contains the sugar 2-deoxyribose, while RNA contains ribose; DNA contains thymine, while RNA contains uracil instead; and DNA is double-stranded, while RNA is single-stranded.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "nucleic-acids.exam-sugar",
          question: "Name the sugar present in DNA.",
          modelAnswer: "β-D-2-Deoxyribose.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "nucleic-acids.exam-ar",
          question:
            "**Assertion (A):** The two strands of DNA are complementary.\n**Reason (R):** Adenine always pairs with thymine, and cytosine with guanine, through hydrogen bonds.",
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
          id: "nucleic-acids.exam-rna-types",
          question: "Name the three types of RNA, and the bases present in RNA.",
          modelAnswer: "The three types are messenger RNA (m-RNA), ribosomal RNA (r-RNA) and transfer RNA (t-RNA).\nRNA contains the bases adenine, guanine, cytosine and uracil.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "nucleic-acids.exam-percent",
          question: "A DNA sample has 35% guanine. Its adenine content is",
          options: [
            { text: "15%", correct: true, feedback: "C = 35%, so A + T = 30%, A = 15%." },
            { text: "35%", feedback: "That's cytosine." },
            { text: "30%", feedback: "That's A + T together." },
            { text: "65%", feedback: "Too large." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Nucleoside", meaning: "A base attached to the 1′ position of a pentose sugar." },
        { term: "Nucleotide", meaning: "A nucleoside linked to phosphoric acid at the 5′ position of the sugar." },
        { term: "Phosphodiester linkage", meaning: "The link joining nucleotides between the 5′ and 3′ carbons of their sugars." },
      ],
      points: [
        "Hydrolysis gives pentose sugar + phosphoric acid + bases. DNA: 2-deoxyribose, A G C T. RNA: ribose, A G C U.",
        "DNA: double helix (Watson and Crick); A–T and C–G pairs by hydrogen bonds; complementary strands.",
        "RNA: single strand; m-RNA, r-RNA, t-RNA.",
        "Functions: heredity, replication, protein synthesis; DNA fingerprinting (forensics, paternity, identifying bodies, evolution).",
      ],
      mistakes: ["Uracil only in RNA; thymine only in DNA."],
      examTips: ["Base-pair percentages: A = T and G = C."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "nucleic-acids.p-uracil",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which base is found in RNA but not in DNA?",
      "options": [
        {
          "text": "Guanine",
          "feedback": "In both."
        },
        {
          "text": "Adenine",
          "feedback": "In both."
        },
        {
          "text": "Uracil",
          "correct": true,
          "feedback": "Replaces thymine."
        },
        {
          "text": "Thymine",
          "feedback": "DNA only."
        }
      ]
    },
    {
      "id": "nucleic-acids.p-nucleotide",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Distinguish between a nucleoside and a nucleotide.",
      "modelAnswer": "A nucleoside is a base attached to the 1′ position of a pentose sugar.\nA nucleotide is a nucleoside linked to phosphoric acid at the 5′ position of the sugar."
    },
    {
      "id": "nucleic-acids.p-case-dna",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Watson and Crick proposed that DNA is a double helix of two complementary strands held together by hydrogen bonds between bases.",
      "parts": [
        {
          "kind": "mcq",
          "id": "nucleic-acids.p-case-dna-1",
          "question": "Adenine pairs with",
          "options": [
            {
              "text": "uracil",
              "feedback": "That's in RNA."
            },
            {
              "text": "thymine",
              "correct": true,
              "feedback": "A–T."
            },
            {
              "text": "guanine",
              "feedback": "G pairs with C."
            },
            {
              "text": "cytosine",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nucleic-acids.p-case-dna-2",
          "question": "The sugar in DNA is",
          "options": [
            {
              "text": "2-deoxyribose",
              "correct": true,
              "feedback": "β-D-2-deoxyribose."
            },
            {
              "text": "fructose",
              "feedback": "No."
            },
            {
              "text": "ribose",
              "feedback": "RNA."
            },
            {
              "text": "glucose",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nucleic-acids.p-case-dna-3",
          "question": "Nucleotides are linked by",
          "options": [
            {
              "text": "disulphide bonds",
              "feedback": "No."
            },
            {
              "text": "glycosidic bonds only",
              "feedback": "No."
            },
            {
              "text": "peptide bonds",
              "feedback": "Proteins."
            },
            {
              "text": "phosphodiester bonds",
              "correct": true,
              "feedback": "Between 5′ and 3′ carbons."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nucleic-acids.p-case-dna-4",
          "question": "If one strand is ATGC, the other is",
          "options": [
            {
              "text": "ATGC",
              "feedback": "Same strand."
            },
            {
              "text": "TACG",
              "correct": true,
              "feedback": "Complementary."
            },
            {
              "text": "UACG",
              "feedback": "DNA has T."
            },
            {
              "text": "GCAT",
              "feedback": "Pair each base."
            }
          ]
        }
      ]
    },
    {
      "id": "nucleic-acids.p-dna-rna-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe the composition and structure of DNA, and give three differences between DNA and RNA.",
      "modelAnswer": "Nucleic acids hydrolyse to a pentose sugar, phosphoric acid and nitrogenous bases; nucleotides are joined by phosphodiester links between 5′ and 3′ carbons.\nDNA is a double helix: two strands held by hydrogen bonds between complementary bases, A with T and C with G.\nDNA contains 2-deoxyribose, while RNA contains ribose.\nDNA contains thymine, while RNA contains uracil instead.\nDNA is double-stranded and controls heredity, while RNA is single-stranded and is involved in protein synthesis (m-RNA, r-RNA, t-RNA)."
    },
    {
      "id": "nucleic-acids.p-percent",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A DNA sample has 20% adenine. Its guanine content is",
      "options": [
        {
          "text": "40%",
          "feedback": "That's A + T."
        },
        {
          "text": "20%",
          "feedback": "That's thymine."
        },
        {
          "text": "30%",
          "correct": true,
          "feedback": "A = T = 20%; G = C = 30%."
        },
        {
          "text": "60%",
          "feedback": "That's G + C."
        }
      ]
    },
    {
      "id": "nucleic-acids.p-ar-rna",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** RNA contains uracil in place of thymine.\n**Reason (R):** RNA is double-stranded like DNA.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: RNA is single-stranded."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true; R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "nucleic-acids.p-functions",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "State three functions of nucleic acids and three uses of DNA fingerprinting.",
      "modelAnswer": "DNA is the chemical basis of heredity and stores genetic information.\nDNA replicates itself during cell division, and nucleic acids direct protein synthesis (made by RNA using DNA's message).\nDNA fingerprinting is used to identify criminals, to settle paternity, and to identify bodies after accidents."
    },
    {
      "id": "nucleic-acids.p-thymine",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A DNA sample has 28% thymine. Its guanine content is",
      "options": [
        {
          "text": "44%",
          "feedback": "That's G + C."
        },
        {
          "text": "72%",
          "feedback": "Too large."
        },
        {
          "text": "22%",
          "correct": true,
          "feedback": "A = T = 28%; G = C = (100 − 56)/2."
        },
        {
          "text": "28%",
          "feedback": "That's adenine."
        }
      ]
    },
    {
      "id": "nucleic-acids.p-ar-replication",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** DNA can replicate itself during cell division.\n**Reason (R):** DNA contains the sugar 2-deoxyribose.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R doesn't explain A: replication depends on complementary base pairing."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both true; R isn't the reason."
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
      "id": "nucleic-acids.p-base-percent",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "A double-stranded DNA contains 35% guanine. Calculate the percentage of each other base.",
      "modelAnswer": "Since G pairs with C, cytosine is also 35%, so G + C = 70%.\nA + T = 30%, and since A pairs with T, adenine and thymine are 15% each."
    },
    {
      "id": "nucleic-acids.p-dinucleotide",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how nucleotides are joined to form a nucleic acid chain, and what the primary and secondary structures of DNA are.",
      "modelAnswer": "A nucleotide is a base attached at the 1′ carbon of a pentose with phosphate at the 5′ carbon.\nNucleotides are joined by phosphodiester links between the 5′ carbon of one sugar and the 3′ carbon of the next, giving a sugar–phosphate backbone.\nThe sequence of nucleotides is the primary structure; the double helix of two complementary strands held by base-pair hydrogen bonds is the secondary structure."
    },
    {
      "id": "nucleic-acids.p-case-forensic",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A crime-scene hair is analysed. Its DNA is found to have 22% cytosine. Its base sequence is compared with suspects' DNA.",
      "parts": [
        {
          "kind": "mcq",
          "id": "nucleic-acids.p-case-forensic-1",
          "question": "The guanine content is",
          "options": [
            {
              "text": "56%",
              "feedback": "A + T."
            },
            {
              "text": "44%",
              "feedback": "G + C."
            },
            {
              "text": "22%",
              "correct": true,
              "feedback": "G = C."
            },
            {
              "text": "28%",
              "feedback": "That's adenine."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nucleic-acids.p-case-forensic-2",
          "question": "The adenine content is",
          "options": [
            {
              "text": "44%",
              "feedback": "No."
            },
            {
              "text": "22%",
              "feedback": "That's C."
            },
            {
              "text": "28%",
              "correct": true,
              "feedback": "(100 − 44)/2."
            },
            {
              "text": "56%",
              "feedback": "A + T."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nucleic-acids.p-case-forensic-3",
          "question": "DNA identifies a person because",
          "options": [
            {
              "text": "hair has no DNA",
              "feedback": "Hair roots have DNA."
            },
            {
              "text": "DNA changes with age",
              "feedback": "No."
            },
            {
              "text": "everyone has the same DNA",
              "feedback": "No."
            },
            {
              "text": "the base sequence is unique to each person and the same in all cells",
              "correct": true,
              "feedback": "DNA fingerprinting."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "nucleic-acids.p-case-forensic-4",
          "question": "DNA fingerprinting can also be used to",
          "options": [
            {
              "text": "cure scurvy",
              "feedback": "No."
            },
            {
              "text": "make insulin",
              "feedback": "No."
            },
            {
              "text": "measure blood sugar",
              "feedback": "No."
            },
            {
              "text": "determine paternity",
              "correct": true,
              "feedback": "Comparing parent and child."
            }
          ]
        }
      ]
    },
    {
      "id": "nucleic-acids.p-full-compare",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Compare DNA and RNA under sugar, bases, strands, types and functions, and explain why DNA's strands are complementary.",
      "modelAnswer": "DNA contains β-D-2-deoxyribose, while RNA contains β-D-ribose.\nDNA has the bases A, G, C and T; RNA has A, G, C and U.\nDNA is a double helix, while RNA is single-stranded and occurs as m-RNA, r-RNA and t-RNA.\nDNA stores genetic information and replicates; RNA carries out protein synthesis using DNA's message.\nDNA's strands are complementary because hydrogen bonds form only between specific pairs, A with T and C with G."
    },
  ],
  // practice-bank:end
};
