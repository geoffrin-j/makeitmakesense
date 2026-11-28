import type { Topic } from "../../schema";
import { ar } from "../shared";

export const proteinDenaturation: Topic = {
  id: "protein-denaturation",
  title: "Denaturation of proteins",
  summary: "Boil an egg and the clear white turns opaque and solid for good. Heat or a change of pH unfolds the protein, wrecking its shape but leaving its chain of amino acids intact.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Raw egg white is a clear, runny liquid. Boil it and it becomes white and solid, and cooling doesn't turn it back."],
      question: {
        kind: "mcq",
        id: "protein-denaturation.egg",
        question: "What has happened to the egg-white protein (albumin)?",
        options: [
          {
            text: "Heat broke the hydrogen bonds holding its folded shape, so the chains unfolded and coagulated",
            correct: true,
            feedback: "Yes. This is denaturation.",
          },
          { text: "The peptide bonds were broken, splitting it into amino acids", feedback: "The amino acid sequence stays intact." },
          { text: "It reacted with water to form glucose", feedback: "Proteins don't give glucose." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Denaturation",
      statement:
        "A protein in its biological system, with its unique 3-D structure and biological activity, is a **native protein**. When it is subjected to a physical change such as a **change in temperature**, or a chemical change such as a **change in pH**, the **hydrogen bonds are disturbed**: globules unfold and helices uncoil, and the protein **loses its biological activity**. This is **denaturation**. The **secondary and tertiary structures are destroyed**, but the **primary structure remains intact**.",
    },
    {
      type: "chat",
      messages: [
        "Two everyday examples: **coagulation of egg white on boiling**, and **curdling of milk**, caused by lactic acid produced by bacteria in milk (a change in pH).",
        "Because the protein's function depends on its exact shape, a denatured enzyme can no longer catalyse its reaction, even though its amino acid sequence is unchanged.",
      ],
    },
    {
      type: "visual",
      visual: "protein-levels",
      caption: "Choose 'Denature'. The coils and folds are lost, but the sequence of beads (primary structure) is unchanged.",
    },
    {
      type: "predict",
      messages: ["Milk left in a warm room turns sour and forms curds."],
      question: {
        kind: "mcq",
        id: "protein-denaturation.curd",
        question: "What denatures the milk proteins here?",
        options: [
          { text: "Lactic acid made by bacteria lowers the pH", correct: true, feedback: "A change of pH denatures proteins." },
          { text: "Boiling", feedback: "No boiling needed: acid does it." },
          { text: "Light", feedback: "It's the pH change." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says: \"Denaturation breaks proteins down into amino acids.\""],
      question: {
        kind: "mcq",
        id: "protein-denaturation.primary",
        question: "What's the correct statement?",
        options: [
          {
            text: "Denaturation destroys secondary and tertiary structure; peptide bonds and the primary structure survive",
            correct: true,
            feedback: "Yes. Breaking peptide bonds is hydrolysis, a different process.",
          },
          { text: "Denaturation breaks all bonds", feedback: "Only the weaker shape-holding interactions break." },
          { text: "Denaturation increases biological activity", feedback: "It destroys it." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Decide whether each is denaturation, and which structural levels are affected: (a) boiling an egg; (b) digesting protein in the gut into amino acids; (c) curdling milk with lemon juice.",
      steps: [
        "(a) Denaturation by heat: secondary and tertiary (and quaternary) structure lost; primary kept.",
        "(b) Not denaturation: enzymes hydrolyse peptide bonds, destroying even the primary structure.",
        "(c) Denaturation by pH change (citric acid): secondary and tertiary structure lost; primary kept.",
      ],
      answer: "(a) and (c) are denaturation; (b) is hydrolysis.",
    },
    {
      type: "explain-it",
      id: "protein-denaturation.explain",
      prompt: "What is denaturation of a protein? Which structures are affected? Give two examples.",
      modelAnswer:
        "A native protein has a unique three-dimensional structure and biological activity. When it is subjected to a physical change, such as heating, or a chemical change, such as a change in pH, the hydrogen bonds that maintain its shape are disturbed, so the globules unfold and the helices uncoil, and the protein loses its biological activity; this is denaturation. During denaturation the secondary and tertiary structures are destroyed, but the primary structure, the sequence of amino acids joined by peptide bonds, remains intact. Examples are the coagulation of egg white on boiling and the curdling of milk caused by lactic acid formed by bacteria.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "protein-denaturation.exam-intact",
          question: "Which structure of a protein remains intact during denaturation?",
          modelAnswer: "The primary structure.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "protein-denaturation.exam-ar",
          question:
            "**Assertion (A):** A denatured enzyme loses its catalytic activity.\n**Reason (R):** Denaturation destroys the secondary and tertiary structure on which the enzyme's shape depends.",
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
          id: "protein-denaturation.exam-egg",
          question: "Where does the water present in the egg white go after boiling the egg?",
          modelAnswer: "On boiling, the albumin protein is denatured and coagulates into a solid mass.\nThe water becomes trapped within, or bound to, the coagulated protein network.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "protein-denaturation.exam-cause",
          question: "Which does NOT denature a protein?",
          options: [
            { text: "Storing it in a buffer at its normal pH and body temperature", correct: true, feedback: "Native conditions keep it folded." },
            { text: "Heating to 100 °C", feedback: "Heat denatures." },
            { text: "Adding strong acid", feedback: "pH change denatures." },
            { text: "Adding strong alkali", feedback: "pH change denatures." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Native protein", meaning: "A protein in its biological system, with its unique 3-D structure and biological activity." },
        { term: "Denaturation", meaning: "Loss of biological activity when heat or pH change disturbs hydrogen bonds, unfolding the protein." },
      ],
      points: [
        "Secondary and tertiary structures destroyed; primary structure intact.",
        "Examples: coagulation of egg white on boiling; curdling of milk (lactic acid from bacteria).",
        "Hydrolysis (breaking peptide bonds) is different from denaturation.",
      ],
      mistakes: ["Denaturation does not break peptide bonds."],
      examTips: ["Always say which levels are lost and which survives."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "protein-denaturation.p-ar-primary",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Boiling an egg denatures its protein.\n**Reason (R):** Denaturation destroys the primary structure of a protein.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false: the primary structure survives."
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
      "id": "protein-denaturation.p-case-milk",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Milk left out on a warm day turns sour and forms solid curds. Boiled egg white turns opaque and solid.",
      "parts": [
        {
          "kind": "mcq",
          "id": "protein-denaturation.p-case-milk-1",
          "question": "Both changes are examples of",
          "options": [
            {
              "text": "hydrolysis to amino acids",
              "feedback": "Peptide bonds survive."
            },
            {
              "text": "fermentation to ethanol",
              "feedback": "No."
            },
            {
              "text": "polymerisation",
              "feedback": "No."
            },
            {
              "text": "denaturation of proteins",
              "correct": true,
              "feedback": "Structure unfolds."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "protein-denaturation.p-case-milk-2",
          "question": "Milk curdles because",
          "options": [
            {
              "text": "it is boiled",
              "feedback": "No boiling."
            },
            {
              "text": "sugar crystallises",
              "feedback": "No."
            },
            {
              "text": "bacteria make lactic acid, changing the pH",
              "correct": true,
              "feedback": "pH change denatures."
            },
            {
              "text": "vitamins break down",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "protein-denaturation.p-case-milk-3",
          "question": "During denaturation, which structure remains intact?",
          "options": [
            {
              "text": "none",
              "feedback": "Primary survives."
            },
            {
              "text": "primary",
              "correct": true,
              "feedback": "The sequence."
            },
            {
              "text": "tertiary",
              "feedback": "Destroyed."
            },
            {
              "text": "secondary",
              "feedback": "Destroyed."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "protein-denaturation.p-case-milk-4",
          "question": "The bonds mainly disturbed are",
          "options": [
            {
              "text": "ionic bonds in salts",
              "feedback": "No."
            },
            {
              "text": "covalent C–C bonds",
              "feedback": "No."
            },
            {
              "text": "hydrogen bonds",
              "correct": true,
              "feedback": "They hold the folded shape."
            },
            {
              "text": "peptide bonds",
              "feedback": "Those survive."
            }
          ]
        }
      ]
    },
    {
      "id": "protein-denaturation.p-egg-water",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why does egg white become solid on boiling, and can it be reversed by cooling?",
      "modelAnswer": "Heat breaks the hydrogen bonds holding the albumin in its native shape, so the protein unfolds and coagulates (denaturation).\nThe original folding is not restored on cooling, so the change is irreversible."
    },
    {
      "id": "protein-denaturation.p-denature-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain native proteins and denaturation, which structures are affected, two examples, and why enzymes lose activity when denatured.",
      "modelAnswer": "A native protein is a protein in its biological system with its unique 3-D structure and biological activity.\nPhysical or chemical changes such as heat or a change in pH disturb its hydrogen bonds, so globules unfold and helices uncoil: this is denaturation.\nSecondary and tertiary structures are destroyed, but the primary structure remains intact.\nExamples are coagulation of egg white on boiling and curdling of milk by lactic acid.\nEnzymes are globular proteins whose activity depends on the exact shape of the active site, which is lost on denaturation."
    },
    {
      "id": "protein-denaturation.p-hydrolysis",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Distinguish between denaturation and hydrolysis of a protein.",
      "modelAnswer": "Denaturation disturbs hydrogen bonds, destroying secondary and tertiary structure but leaving the peptide bonds and primary structure intact.\nHydrolysis breaks the peptide bonds themselves, giving free amino acids."
    },
    {
      "id": "protein-denaturation.p-case-cooking",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "A cook boils eggs, makes paneer by adding lemon juice to hot milk, and notices that raw egg white is soluble while cooked egg white is not.",
      "parts": [
        {
          "kind": "mcq",
          "id": "protein-denaturation.p-case-cooking-1",
          "question": "Paneer forms because",
          "options": [
            {
              "text": "milk sugar crystallises",
              "feedback": "No."
            },
            {
              "text": "fat hydrolyses",
              "feedback": "No."
            },
            {
              "text": "lemon adds protein",
              "feedback": "No."
            },
            {
              "text": "acid (citric) changes the pH and denatures milk proteins",
              "correct": true,
              "feedback": "Plus heat."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "protein-denaturation.p-case-cooking-2",
          "question": "Cooked egg white is insoluble because",
          "options": [
            {
              "text": "it lost all its amino acids",
              "feedback": "Sequence intact."
            },
            {
              "text": "it evaporated",
              "feedback": "No."
            },
            {
              "text": "it became a carbohydrate",
              "feedback": "No."
            },
            {
              "text": "unfolded protein chains have coagulated",
              "correct": true,
              "feedback": "Denaturation."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "protein-denaturation.p-case-cooking-3",
          "question": "In denatured egg white, the peptide bonds are",
          "options": [
            {
              "text": "converted to ester bonds",
              "feedback": "No."
            },
            {
              "text": "all broken",
              "feedback": "That's hydrolysis."
            },
            {
              "text": "doubled",
              "feedback": "No."
            },
            {
              "text": "intact",
              "correct": true,
              "feedback": "Primary structure survives."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "protein-denaturation.p-case-cooking-4",
          "question": "Albumin in egg white is a",
          "options": [
            {
              "text": "fibrous protein",
              "feedback": "Keratin is fibrous."
            },
            {
              "text": "globular protein",
              "correct": true,
              "feedback": "Soluble, spherical."
            },
            {
              "text": "polysaccharide",
              "feedback": "No."
            },
            {
              "text": "vitamin",
              "feedback": "No."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
