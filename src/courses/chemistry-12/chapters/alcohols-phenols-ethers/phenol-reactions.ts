import type { Topic } from "../../schema";
import { ar } from "../shared";

export const phenolReactions: Topic = {
  id: "phenol-reactions",
  title: "Reactions of phenols",
  summary: "The –OH group floods the ring with electrons, so phenol reacts with bromine water in seconds. Kolbe and Reimer–Tiemann add –COOH and –CHO next to it.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["Benzene needs liquid bromine and an FeBr₃ catalyst to react. Add bromine water to phenol and a white precipitate appears instantly."],
      question: {
        kind: "mcq",
        id: "phenol-reactions.br2",
        question: "Why is phenol so much more reactive?",
        options: [
          {
            text: "The –OH group donates electrons into the ring by resonance, strongly activating it at ortho and para",
            correct: true,
            feedback: "Yes. The ring is so electron-rich that even water-diluted bromine reacts at all three o/p positions.",
          },
          { text: "Phenol is an acid", feedback: "Its acidity isn't the reason for fast electrophilic substitution." },
          { text: "Bromine water is stronger than liquid bromine", feedback: "It's weaker; the ring is what's more reactive." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "The –OH group is **activating** and **ortho, para-directing**: its lone pair increases electron density at the o and p positions.",
        "**Nitration.** With **dilute HNO₃ at 298 K**, phenol gives a mixture of **o- and p-nitrophenol**. They're separated by **steam distillation**: o-nitrophenol is **steam volatile** because of **intramolecular** hydrogen bonding, while p-nitrophenol is less volatile because of **intermolecular** hydrogen bonding, which associates its molecules.",
        "With **concentrated HNO₃**, phenol gives **2,4,6-trinitrophenol (picric acid)**, but the yield is poor. Nowadays phenol is first sulphonated with conc. H₂SO₄ and then nitrated.",
      ],
    },
    {
      type: "name-it",
      term: "Bromination of phenol",
      statement:
        "The product depends on the conditions. In a solvent of low polarity (CHCl₃ or CS₂) at low temperature, **monobromophenols** (mainly para) form. With **bromine water**, **2,4,6-tribromophenol** forms at once as a **white precipitate**. The –OH group activates the ring so strongly that the Br₂ molecule is polarised even without a Lewis acid.",
    },
    {
      type: "predict",
      messages: ["o-Nitrophenol and p-nitrophenol are steam distilled."],
      question: {
        kind: "mcq",
        id: "phenol-reactions.steam",
        question: "Which distils over with the steam?",
        options: [
          { text: "o-Nitrophenol (intramolecular H-bond, so less association)", correct: true, feedback: "Yes. Its –OH bonds to its own –NO₂, so molecules don't stick together." },
          { text: "p-Nitrophenol", feedback: "Intermolecular H-bonds hold p-nitrophenol molecules together, so it's less volatile." },
          { text: "Both equally", feedback: "That's why steam distillation separates them." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Kolbe's reaction.** The phenoxide ion (from phenol + NaOH) is even more reactive than phenol. It reacts with **CO₂**, a weak electrophile, to give **ortho-hydroxybenzoic acid (salicylic acid)** as the main product, after acidification.",
        "**Reimer–Tiemann reaction.** Phenol with **chloroform and aqueous NaOH**: a –CHO group is introduced at the **ortho** position. Hydrolysis of the intermediate (substituted benzal chloride) gives **salicylaldehyde** (2-hydroxybenzaldehyde).",
        "**With zinc dust**, phenol is reduced to **benzene**. **Oxidation** with chromic acid gives a conjugated diketone, **benzoquinone**; in air, phenols slowly turn into dark coloured mixtures containing quinones.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"Kolbe's reaction uses CO₂ with phenol itself.\""],
      question: {
        kind: "mcq",
        id: "phenol-reactions.kolbe",
        question: "What's the correct version?",
        options: [
          {
            text: "Phenol is first converted to sodium phenoxide; the more reactive phenoxide ion reacts with CO₂",
            correct: true,
            feedback: "Yes. CO₂ is a weak electrophile and needs the very electron-rich phenoxide.",
          },
          { text: "It uses CO, not CO₂", feedback: "It's carbon dioxide." },
          { text: "It gives benzoic acid", feedback: "It gives salicylic acid (o-hydroxybenzoic acid)." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Give the product: (a) phenol + Br₂ in CS₂ at 273 K; (b) phenol + bromine water; (c) phenol + CHCl₃ + aqueous NaOH, then H⁺; (d) phenol + Zn dust, heat.",
      steps: [
        "(a) Low polarity solvent, low temperature: mainly 4-bromophenol (some 2-bromophenol).",
        "(b) Bromine water: 2,4,6-tribromophenol, a white precipitate.",
        "(c) Reimer–Tiemann: salicylaldehyde (2-hydroxybenzaldehyde).",
        "(d) Reduction: benzene.",
      ],
      answer: "p-Bromophenol; 2,4,6-tribromophenol; salicylaldehyde; benzene.",
    },
    {
      type: "explain-it",
      id: "phenol-reactions.explain",
      prompt: "Explain why phenol undergoes electrophilic substitution more readily than benzene. Describe the nitration of phenol and how the products are separated.",
      modelAnswer:
        "The –OH group of phenol donates a lone pair of electrons into the benzene ring by resonance, increasing the electron density of the ring, especially at the ortho and para positions. This activates the ring, so phenol reacts with electrophiles much more readily than benzene and gives ortho and para products. With dilute nitric acid at 298 K, phenol gives a mixture of o-nitrophenol and p-nitrophenol. These are separated by steam distillation: o-nitrophenol has intramolecular hydrogen bonding, so it is steam volatile and distils over, while p-nitrophenol has intermolecular hydrogen bonding, which associates its molecules and makes it less volatile.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "phenol-reactions.exam-picric",
          question: "What is picric acid?",
          modelAnswer: "2,4,6-Trinitrophenol.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "phenol-reactions.exam-ar",
          question:
            "**Assertion (A):** o-Nitrophenol is steam volatile, but p-nitrophenol is not.\n**Reason (R):** o-Nitrophenol has intramolecular hydrogen bonding, while p-nitrophenol has intermolecular hydrogen bonding.",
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
          id: "phenol-reactions.exam-reimer",
          question: "Write the Reimer–Tiemann reaction and name the product.",
          modelAnswer: "Phenol is treated with chloroform in aqueous sodium hydroxide, which introduces a –CHO group at the ortho position (via a substituted benzal chloride intermediate).\nAfter acidification the product is salicylaldehyde (2-hydroxybenzaldehyde).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "phenol-reactions.exam-kolbe",
          question: "The product of Kolbe's reaction is used to make",
          options: [
            { text: "aspirin", correct: true, feedback: "Salicylic acid is acetylated to aspirin." },
            { text: "Bakelite", feedback: "That uses phenol and methanal." },
            { text: "TNT", feedback: "That's from toluene." },
            { text: "nylon", feedback: "Not from salicylic acid." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Kolbe's reaction", meaning: "Sodium phenoxide + CO₂ (then H⁺) → salicylic acid (o-hydroxybenzoic acid)." },
        { term: "Reimer–Tiemann reaction", meaning: "Phenol + CHCl₃ + aq. NaOH (then H⁺) → salicylaldehyde." },
      ],
      points: [
        "–OH is activating and o,p-directing.",
        "Dilute HNO₃, 298 K → o- and p-nitrophenol; separated by steam distillation (o is steam volatile: intramolecular H-bond).",
        "Conc. HNO₃ → picric acid (2,4,6-trinitrophenol), better via sulphonation first.",
        "Br₂ in CS₂/CHCl₃, low T → monobromophenols; bromine water → 2,4,6-tribromophenol (white ppt).",
        "Zn dust → benzene; chromic acid → benzoquinone.",
      ],
      mistakes: ["Bromination of phenol needs no Lewis acid.", "Reimer–Tiemann adds –CHO at ortho."],
      examTips: ["Give conditions: dilute vs concentrated HNO₃; CS₂ vs bromine water."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "phenol-reactions.p-tribromo",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Phenol with bromine water gives",
      "options": [
        {
          "text": "no reaction",
          "feedback": "It reacts immediately."
        },
        {
          "text": "bromobenzene",
          "feedback": "The –OH stays."
        },
        {
          "text": "2,4,6-tribromophenol",
          "correct": true,
          "feedback": "A white precipitate at once."
        },
        {
          "text": "p-bromophenol only",
          "feedback": "That's with Br₂ in CS₂ at low temperature."
        }
      ]
    },
    {
      "id": "phenol-reactions.p-kolbe",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Write Kolbe's reaction and name its product.",
      "modelAnswer": "Phenol is converted to sodium phenoxide with NaOH, and the phenoxide reacts with carbon dioxide under pressure.\nOn acidification, ortho-hydroxybenzoic acid (salicylic acid) is the main product."
    },
    {
      "id": "phenol-reactions.p-case-nitration",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Phenol is treated with dilute nitric acid at 298 K. Two isomers form and are separated by steam distillation: one distils over with the steam, the other remains behind.",
      "parts": [
        {
          "kind": "mcq",
          "id": "phenol-reactions.p-case-nitration-1",
          "question": "The two isomers are",
          "options": [
            {
              "text": "picric acid and phenol",
              "feedback": "Picric acid needs conc. HNO₃."
            },
            {
              "text": "o- and p-nitrophenol",
              "correct": true,
              "feedback": "–OH is o,p-directing."
            },
            {
              "text": "m- and p-nitrophenol",
              "feedback": "No meta."
            },
            {
              "text": "nitrobenzene and water",
              "feedback": "The –OH stays."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "phenol-reactions.p-case-nitration-2",
          "question": "The isomer that distils with steam is",
          "options": [
            {
              "text": "neither",
              "feedback": "One distils."
            },
            {
              "text": "p-nitrophenol",
              "feedback": "Intermolecular H-bonds hold it back."
            },
            {
              "text": "both",
              "feedback": "Only one is steam volatile."
            },
            {
              "text": "o-nitrophenol",
              "correct": true,
              "feedback": "Intramolecular H-bond."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "phenol-reactions.p-case-nitration-3",
          "question": "With concentrated nitric acid, phenol gives",
          "options": [
            {
              "text": "benzoquinone only",
              "feedback": "Nitration is the main reaction."
            },
            {
              "text": "2,4,6-trinitrophenol (picric acid)",
              "correct": true,
              "feedback": "Three nitro groups."
            },
            {
              "text": "only o-nitrophenol",
              "feedback": "More nitro groups add."
            },
            {
              "text": "no reaction",
              "feedback": "It reacts vigorously."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "phenol-reactions.p-case-nitration-4",
          "question": "Phenol nitrates more easily than benzene because –OH is",
          "options": [
            {
              "text": "deactivating",
              "feedback": "–OH activates."
            },
            {
              "text": "meta-directing",
              "feedback": "It's o,p-directing."
            },
            {
              "text": "activating",
              "correct": true,
              "feedback": "It donates electrons to the ring."
            },
            {
              "text": "a leaving group",
              "feedback": "It stays on the ring."
            }
          ]
        }
      ]
    },
    {
      "id": "phenol-reactions.p-phenol-rxns-full",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Describe, with equations or products, these reactions of phenol: (a) bromination in CS₂ and with bromine water, (b) Kolbe's reaction, (c) Reimer–Tiemann reaction, (d) heating with zinc dust.",
      "modelAnswer": "(a) With Br₂ in CS₂ at low temperature, phenol gives mainly p-bromophenol (with some o-bromophenol).\nWith bromine water it gives a white precipitate of 2,4,6-tribromophenol.\n(b) Kolbe: sodium phenoxide reacts with CO₂ and, after acidification, gives salicylic acid (o-hydroxybenzoic acid).\n(c) Reimer–Tiemann: phenol with chloroform and aqueous NaOH, then acid, gives salicylaldehyde (o-hydroxybenzaldehyde).\n(d) On heating with zinc dust, phenol is reduced to benzene."
    },
    {
      "id": "phenol-reactions.p-ar-steam",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** o-Nitrophenol can be separated from p-nitrophenol by steam distillation.\n**Reason (R):** o-Nitrophenol has intramolecular hydrogen bonding, so it is more volatile.",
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
      "id": "phenol-reactions.p-activation-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain why –OH makes phenol more reactive than benzene towards electrophiles and directs them to the ortho and para positions. Describe nitration of phenol under two different conditions and how the mononitro products are separated.",
      "modelAnswer": "The oxygen of –OH donates a lone pair into the ring by resonance, so the ring is more electron-rich than benzene and reacts faster with electrophiles.\nResonance places extra electron density at the ortho and para positions, so electrophiles attack there.\nWith dilute HNO₃ at 298 K, phenol gives a mixture of o-nitrophenol and p-nitrophenol.\nWith concentrated HNO₃ it gives 2,4,6-trinitrophenol (picric acid), better made by sulphonating first and then nitrating.\nThe o- and p-isomers are separated by steam distillation: o-nitrophenol (intramolecular H-bond) is steam volatile, while p-nitrophenol (intermolecular H-bonds) is not."
    },
    {
      "id": "phenol-reactions.p-ar-kolbe",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** Phenoxide ion reacts with CO₂ in Kolbe's reaction, while phenol itself reacts only poorly.\n**Reason (R):** The phenoxide ion is more strongly activated towards electrophiles than phenol.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. CO₂ is a weak electrophile and needs the very electron-rich phenoxide."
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
      "id": "phenol-reactions.p-reimer-mech",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "In the Reimer–Tiemann reaction, what intermediate forms and how is it converted into salicylaldehyde?",
      "modelAnswer": "Phenol with CHCl₃ and aqueous NaOH introduces a –CHCl₂ group at the ortho position of the phenoxide, giving a substituted benzal chloride.\nIn the alkaline medium this is hydrolysed, and acidification gives salicylaldehyde (2-hydroxybenzaldehyde)."
    },
    {
      "id": "phenol-reactions.p-case-salicylic",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Aspirin is made from salicylic acid, which is made from phenol. A chemist also needs salicylaldehyde for a perfume. Both start from phenol.",
      "parts": [
        {
          "kind": "mcq",
          "id": "phenol-reactions.p-case-salicylic-1",
          "question": "Salicylic acid is made by",
          "options": [
            {
              "text": "nitration",
              "feedback": "No."
            },
            {
              "text": "Reimer–Tiemann reaction",
              "feedback": "That gives salicylaldehyde."
            },
            {
              "text": "bromination",
              "feedback": "No."
            },
            {
              "text": "Kolbe's reaction: sodium phenoxide + CO₂, then acid",
              "correct": true,
              "feedback": "Adds –COOH at ortho."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "phenol-reactions.p-case-salicylic-2",
          "question": "Salicylaldehyde is made by",
          "options": [
            {
              "text": "phenol + Zn dust",
              "feedback": "That gives benzene."
            },
            {
              "text": "phenoxide + CO₂",
              "feedback": "That's Kolbe."
            },
            {
              "text": "phenol + chromic acid",
              "feedback": "That gives benzoquinone."
            },
            {
              "text": "phenol + CHCl₃ + aqueous NaOH, then acid",
              "correct": true,
              "feedback": "Reimer–Tiemann."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "phenol-reactions.p-case-salicylic-3",
          "question": "In both reactions the new group goes mainly to",
          "options": [
            {
              "text": "the meta position",
              "feedback": "Not meta."
            },
            {
              "text": "the oxygen atom",
              "feedback": "Ring substitution."
            },
            {
              "text": "the ortho position",
              "correct": true,
              "feedback": "Next to –OH."
            },
            {
              "text": "the para position only",
              "feedback": "Mainly ortho in both."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "phenol-reactions.p-case-salicylic-4",
          "question": "Aspirin is made from salicylic acid by",
          "options": [
            {
              "text": "reduction",
              "feedback": "No."
            },
            {
              "text": "acetylation of its –OH group",
              "correct": true,
              "feedback": "With ethanoic anhydride."
            },
            {
              "text": "bromination",
              "feedback": "No."
            },
            {
              "text": "nitration",
              "feedback": "No."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
