import type { Topic } from "../../schema";
import { ar } from "../shared";

export const opticalIsomerism: Topic = {
  id: "optical-isomerism",
  title: "Optical isomerism",
  summary: "Your left and right hands are mirror images that never fit on top of each other. Some complexes are built the same way.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Try to put your left glove on your right hand. Same parts, same connections, but it won't fit."],
      question: {
        kind: "mcq",
        id: "optical-isomerism.gloves",
        question: "What makes left and right gloves different?",
        options: [
          {
            text: "They are mirror images that can't be superimposed on each other",
            correct: true,
            feedback: "Yes. Objects like this are called chiral. Some complexes are chiral too, and their two forms are optical isomers.",
          },
          { text: "They're made of different materials", feedback: "Same materials, same parts. They are mirror images that don't match up." },
          { text: "One has more fingers", feedback: "Same number of everything: it's the arrangement in space that is mirrored." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Optical isomers (enantiomers)",
      statement:
        "Mirror images that cannot be superimposed on each other. Such molecules or ions are **chiral**. The two forms rotate the plane of plane-polarised light in opposite directions in a polarimeter: **dextro (d)** to the right, **laevo (l)** to the left.",
    },
    {
      type: "chat",
      messages: [
        "Optical isomerism is common in octahedral complexes with **didentate** ligands. In $\\ce{[Co(en)3]^3+}$ the three en ligands wrap round the cobalt like the blades of a propeller, which can twist one way or the other: d and l forms.",
      ],
    },
    {
      type: "predict",
      messages: ["$\\ce{[PtCl2(en)2]^2+}$ has cis and trans forms. In the trans form, the two Cl are opposite each other with both en ligands lying in one plane between them."],
      question: {
        kind: "mcq",
        id: "optical-isomerism.trans",
        question: "Is the trans form chiral?",
        options: [
          {
            text: "No: the plane of the en ligands is a mirror plane, so its mirror image is the same",
            correct: true,
            feedback: "Yes. Only the cis isomer of $\\ce{[PtCl2(en)2]^2+}$ is optically active; its mirror image can't be superimposed.",
          },
          { text: "Yes: any complex with en is chiral", feedback: "Not any. The trans form has a mirror plane, so it matches its mirror image." },
          { text: "Yes: it has two different kinds of ligand", feedback: "Different ligands aren't enough. The arrangement must lack a mirror plane." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["$\\ce{[CoCl2(en)2]^+}$."],
      question: {
        kind: "mcq",
        id: "optical-isomerism.count",
        question: "How many stereoisomers does it have in all?",
        options: [
          {
            text: "3",
            correct: true,
            feedback: "Yes. trans (one form, not chiral), and cis, which exists as a pair of optical isomers (d and l). 1 + 2 = 3.",
          },
          { text: "2: cis and trans", feedback: "The cis form is chiral, so it exists as two optical isomers." },
          { text: "4: two of each", feedback: "The trans form isn't chiral, so it has no optical partner." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Which of these are optically active? (a) $\\ce{[Co(en)3]^3+}$, (b) trans-$\\ce{[CrCl2(ox)2]^3-}$, (c) cis-$\\ce{[CrCl2(ox)2]^3-}$, (d) $\\ce{[Co(NH3)6]^3+}$.",
      steps: [
        "(a) Three didentate ligands in a propeller: no mirror plane, **chiral**.",
        "(b) trans: the two oxalates lie in one plane, which is a mirror plane: **not chiral**.",
        "(c) cis: no mirror plane, **chiral** (exists as d and l forms).",
        "(d) Six identical unidentate ligands: highly symmetric, **not chiral**.",
      ],
      answer: "(a) and (c) are optically active.",
    },
    {
      type: "explain-it",
      id: "optical-isomerism.explain-chiral",
      prompt: "What are optical isomers? Explain why cis-[CoCl₂(en)₂]⁺ is optically active but the trans isomer is not.",
      modelAnswer:
        "Optical isomers (enantiomers) are mirror images that cannot be superimposed on each other; they rotate plane-polarised light in opposite directions (d and l). In trans-[CoCl₂(en)₂]⁺ the two en ligands lie in one plane with the Cl atoms above and below it, so that plane is a plane of symmetry and the mirror image is identical: not optically active. The cis isomer has no plane of symmetry, so its mirror image cannot be superimposed: it is chiral and optically active.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "optical-isomerism.exam-define",
          question: "What is meant by a chiral complex?",
          modelAnswer: "A complex whose mirror image cannot be superimposed on it, so it shows optical isomerism.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "optical-isomerism.exam-ar-en3",
          question:
            "**Assertion (A):** $\\ce{[Co(en)3]^3+}$ shows optical isomerism.\n**Reason (R):** $\\ce{[Co(en)3]^3+}$ is a homoleptic complex.",
          options: ar(1, [
            "Both are true, but being homoleptic doesn't make a complex chiral ($\\ce{[Co(NH3)6]^3+}$ is homoleptic and not chiral).",
            "Correct. Both are true, but chirality comes from the propeller arrangement of the didentate ligands, not from being homoleptic.",
            "R is true: all three ligands are en.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "optical-isomerism.exam-pt",
          question: "$\\ce{[PtCl2(en)2]^2+}$ has geometrical isomers. Which of them shows optical isomerism, and how many stereoisomers are there in total?",
          modelAnswer: "Only the cis isomer is optically active, existing as d and l forms; the trans isomer has a plane of symmetry.\nSo there are three stereoisomers in all: trans, d-cis and l-cis.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "optical-isomerism.exam-polarimeter",
          question: "Two optical isomers of a complex differ in:",
          options: [
            { text: "the direction in which they rotate plane-polarised light", correct: true, feedback: "Yes: d to the right, l to the left." },
            { text: "their formula", feedback: "Isomers have the same formula." },
            { text: "the metal–ligand bonds present", feedback: "Same bonds: that's why they're stereoisomers." },
            { text: "their coordination number", feedback: "Same coordination number; only the arrangement is mirrored." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Optical isomers (enantiomers)", meaning: "Non-superimposable mirror images; they rotate plane-polarised light in opposite directions (d, l)." },
        { term: "Chiral", meaning: "A molecule or ion that cannot be superimposed on its mirror image." },
      ],
      points: [
        "Common in octahedral complexes with didentate ligands: $\\ce{[Co(en)3]^3+}$ has d and l forms.",
        "Only cis-$\\ce{[PtCl2(en)2]^2+}$ and cis-$\\ce{[CoCl2(en)2]^+}$ are optically active; their trans forms aren't.",
        "$\\ce{[MX2(L-L)2]}$: 3 stereoisomers (trans + d-cis + l-cis).",
      ],
      mistakes: ["Don't call the trans isomer optically active.", "Don't think homoleptic means chiral or not chiral: look for a mirror plane."],
      examTips: ["Draw the mirror images side by side when asked to show optical isomers."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "optical-isomerism.p-enantiomers",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are enantiomers? Name one complex that shows optical isomerism.",
      "modelAnswer": "Enantiomers are optical isomers: mirror images that cannot be superimposed on each other and rotate plane-polarised light in opposite directions.\nFor example, [Co(en)₃]³⁺ exists as d and l forms (or cis-[CoCl₂(en)₂]⁺)."
    },
    {
      "id": "optical-isomerism.p-ar-trans",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** trans-$\\ce{[CoCl2(en)2]^+}$ is optically active.\n**Reason (R):** trans-$\\ce{[CoCl2(en)2]^+}$ has a plane of symmetry.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: a plane of symmetry means it is not chiral."
        },
        {
          "text": "Both A and R are true, but R is not the correct explanation of A.",
          "feedback": "A is false."
        },
        {
          "text": "A is true, but R is false.",
          "feedback": "A is false; R is true."
        },
        {
          "text": "A is false, but R is true.",
          "correct": true,
          "feedback": "Correct. A is false, and R is true: the plane of symmetry is why it isn't optically active."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "optical-isomerism.p-case-polarimeter",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "A solution of one form of $\\ce{[Co(en)3]Cl3}$ rotates plane-polarised light to the right in a polarimeter. Its mirror-image form rotates it to the left by the same angle.",
      "parts": [
        {
          "kind": "mcq",
          "id": "optical-isomerism.p-case-polarimeter-1",
          "question": "The two forms are called",
          "options": [
            {
              "text": "linkage isomers",
              "feedback": "Same donor atoms."
            },
            {
              "text": "ionisation isomers",
              "feedback": "Same ions in solution."
            },
            {
              "text": "enantiomers",
              "correct": true,
              "feedback": "Non-superimposable mirror images."
            },
            {
              "text": "geometrical isomers",
              "feedback": "They're mirror images, not cis/trans."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "optical-isomerism.p-case-polarimeter-2",
          "question": "The form that rotates light to the right is labelled",
          "options": [
            {
              "text": "cis",
              "feedback": "That's a geometrical label."
            },
            {
              "text": "fac",
              "feedback": "That's a geometrical label."
            },
            {
              "text": "l (laevo)",
              "feedback": "Laevo = left."
            },
            {
              "text": "d (dextro)",
              "correct": true,
              "feedback": "Dextro = right."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "optical-isomerism.p-case-polarimeter-3",
          "question": "A 50:50 mixture of the two forms would rotate the light",
          "options": [
            {
              "text": "twice as much",
              "feedback": "They rotate in opposite directions."
            },
            {
              "text": "to the left",
              "feedback": "The rotations cancel."
            },
            {
              "text": "not at all",
              "correct": true,
              "feedback": "The rotations cancel."
            },
            {
              "text": "to the right",
              "feedback": "Equal amounts of d and l cancel."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "optical-isomerism.p-case-polarimeter-4",
          "question": "$\\ce{[Co(en)3]^3+}$ is chiral because",
          "options": [
            {
              "text": "en is ambidentate",
              "feedback": "en is didentate."
            },
            {
              "text": "it contains three ligands",
              "feedback": "It's the arrangement that matters."
            },
            {
              "text": "cobalt is +3",
              "feedback": "Oxidation state doesn't cause chirality."
            },
            {
              "text": "it can't be superimposed on its mirror image",
              "correct": true,
              "feedback": "No plane of symmetry."
            }
          ]
        }
      ]
    },
    {
      "id": "optical-isomerism.p-full-coen",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Discuss the stereoisomerism of $\\ce{[CoCl2(en)2]^+}$: describe its geometrical isomers, say which is optically active and why, and give the total number of stereoisomers.",
      "modelAnswer": "[CoCl₂(en)₂]⁺ is an octahedral complex with two didentate en and two Cl⁻ ligands.\nIn the cis isomer the two Cl are on adjacent corners; in the trans isomer they are opposite each other.\nThe trans isomer has a plane of symmetry containing both en ligands, so it is not optically active.\nThe cis isomer has no plane of symmetry, so its mirror image can't be superimposed and it exists as d and l forms.\nIn total there are three stereoisomers: trans, d-cis and l-cis."
    },
    {
      "id": "optical-isomerism.p-count-three",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The total number of stereoisomers of $\\ce{[Co(en)2Cl2]^+}$ is",
      "options": [
        {
          "text": "4",
          "feedback": "The trans form has a mirror plane: no optical pair."
        },
        {
          "text": "2",
          "feedback": "The cis form is chiral: it has two optical isomers."
        },
        {
          "text": "3",
          "correct": true,
          "feedback": "trans, plus the d and l forms of cis."
        },
        {
          "text": "1",
          "feedback": "It has cis and trans forms."
        }
      ]
    },
    {
      "id": "optical-isomerism.p-which-chiral",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Which of these are optically active? Give a reason for each. (a) $\\ce{[Co(en)3]^3+}$, (b) cis-$\\ce{[Co(NH3)4Cl2]^+}$, (c) trans-$\\ce{[CoCl2(en)2]^+}$.",
      "modelAnswer": "(a) [Co(en)₃]³⁺ is optically active: the three didentate ligands form a propeller shape with no plane of symmetry.\n(b) cis-[Co(NH₃)₄Cl₂]⁺ is not optically active: it has a plane of symmetry through both Cl atoms and the metal.\n(c) trans-[CoCl₂(en)₂]⁺ is not optically active: the plane containing the two en ligands is a plane of symmetry."
    },
  ],
  // practice-bank:end
};
