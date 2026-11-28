import type { Topic } from "../../schema";
import { ar } from "../shared";

export const proteinStructure: Topic = {
  id: "protein-structure",
  title: "Structure of proteins",
  summary: "Amino acids link through peptide bonds into chains, the chains coil and fold, and folded chains pack together. Four levels of structure turn a sequence into a working protein.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["In sickle-cell anaemia, just one amino acid out of 146 in a haemoglobin chain is different. The red blood cells become sickle-shaped and block blood vessels."],
      question: {
        kind: "mcq",
        id: "protein-structure.one",
        question: "What does this show about proteins?",
        options: [
          {
            text: "The exact sequence of amino acids (primary structure) decides the protein's shape and function",
            correct: true,
            feedback: "Yes. Change the sequence and the folding, and hence the function, can change.",
          },
          { text: "Proteins have no fixed structure", feedback: "They have very precise structures." },
          { text: "Only the number of amino acids matters", feedback: "The order matters." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Peptide bond",
      statement:
        "Proteins are polymers of α-amino acids joined by **peptide bonds**: an **amide link, –CO–NH–**, formed between the –COOH of one amino acid and the –NH₂ of another with **loss of water**. Glycine + alanine gives the **dipeptide** glycylalanine. Two, three, … amino acids give di-, tri-, … peptides; more than ten give a **polypeptide**. A polypeptide with more than about **100** amino acids (molar mass above about 10 000 u) is called a **protein**, though the line isn't sharp: **insulin** (51 amino acids) is counted as a protein.",
    },
    {
      type: "chat",
      messages: [
        "By molecular shape, proteins are **fibrous** or **globular**. **Fibrous**: polypeptide chains run **parallel**, held together by hydrogen and disulphide bonds, forming fibres; generally **insoluble in water**: **keratin** (hair, wool, silk) and **myosin** (muscle).",
        "**Globular**: chains coil into a **spherical** shape; usually **water-soluble**: **insulin** and **albumins**.",
      ],
    },
    {
      type: "name-it",
      term: "Four levels of protein structure",
      statement:
        "**Primary**: the **sequence** of amino acids in each polypeptide chain. **Secondary**: the shape of the chain backbone: the **α-helix** (a right-handed coil held by hydrogen bonds between the –NH of each amino acid and the C=O of the next turn) or the **β-pleated sheet** (chains stretched side by side, held by intermolecular hydrogen bonds, like the folds of a curtain). **Tertiary**: further folding of the chain into the overall 3-D shape, held by **hydrogen bonds, disulphide links, van der Waals and electrostatic forces**. **Quaternary**: the arrangement of **two or more polypeptide chains (subunits)** in a protein.",
    },
    {
      type: "visual",
      visual: "protein-levels",
      caption: "Step through the four levels of structure, then denature the protein and see which level survives.",
    },
    {
      type: "predict",
      messages: ["Haemoglobin is made of four polypeptide chains packed together."],
      question: {
        kind: "mcq",
        id: "protein-structure.quaternary",
        question: "The arrangement of these four chains is its",
        options: [
          { text: "quaternary structure", correct: true, feedback: "Subunits packed together." },
          { text: "primary structure", feedback: "That's the amino acid sequence." },
          { text: "secondary structure", feedback: "That's helix or sheet within one chain." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says: \"The α-helix is held together by peptide bonds between turns.\""],
      question: {
        kind: "mcq",
        id: "protein-structure.helix",
        question: "What really holds the helix?",
        options: [
          {
            text: "Hydrogen bonds between –NH and C=O groups on neighbouring turns",
            correct: true,
            feedback: "Yes. Peptide bonds make the chain itself; hydrogen bonds hold its shape.",
          },
          { text: "Peptide bonds", feedback: "Those form the backbone, not the coil." },
          { text: "Ionic bonds only", feedback: "Hydrogen bonds stabilise the helix." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Glycine (H₂NCH₂COOH) and alanine (H₂NCH(CH₃)COOH) combine. (a) How many different dipeptides can form? (b) Write the peptide bond. (c) What is lost?",
      steps: [
        "(a) Either amino acid can provide the –COOH: Gly–Ala and Ala–Gly: two different dipeptides (plus Gly–Gly and Ala–Ala if like units join).",
        "(b) The peptide bond is the amide link –CO–NH– between them.",
        "(c) One molecule of water is lost for each peptide bond.",
      ],
      answer: "Gly–Ala and Ala–Gly (different compounds); –CO–NH–; H₂O.",
    },
    {
      type: "explain-it",
      id: "protein-structure.explain",
      prompt: "Explain the primary, secondary, tertiary and quaternary structures of proteins.",
      modelAnswer:
        "The primary structure of a protein is the specific sequence in which amino acids are linked by peptide bonds in each polypeptide chain; any change in this sequence makes a different protein. The secondary structure is the shape of the polypeptide backbone: either an α-helix, a right-handed coil stabilised by hydrogen bonds between the –NH of one amino acid and the C=O of a nearby turn, or a β-pleated sheet, in which stretched chains lie side by side held by intermolecular hydrogen bonds. The tertiary structure is the further folding of the chain into an overall three-dimensional shape, fibrous or globular, held by hydrogen bonds, disulphide links, van der Waals forces and electrostatic attractions. The quaternary structure is the spatial arrangement of two or more polypeptide chains (subunits) in proteins that have more than one chain, such as haemoglobin.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "protein-structure.exam-peptide",
          question: "What is a peptide bond?",
          modelAnswer: "An amide linkage, –CO–NH–, formed between the –COOH of one amino acid and the –NH₂ of another with loss of water.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "protein-structure.exam-ar",
          question:
            "**Assertion (A):** Keratin is insoluble in water.\n**Reason (R):** Keratin is a fibrous protein whose parallel chains are held together by hydrogen and disulphide bonds.",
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
          id: "protein-structure.exam-fib-glob",
          question: "Distinguish between fibrous and globular proteins with one example of each.",
          modelAnswer: "In fibrous proteins the polypeptide chains run parallel and are held by hydrogen and disulphide bonds, forming insoluble fibres, e.g. keratin.\nIn globular proteins the chains coil into a spherical shape and are usually water-soluble, e.g. insulin or albumin.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "protein-structure.exam-forces",
          question: "Which is NOT one of the main forces stabilising tertiary structure?",
          options: [
            { text: "Peptide bonds between distant amino acids", correct: true, feedback: "Peptide bonds are only in the backbone (primary)." },
            { text: "Hydrogen bonds", feedback: "These do stabilise it." },
            { text: "Disulphide links", feedback: "These do." },
            { text: "Electrostatic attractions", feedback: "These do." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Peptide bond", meaning: "The amide link –CO–NH– between two amino acids, formed with loss of water." },
        { term: "Polypeptide / protein", meaning: "More than ten amino acids: polypeptide; more than about 100 (M > ~10 000 u): protein (insulin, 51, also counted)." },
      ],
      points: [
        "Fibrous (parallel chains, H and S–S bonds, insoluble): keratin, myosin. Globular (spherical, soluble): insulin, albumins.",
        "Primary: sequence. Secondary: α-helix (right-handed, H-bonds between turns) or β-pleated sheet (side-by-side chains).",
        "Tertiary: overall folding (H-bonds, S–S, van der Waals, electrostatic). Quaternary: arrangement of subunits.",
      ],
      mistakes: ["Secondary structure is held by hydrogen bonds, not peptide bonds."],
      examTips: ["Name the bonds holding each level."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "protein-structure.p-peptide",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A peptide bond is",
      "options": [
        {
          "text": "–O–",
          "feedback": "That's a glycosidic (or ether) link."
        },
        {
          "text": "–S–S–",
          "feedback": "That's a disulphide link."
        },
        {
          "text": "–CO–NH–",
          "correct": true,
          "feedback": "An amide link."
        },
        {
          "text": "–COO–",
          "feedback": "That's an ester link."
        }
      ]
    },
    {
      "id": "protein-structure.p-fib-glob",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Distinguish between fibrous and globular proteins, with an example of each.",
      "modelAnswer": "In fibrous proteins the polypeptide chains run parallel, held by hydrogen and disulphide bonds, forming fibres.\nFibrous proteins are generally insoluble in water, e.g. keratin in hair and wool.\nIn globular proteins the chains coil into a spherical shape and are usually water-soluble, e.g. insulin or albumin."
    },
    {
      "id": "protein-structure.p-levels-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe the primary, secondary, tertiary and quaternary structures of proteins, naming the bonds or forces involved.",
      "modelAnswer": "Primary structure is the sequence of amino acids, joined by peptide bonds, in each polypeptide chain.\nSecondary structure is the shape of the backbone: the α-helix or β-pleated sheet, held by hydrogen bonds between C=O and N–H groups.\nTertiary structure is the overall folding of the chain into a fibrous or globular shape.\nIt is held by hydrogen bonds, disulphide links, van der Waals forces and electrostatic attractions.\nQuaternary structure is the arrangement of two or more polypeptide chains (subunits), as in haemoglobin."
    },
    {
      "id": "protein-structure.p-helix-sheet",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Describe the α-helix and β-pleated sheet structures.",
      "modelAnswer": "Both are secondary structures arising from regular folding of the polypeptide backbone.\nIn the α-helix, the chain twists into a right-handed coil held by hydrogen bonds between the –NH of one amino acid and the C=O of a nearby turn.\nIn the β-pleated sheet, chains are stretched out side by side and held by intermolecular hydrogen bonds, like the pleats of a curtain."
    },
    {
      "id": "protein-structure.p-case-peptide",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Glycine (Gly) and alanine (Ala) react to form dipeptides. Insulin is a protein of 51 amino acids with two polypeptide chains.",
      "parts": [
        {
          "kind": "mcq",
          "id": "protein-structure.p-case-peptide-1",
          "question": "The link formed between two amino acids is",
          "options": [
            {
              "text": "an ester bond",
              "feedback": "No."
            },
            {
              "text": "a hydrogen bond",
              "feedback": "That's weaker."
            },
            {
              "text": "a peptide (amide) bond",
              "correct": true,
              "feedback": "–CO–NH–."
            },
            {
              "text": "a glycosidic bond",
              "feedback": "Sugars."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "protein-structure.p-case-peptide-2",
          "question": "The by-product of forming a peptide bond is",
          "options": [
            {
              "text": "CO₂",
              "feedback": "No."
            },
            {
              "text": "water",
              "correct": true,
              "feedback": "Condensation."
            },
            {
              "text": "HCl",
              "feedback": "No."
            },
            {
              "text": "ammonia",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "protein-structure.p-case-peptide-3",
          "question": "How many different dipeptides can be made using one Gly and one Ala?",
          "options": [
            {
              "text": "4",
              "feedback": "That includes Gly–Gly and Ala–Ala."
            },
            {
              "text": "1",
              "feedback": "Order matters."
            },
            {
              "text": "2",
              "correct": true,
              "feedback": "Gly–Ala and Ala–Gly."
            },
            {
              "text": "3",
              "feedback": "Two."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "protein-structure.p-case-peptide-4",
          "question": "Insulin's two chains together form its",
          "options": [
            {
              "text": "quaternary structure",
              "correct": true,
              "feedback": "Arrangement of subunits."
            },
            {
              "text": "secondary structure",
              "feedback": "That's helix/sheet."
            },
            {
              "text": "denatured form",
              "feedback": "No."
            },
            {
              "text": "primary structure",
              "feedback": "That's sequence."
            }
          ]
        }
      ]
    },
    {
      "id": "protein-structure.p-tripeptides",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How many tripeptides (sequences) can be made from glycine, alanine and valine, each used exactly once?",
      "options": [
        {
          "text": "3",
          "feedback": "Order matters."
        },
        {
          "text": "6",
          "correct": true,
          "feedback": "3! orderings."
        },
        {
          "text": "9",
          "feedback": "No."
        },
        {
          "text": "27",
          "feedback": "That allows repeats."
        }
      ]
    },
    {
      "id": "protein-structure.p-ar-helix",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The α-helix is stabilised by hydrogen bonds.\n**Reason (R):** Peptide bonds hold successive turns of the α-helix together.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: hydrogen bonds hold the turns."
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
      "id": "protein-structure.p-sickle",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why can a change in just one amino acid change a protein's function, as in sickle-cell anaemia?",
      "modelAnswer": "The primary structure, the amino acid sequence, decides how the chain coils and folds.\nA different side chain changes the hydrogen bonds, ionic attractions and other interactions that create the secondary and tertiary structure.\nSo the protein's shape, and hence its function, can change, as when abnormal haemoglobin distorts red blood cells."
    },
    {
      "id": "protein-structure.p-protein-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain how amino acids form proteins and how a protein's shape is built up and held, and what happens to it on denaturation.",
      "modelAnswer": "Amino acids join by peptide bonds (–CO–NH–), formed with loss of water, into polypeptide chains; the sequence is the primary structure.\nThe backbone coils into an α-helix or forms a β-pleated sheet, held by hydrogen bonds (secondary structure).\nThe chain folds further into a 3-D shape held by hydrogen bonds, disulphide links, van der Waals and electrostatic forces (tertiary structure).\nSeveral chains may pack together as subunits (quaternary structure).\nOn denaturation by heat or pH change, hydrogen bonds break, secondary and tertiary structures are lost and activity disappears, but the primary structure remains."
    },
  ],
  // practice-bank:end
};
