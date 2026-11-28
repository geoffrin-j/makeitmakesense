import type { Topic } from "../../schema";
import { ar } from "../shared";

export const geometricalIsomerism: Topic = {
  id: "geometrical-isomerism",
  title: "Geometrical isomerism",
  summary: "Same ligands, same metal, different seats: next to each other (cis) or opposite (trans). One is a cancer drug, the other isn't.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: [
        "Cisplatin, $\\ce{[PtCl2(NH3)2]}$, is used to treat several cancers. A compound with exactly the same formula, transplatin, is almost useless as a drug.",
      ],
      question: {
        kind: "mcq",
        id: "geometrical-isomerism.cisplatin",
        question: "How can two compounds with the same formula behave so differently?",
        options: [
          {
            text: "The ligands are arranged differently in space round the platinum",
            correct: true,
            feedback: "Yes. In cisplatin the two Cl are next to each other; in transplatin they're opposite. Different shapes, different chemistry.",
          },
          { text: "They contain different isotopes of platinum", feedback: "Isotopes wouldn't change the chemistry like this. The arrangement of the ligands differs." },
          { text: "One of them is impure", feedback: "Both are pure compounds. They are isomers: same formula, different arrangement." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Isomers** have the same formula but a different arrangement of atoms. Coordination compounds show two main kinds: **stereoisomerism** (same bonds, different arrangement in space: geometrical and optical) and **structural isomerism** (different bonds).",
        "**Geometrical isomerism** arises in heteroleptic complexes because the ligands can take up different positions round the metal.",
      ],
    },
    {
      type: "name-it",
      term: "cis and trans isomers",
      statement:
        "In a square planar $\\ce{[MX2L2]}$ complex, the two X ligands can be **adjacent (cis, at 90°)** or **opposite (trans, at 180°)**. Octahedral $\\ce{[MX2L4]}$ complexes, such as $\\ce{[CoCl2(NH3)4]^+}$, and $\\ce{[MX2(L-L)2]}$ complexes with didentate ligands, such as $\\ce{[CoCl2(en)2]^+}$, also show cis and trans forms.",
    },
    {
      type: "visual",
      visual: "isomers",
      caption: "Switch between cis and trans, then try the octahedral [MA₃B₃] case: fac and mer.",
    },
    {
      type: "name-it",
      term: "fac and mer isomers",
      statement:
        "In octahedral $\\ce{[Ma3b3]}$ complexes such as $\\ce{[Co(NH3)3(NO2)3]}$: if the three identical ligands sit on the corners of one **face** of the octahedron, it's the **facial (fac)** isomer; if they lie round a **meridian** (two of them opposite each other), it's the **meridional (mer)** isomer.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "geometrical-isomerism.tetrahedral",
        question: "Does a tetrahedral $\\ce{[MA2B2]}$ complex show cis–trans isomerism?",
        options: [
          {
            text: "No: every position in a tetrahedron is next to every other",
            correct: true,
            feedback: "Yes. All four corners are at the same angle to each other, so there's only one way to arrange two A and two B. No geometrical isomers.",
          },
          { text: "Yes, just like square planar", feedback: "In a tetrahedron, no two corners are 'opposite': every pair is adjacent, so there's only one arrangement." },
          { text: "Yes, but only fac and mer", feedback: "fac and mer need an octahedron with three of each ligand." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Square planar $\\ce{[MABXL]}$: four different unidentate ligands on one metal."],
      question: {
        kind: "mcq",
        id: "geometrical-isomerism.mabxl",
        question: "How many geometrical isomers does it have?",
        options: [
          { text: "3", correct: true, feedback: "Yes. Fix A; the ligand opposite A can be B, X or L: three isomers (two cis-type arrangements and one trans-type, as the book puts it)." },
          { text: "2, cis and trans", feedback: "With four different ligands there are more arrangements. Ask: which ligand sits opposite A? B, X or L." },
          { text: "4", feedback: "Fix A and choose what goes opposite it: only three choices." },
          { text: "None", feedback: "That's true of tetrahedral complexes, not square planar ones." },
        ],
      },
    },
    {
      type: "worked",
      problem: "How many geometrical isomers do these have? (a) square planar $\\ce{[Pt(NH3)2Cl2]}$, (b) octahedral $\\ce{[Co(NH3)4Cl2]^+}$, (c) octahedral $\\ce{[Co(NH3)3Cl3]}$, (d) tetrahedral $\\ce{[Zn(NH3)2Cl2]}$.",
      steps: [
        "(a) Two Cl adjacent or opposite: cis and trans, **2**.",
        "(b) Two Cl on neighbouring or opposite corners: cis and trans, **2**.",
        "(c) Three Cl on one face or along a meridian: fac and mer, **2**.",
        "(d) Tetrahedral: all positions equivalent, **0**.",
      ],
      answer: "2, 2, 2 and none.",
    },
    {
      type: "explain-it",
      id: "geometrical-isomerism.explain-tetra",
      prompt: "Why is geometrical isomerism not possible in tetrahedral complexes with two different kinds of unidentate ligands?",
      modelAnswer:
        "In a tetrahedral complex all four positions are equivalent and each is adjacent to the other three, at the same angle. So the relative positions of the ligands are always the same: two identical ligands can't be placed 'opposite' each other. There is only one possible arrangement, so no cis and trans forms exist.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "geometrical-isomerism.exam-fac",
          question: "Name the two geometrical isomers of $\\ce{[Co(NH3)3(NO2)3]}$.",
          modelAnswer: "The facial (fac) and meridional (mer) isomers.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "geometrical-isomerism.exam-ar-square",
          question:
            "**Assertion (A):** $\\ce{[Pt(NH3)2Cl2]}$ exists as cis and trans isomers.\n**Reason (R):** It has a square planar structure in which two identical ligands can be adjacent or opposite.",
          options: ar(0, [
            "Correct. Square planar geometry allows 90° (cis) and 180° (trans) arrangements.",
            "R is exactly the reason.",
            "R is true.",
            "A is true: cisplatin and transplatin.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "geometrical-isomerism.exam-draw",
          question: "Describe the geometrical isomers of $\\ce{[CoCl2(en)2]^+}$. In which isomer are the Cl ligands at 180° to each other?",
          modelAnswer:
            "It is octahedral, with two didentate en ligands and two Cl ligands.\nIn the cis isomer the two Cl are on adjacent corners (at 90°); in the trans isomer they are on opposite corners (at 180°).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "geometrical-isomerism.exam-which",
          question: "Which of these can show geometrical isomerism?",
          options: [
            { text: "$\\ce{[Co(NH3)4Cl2]^+}$", correct: true, feedback: "Yes: octahedral [MX₂L₄], cis and trans." },
            { text: "$\\ce{[Co(NH3)6]^3+}$", feedback: "Homoleptic: all ligands the same, so only one arrangement." },
            { text: "$\\ce{[Co(NH3)5Cl]^2+}$", feedback: "With one Cl, every position is equivalent: no isomers." },
            { text: "$\\ce{[NiCl4]^2-}$", feedback: "Homoleptic (and tetrahedral): no geometrical isomers." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Stereoisomers", meaning: "Isomers with the same formula and bonds but different arrangements in space (geometrical and optical)." },
        { term: "Geometrical isomerism", meaning: "Isomerism in heteroleptic complexes due to different possible geometrical arrangements of the ligands (cis/trans, fac/mer)." },
        { term: "fac / mer", meaning: "In [Ma₃b₃]: three identical ligands on one face / round a meridian of the octahedron." },
      ],
      points: [
        "Square planar [MX₂L₂]: cis and trans. [MABXL]: three isomers.",
        "Octahedral [MX₂L₄] and [MX₂(L–L)₂]: cis and trans. [Ma₃b₃]: fac and mer.",
        "Tetrahedral complexes: no geometrical isomers.",
        "Cisplatin (cis-[PtCl₂(NH₃)₂]) is an anticancer drug.",
      ],
      mistakes: ["Don't give cis/trans isomers for tetrahedral or homoleptic complexes."],
      examTips: ["Draw both isomers clearly when asked; label cis/trans or fac/mer."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "geometrical-isomerism.p-tetra-none",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Complexes of which shape never show geometrical isomerism with unidentate ligands?",
      "options": [
        {
          "text": "Square planar",
          "feedback": "Square planar [MX₂L₂] has cis and trans forms."
        },
        {
          "text": "Tetrahedral",
          "correct": true,
          "feedback": "All four positions are adjacent to each other, so there's only one arrangement."
        },
        {
          "text": "Octahedral",
          "feedback": "Octahedral complexes show cis/trans and fac/mer isomers."
        },
        {
          "text": "All shapes show it",
          "feedback": "Tetrahedral complexes don't."
        }
      ]
    },
    {
      "id": "geometrical-isomerism.p-case-cisplatin",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Cisplatin, cis-$\\ce{[PtCl2(NH3)2]}$, is an anticancer drug. Its isomer transplatin is much less effective. Both are square planar complexes of platinum(II).",
      "parts": [
        {
          "kind": "mcq",
          "id": "geometrical-isomerism.p-case-cisplatin-1",
          "question": "In cisplatin, the angle between the two Cl ligands is",
          "options": [
            {
              "text": "180°",
              "feedback": "That's trans."
            },
            {
              "text": "120°",
              "feedback": "That's trigonal planar."
            },
            {
              "text": "109.5°",
              "feedback": "That's a tetrahedral angle."
            },
            {
              "text": "90°",
              "correct": true,
              "feedback": "cis: adjacent positions."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "geometrical-isomerism.p-case-cisplatin-2",
          "question": "Cisplatin and transplatin are",
          "options": [
            {
              "text": "geometrical isomers",
              "correct": true,
              "feedback": "Same bonds, different arrangement in space."
            },
            {
              "text": "ionisation isomers",
              "feedback": "Both are neutral; no counter ions swap."
            },
            {
              "text": "optical isomers",
              "feedback": "They're not mirror images."
            },
            {
              "text": "linkage isomers",
              "feedback": "No ambidentate ligand is involved."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "geometrical-isomerism.p-case-cisplatin-3",
          "question": "If $\\ce{[PtCl2(NH3)2]}$ were tetrahedral, the number of geometrical isomers would be",
          "options": [
            {
              "text": "four",
              "feedback": "There's only one tetrahedral arrangement."
            },
            {
              "text": "none",
              "correct": true,
              "feedback": "In a tetrahedron every position is next to every other."
            },
            {
              "text": "three",
              "feedback": "Tetrahedral complexes show no geometrical isomers."
            },
            {
              "text": "two",
              "feedback": "Tetrahedral complexes show no cis/trans isomers."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "geometrical-isomerism.p-case-cisplatin-4",
          "question": "The oxidation state of platinum in cisplatin is",
          "options": [
            {
              "text": "+6",
              "feedback": "Only the Cl⁻ ligands carry charge."
            },
            {
              "text": "+4",
              "feedback": "Two Cl⁻ and neutral NH₃: x = +2."
            },
            {
              "text": "+2",
              "correct": true,
              "feedback": "x + 2(−1) + 0 = 0."
            },
            {
              "text": "0",
              "feedback": "The two Cl⁻ must be balanced: +2."
            }
          ]
        }
      ]
    },
    {
      "id": "geometrical-isomerism.p-ar-facmer",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** $\\ce{[Co(NH3)3Cl3]}$ shows fac and mer isomers.\n**Reason (R):** It is an octahedral complex of the type $\\ce{[Ma3b3]}$.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct. [Ma₃b₃] octahedral complexes have fac and mer forms."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "R is exactly why."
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
      "id": "geometrical-isomerism.p-mabxl",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "How many geometrical isomers does square planar $\\ce{[Pt(NH3)BrCl(py)]}$ have? Explain how you count them.",
      "modelAnswer": "It is a square planar complex of the type [MABXL] with four different unidentate ligands.\nFix NH₃ in one position; the ligand opposite it can be Br⁻, Cl⁻ or py.\nEach choice gives a different arrangement, so there are three geometrical isomers."
    },
    {
      "id": "geometrical-isomerism.p-sq-vs-tet",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Why does square planar $\\ce{[Pt(NH3)2Cl2]}$ show geometrical isomerism while tetrahedral $\\ce{[Zn(NH3)2Cl2]}$ does not?",
      "modelAnswer": "In a square planar complex two identical ligands can be adjacent (cis, 90°) or opposite (trans, 180°), so two isomers exist.\nIn a tetrahedral complex every position is adjacent to every other, so there is only one possible arrangement."
    },
    {
      "id": "geometrical-isomerism.p-case-nitro",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "$\\ce{[Co(NH3)3(NO2)3]}$ is octahedral. Its three nitrite ligands can sit on one face of the octahedron or around a meridian. Nitrite can also bond to cobalt through nitrogen or through oxygen.",
      "parts": [
        {
          "kind": "mcq",
          "id": "geometrical-isomerism.p-case-nitro-1",
          "question": "The isomer with the three NO₂ on one face is",
          "options": [
            {
              "text": "mer",
              "feedback": "Mer is round a meridian."
            },
            {
              "text": "cis",
              "feedback": "cis/trans is for two identical ligands."
            },
            {
              "text": "trans",
              "feedback": "cis/trans is for two identical ligands."
            },
            {
              "text": "fac",
              "correct": true,
              "feedback": "Facial."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "geometrical-isomerism.p-case-nitro-2",
          "question": "In the mer isomer, how many pairs of NO₂ ligands are trans to each other?",
          "options": [
            {
              "text": "0",
              "feedback": "That describes fac."
            },
            {
              "text": "3",
              "feedback": "Three ligands can't all be mutually opposite."
            },
            {
              "text": "2",
              "feedback": "Only one pair can be opposite."
            },
            {
              "text": "1",
              "correct": true,
              "feedback": "Two of the three lie opposite each other."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "geometrical-isomerism.p-case-nitro-3",
          "question": "Changing one nitrite to bond through O instead of N gives a",
          "options": [
            {
              "text": "coordination isomer",
              "feedback": "Only one metal is present."
            },
            {
              "text": "ionisation isomer",
              "feedback": "The complex is neutral; no counter ions."
            },
            {
              "text": "linkage isomer",
              "correct": true,
              "feedback": "Nitrite is ambidentate."
            },
            {
              "text": "solvate isomer",
              "feedback": "No solvent is involved."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "geometrical-isomerism.p-case-nitro-4",
          "question": "The oxidation state of cobalt in $\\ce{[Co(NH3)3(NO2)3]}$ is",
          "options": [
            {
              "text": "−3",
              "feedback": "The complex is neutral: x = +3."
            },
            {
              "text": "+3",
              "correct": true,
              "feedback": "x − 3 = 0."
            },
            {
              "text": "+6",
              "feedback": "NH₃ is neutral: x = +3."
            },
            {
              "text": "0",
              "feedback": "Three NO₂⁻ must be balanced."
            }
          ]
        }
      ]
    },
  ],
  // practice-bank:end
};
