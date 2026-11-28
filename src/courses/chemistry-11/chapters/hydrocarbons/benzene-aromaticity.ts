import type { Topic } from "../../schema";
import { ar } from "../shared";

export const benzeneAromaticity: Topic = {
  id: "benzene-aromaticity",
  title: "Benzene and aromaticity",
  summary: "Benzene looks like it has three double bonds, yet it refuses to decolourise bromine water. Its electrons are special.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: [
        "Benzene, $\\ce{C6H6}$, is very unsaturated: six carbons, only six hydrogens. Kekulé drew it (1865) as a ring with three alternating double bonds.",
        "Yet benzene does **not** decolourise bromine water, and it resists addition reactions.",
      ],
      question: {
        kind: "mcq",
        id: "benzene-aromaticity.stable",
        question: "What's going on?",
        options: [
          {
            text: "Its six π electrons are spread evenly around the ring, making it unusually stable",
            correct: true,
            feedback: "Yes. Benzene is a resonance hybrid, and that delocalisation makes it very stable.",
          },
          { text: "Benzene has no double bonds at all", feedback: "It has π electrons, but they're shared over all six carbons instead of fixed in three double bonds." },
          { text: "Bromine can't dissolve in benzene", feedback: "Bromine dissolves fine; it just doesn't add easily, because benzene is stabilised by delocalisation." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Evidence: all six C–C bonds in benzene are **139 pm**, between C–C (154 pm) and C=C (134 pm). With fixed double bonds, there would be two kinds of bond length.",
        "Each carbon is sp²; the unhybridised p orbitals overlap all around the ring, forming a delocalised π cloud above and below the flat ring. It's drawn as a hexagon with a circle inside.",
      ],
    },
    {
      type: "name-it",
      term: "Aromaticity (Hückel rule)",
      statement:
        "A compound is aromatic if it is **planar**, **cyclic**, has **complete delocalisation** of π electrons in the ring, and contains **(4n + 2) π electrons**, where n = 0, 1, 2, … Benzene has 6 π electrons (n = 1).",
      formula: "\\text{number of } \\pi \\text{ electrons} = 4n + 2",
    },
    {
      type: "trap",
      messages: ["Cyclo-octatetraene is a ring of 8 carbons with 4 alternating double bonds: 8 π electrons. It is not flat (tub-shaped)."],
      question: {
        kind: "mcq",
        id: "benzene-aromaticity.cot",
        question: "Is it aromatic?",
        options: [
          { text: "Yes, it's cyclic with alternating double bonds", feedback: "8 is not of the form 4n + 2, and the ring isn't planar. It fails Hückel's rule." },
          { text: "No", correct: true, feedback: "Yes. 8 π electrons (not 4n + 2) and non-planar." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Naming: with two substituents, positions 1,2 are **ortho (o-)**, 1,3 **meta (m-)**, 1,4 **para (p-)**. Methylbenzene is toluene.",
        "**Preparing benzene:** cyclic polymerisation of ethyne (red-hot Fe tube, 873 K); heating sodium benzoate with soda lime (decarboxylation); heating phenol vapour over zinc dust (reduction).",
      ],
    },
    {
      type: "predict",
      messages: ["Sodium benzoate, $\\ce{C6H5COONa}$, is heated with soda lime."],
      question: {
        kind: "mcq",
        id: "benzene-aromaticity.decarb",
        question: "What forms?",
        options: [
          { text: "Benzene", correct: true, feedback: "Yes. Decarboxylation removes CO₂ (as Na₂CO₃), leaving C₆H₆." },
          { text: "Toluene", feedback: "Decarboxylation removes the carboxyl carbon entirely; no CH₃ is left." },
          { text: "Phenol", feedback: "No oxygen remains on the ring after decarboxylation." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Use Hückel's rule to decide which are aromatic (all are planar, cyclic and fully conjugated): (a) naphthalene (10 π e⁻), (b) cyclobutadiene (4 π e⁻), (c) the cyclopentadienyl anion (6 π e⁻), (d) the tropylium (cycloheptatrienyl) cation (6 π e⁻).",
      steps: [
        "Aromatic needs 4n + 2 π electrons: 2, 6, 10, 14…",
        "(a) 10 = 4(2) + 2 → **aromatic**.",
        "(b) 4 isn't of the form 4n + 2 → **not aromatic**.",
        "(c) and (d): 6 = 4(1) + 2 → both **aromatic**, despite their charges.",
      ],
      answer: "Aromatic: naphthalene, the cyclopentadienyl anion and the tropylium cation. Not aromatic: cyclobutadiene.",
    },
    {
      type: "explain-it",
      id: "benzene-aromaticity.explain-stability",
      prompt: "Give two pieces of evidence that benzene is not simply a cyclohexatriene with three fixed double bonds.",
      modelAnswer:
        "(1) All six C–C bonds have the same length, 139 pm, between a single and double bond, instead of alternating 154 and 134 pm. (2) Benzene resists addition reactions (it doesn't decolourise bromine water) and prefers substitution, showing exceptional stability. Only one ortho-disubstituted product exists, which also fits identical bonds. This is explained by resonance / delocalised π electrons.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "benzene-aromaticity.exam-huckel",
          question: "State Hückel's rule.",
          modelAnswer: "A planar, cyclic, fully conjugated molecule is aromatic if it has (4n + 2) π electrons, where n = 0, 1, 2, …",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "benzene-aromaticity.exam-ar-bond",
          question:
            "**Assertion (A):** All C–C bonds in benzene have the same length.\n**Reason (R):** The π electrons in benzene are delocalised over the whole ring.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true: 139 pm."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "benzene-aromaticity.exam-prepare",
          question: "Write three methods of preparing benzene, with conditions.",
          modelAnswer:
            "(1) Cyclic polymerisation of ethyne: red-hot iron tube, 873 K. (2) Decarboxylation: sodium benzoate + soda lime, heat. (3) Reduction of phenol: pass phenol vapour over heated zinc dust.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "benzene-aromaticity.exam-electrons",
          question: "Which π-electron count fits Hückel's rule?",
          options: [
            { text: "10", correct: true, feedback: "Yes. 4n + 2 with n = 2 (e.g. naphthalene)." },
            { text: "8", feedback: "8 = 4n with n = 2: not aromatic." },
            { text: "4", feedback: "4 = 4n: not aromatic." },
            { text: "12", feedback: "12 = 4n with n = 3: not aromatic." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Aromatic compound", meaning: "Planar, cyclic, fully conjugated, with (4n + 2) delocalised π electrons." },
        { term: "Hückel rule", meaning: "Aromaticity requires (4n + 2) π electrons (n = 0, 1, 2, …)." },
      ],
      formulas: [
        { tex: "\\pi\\ \\text{electrons} = 4n + 2", note: "Benzene: 6 (n = 1); naphthalene: 10 (n = 2)." },
      ],
      points: [
        "Kekulé structure (1865); actual benzene is a resonance hybrid.",
        "All C–C bonds 139 pm (C–C 154, C=C 134).",
        "sp² carbons; delocalised π cloud above and below the ring.",
        "Benzene resists addition, prefers substitution.",
        "o- (1,2), m- (1,3), p- (1,4).",
        "Preparation: 3C₂H₂ (873 K, Fe tube); C₆H₅COONa + soda lime; phenol + Zn dust.",
      ],
      mistakes: [
        "Don't check only $4n + 2$; the ring must also be planar, cyclic and fully conjugated.",
        "Don't say benzene undergoes addition easily.",
      ],
      examTips: [
        "List all four Hückel conditions, not just 4n + 2.",
        "Count π electrons carefully: each C=C contributes 2.",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "benzene-aromaticity.p-ar-planar",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** Benzene does not readily undergo addition reactions.\n**Reason (R):** Benzene has a planar hexagonal ring.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is true, but the reason is the extra stability of the delocalised π electrons."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. Both are true, but R doesn't explain A."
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
      "id": "benzene-aromaticity.p-kekule",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "What was Kekulé's structure for benzene? Give two observations it could not explain, and how resonance explains them.",
      "modelAnswer": "Kekulé proposed a six-membered ring of carbon atoms with alternating single and double bonds, each carbon carrying one hydrogen.\nIt could not explain why all C–C bonds in benzene are equal (139 pm), or why benzene resists addition reactions despite its double bonds.\nIn the resonance view, the six π electrons are delocalised over the whole ring, making all bonds equal and the molecule extra stable."
    },
    {
      "id": "benzene-aromaticity.p-case-benzene",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Benzene, $\\ce{C6H6}$, is a colourless liquid (boiling point 353 K) with a planar ring of six carbon atoms. Each carbon is sp² hybridised, and the six p orbitals overlap to form a ring of delocalised π electrons above and below the plane.",
      "parts": [
        {
          "kind": "mcq",
          "id": "benzene-aromaticity.p-case-benzene-1",
          "question": "The number of delocalised π electrons in benzene is",
          "options": [
            {
              "text": "12",
              "feedback": "Six p electrons."
            },
            {
              "text": "18",
              "feedback": "Only the π electrons count."
            },
            {
              "text": "6",
              "correct": true,
              "feedback": "One from each carbon."
            },
            {
              "text": "3",
              "feedback": "That counts double bonds."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "benzene-aromaticity.p-case-benzene-2",
          "question": "Each C–C–C bond angle in benzene is",
          "options": [
            {
              "text": "90°",
              "feedback": "It's a hexagon."
            },
            {
              "text": "180°",
              "feedback": "That's sp."
            },
            {
              "text": "109.5°",
              "feedback": "That's sp³."
            },
            {
              "text": "120°",
              "correct": true,
              "feedback": "Regular hexagon, sp² carbons."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "benzene-aromaticity.p-case-benzene-3",
          "question": "The delocalised π electrons make benzene",
          "options": [
            {
              "text": "explosive",
              "feedback": "It's stable."
            },
            {
              "text": "unusually stable",
              "correct": true,
              "feedback": "That's aromatic stability."
            },
            {
              "text": "very reactive to addition",
              "feedback": "It resists addition."
            },
            {
              "text": "ionic",
              "feedback": "It's covalent."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "benzene-aromaticity.p-case-benzene-4",
          "question": "Benzene burns in air with",
          "options": [
            {
              "text": "no flame",
              "feedback": "It's flammable."
            },
            {
              "text": "a sooty, smoky flame",
              "correct": true,
              "feedback": "High carbon content."
            },
            {
              "text": "a green flame",
              "feedback": "The flame is smoky."
            },
            {
              "text": "a clean blue flame",
              "feedback": "Its high C : H ratio gives soot."
            }
          ]
        }
      ]
    },
    {
      "id": "benzene-aromaticity.p-ar-cot",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Cyclooctatetraene is not aromatic.\n**Reason (R):** Cyclooctatetraene is planar with 8 π electrons.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "R is false."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is false: it is tub-shaped, not planar."
        },
        {
          "text": "A is true, but R is false.",
          "correct": true,
          "feedback": "Correct. A is true, but R is false."
        },
        {
          "text": "A is false, but R is true.",
          "feedback": "A is true."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "benzene-aromaticity.p-hydrogenation",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "The enthalpy of hydrogenation of cyclohexene is −120 kJ mol⁻¹, and that of benzene is −208 kJ mol⁻¹. Use these values to estimate the resonance energy of benzene.",
      "modelAnswer": "If benzene had three separate C=C bonds like cyclohexene, its enthalpy of hydrogenation would be about $3 \\times (-120) = -360$ kJ mol⁻¹.\nThe measured value is only −208 kJ mol⁻¹, so benzene releases $360 - 208 = 152$ kJ mol⁻¹ less than expected.\nThis 152 kJ mol⁻¹ is the resonance energy: delocalisation makes benzene that much more stable."
    },
    {
      "id": "benzene-aromaticity.p-structure-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Explain the structure of benzene, covering (a) Kekulé's proposal, (b) bond lengths, (c) hybridisation and delocalisation, (d) stability, (e) typical reactions.",
      "modelAnswer": "(a) Kekulé proposed a ring of six carbons with alternating single and double bonds, constantly switching between two forms.\n(b) In fact all six C–C bonds are 139 pm long, between the single (154 pm) and double (134 pm) bond lengths.\n(c) Each carbon is sp² hybridised, and the six unhybridised p orbitals overlap side by side to form a continuous ring of π electrons above and below the plane.\n(d) This delocalisation makes benzene about 150 kJ mol⁻¹ more stable than a Kekulé structure, as hydrogenation enthalpies show.\n(e) Because of this stability, benzene prefers substitution reactions, which keep the ring intact, to addition reactions."
    },
    {
      "id": "benzene-aromaticity.p-tropylium",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which species is aromatic?",
      "options": [
        {
          "text": "Cyclohexa-1,3-diene",
          "feedback": "It has sp³ carbons in the ring."
        },
        {
          "text": "The cyclopentadienyl cation",
          "feedback": "It has 4 π electrons."
        },
        {
          "text": "Cyclooctatetraene",
          "feedback": "It's tub-shaped with 8 π electrons."
        },
        {
          "text": "The cycloheptatrienyl (tropylium) cation",
          "correct": true,
          "feedback": "Planar ring, 6 π electrons."
        }
      ]
    },
    {
      "id": "benzene-aromaticity.p-criteria",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "State the conditions for a compound to be aromatic. Show that naphthalene and pyridine meet them.",
      "modelAnswer": "An aromatic compound must be cyclic and planar, with a continuous ring of overlapping p orbitals, and must have (4n + 2) π electrons, where n is a whole number.\nNaphthalene is planar with two fused rings and 10 π electrons, which fits 4n + 2 with n = 2.\nPyridine is a planar six-membered ring in which nitrogen replaces one CH, keeping 6 π electrons (n = 1), so it is also aromatic."
    },
    {
      "id": "benzene-aromaticity.p-case-hydrogenation",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Enthalpies of hydrogenation (kJ mol⁻¹): cyclohexene → cyclohexane −120; cyclohexa-1,3-diene → cyclohexane −232; benzene → cyclohexane −208.",
      "parts": [
        {
          "kind": "mcq",
          "id": "benzene-aromaticity.p-case-hydrogenation-1",
          "question": "For a ring with three non-interacting C=C bonds, we'd expect about",
          "options": [
            {
              "text": "−360 kJ mol⁻¹",
              "correct": true,
              "feedback": "3 × (−120)."
            },
            {
              "text": "−120 kJ mol⁻¹",
              "feedback": "That's one double bond."
            },
            {
              "text": "−240 kJ mol⁻¹",
              "feedback": "That's two double bonds."
            },
            {
              "text": "−208 kJ mol⁻¹",
              "feedback": "That's measured for benzene."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "benzene-aromaticity.p-case-hydrogenation-2",
          "question": "The resonance energy of benzene is about",
          "options": [
            {
              "text": "208 kJ mol⁻¹",
              "feedback": "Compare with the expected −360."
            },
            {
              "text": "24 kJ mol⁻¹",
              "feedback": "That's 232 − 208."
            },
            {
              "text": "152 kJ mol⁻¹",
              "correct": true,
              "feedback": "360 − 208."
            },
            {
              "text": "360 kJ mol⁻¹",
              "feedback": "Subtract the measured value."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "benzene-aromaticity.p-case-hydrogenation-3",
          "question": "Cyclohexa-1,3-diene releases 232 kJ mol⁻¹, a little less than 240, because",
          "options": [
            {
              "text": "it's aromatic",
              "feedback": "It isn't: it has sp³ carbons."
            },
            {
              "text": "its conjugated double bonds give it a little extra stability",
              "correct": true,
              "feedback": "Partial delocalisation."
            },
            {
              "text": "it has three double bonds",
              "feedback": "It has two."
            },
            {
              "text": "of an error",
              "feedback": "Conjugation gives slight stability."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "benzene-aromaticity.p-case-hydrogenation-4",
          "question": "Benzene releases less energy than cyclohexa-1,3-diene even though it has an extra double bond. This shows benzene is",
          "options": [
            {
              "text": "ionic",
              "feedback": "It's aromatic."
            },
            {
              "text": "not unsaturated",
              "feedback": "It has π bonds."
            },
            {
              "text": "much more stable",
              "correct": true,
              "feedback": "Aromatic stabilisation."
            },
            {
              "text": "less stable",
              "feedback": "Less energy released means more stable."
            }
          ]
        }
      ]
    },
    {
      "id": "benzene-aromaticity.p-huckel-apply",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Using the conditions for aromaticity, decide whether each is aromatic: (a) benzene, (b) cyclooctatetraene, (c) cyclopentadienyl anion, (d) cyclopentadiene, (e) naphthalene. Give a reason for each.",
      "modelAnswer": "(a) Benzene is aromatic: it is planar and cyclic, with 6 π electrons fully delocalised (n = 1).\n(b) Cyclooctatetraene is not aromatic: it has 8 π electrons, and the ring is tub-shaped rather than planar.\n(c) The cyclopentadienyl anion is aromatic: the lone pair on the negative carbon joins the four π electrons, giving 6 π electrons in a planar ring.\n(d) Cyclopentadiene is not aromatic: one ring carbon is sp³, which breaks the continuous ring of p orbitals.\n(e) Naphthalene is aromatic: its two fused rings are planar and share 10 π electrons (n = 2)."
    },
  ],
  // practice-bank:end
};
