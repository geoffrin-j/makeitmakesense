import type { Topic } from "../../schema";
import { ar } from "../shared";

export const haloStereochemistry: Topic = {
  id: "halo-stereochemistry",
  title: "Optical activity and stereochemistry",
  summary: "Your left and right hands are mirror images that can't be stacked. Molecules can be like that too, and SN1 and SN2 treat them differently.",
  minutes: 18,
  screens: [
    {
      type: "hook",
      messages: ["Try to place your left hand exactly on top of your right, palms down. The thumbs end up on opposite sides."],
      question: {
        kind: "mcq",
        id: "halo-stereochemistry.hands",
        question: "What makes hands like this?",
        options: [
          {
            text: "They are mirror images of each other that cannot be superimposed",
            correct: true,
            feedback: "Yes. Objects like this are called chiral, from the Greek for hand.",
          },
          { text: "They have different numbers of fingers", feedback: "Same fingers, different arrangement in space." },
          { text: "One is bigger than the other", feedback: "Even identical-sized hands can't be stacked." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Ordinary light vibrates in all planes. Passed through a Nicol prism, it vibrates in one plane: **plane-polarised light**.",
        "Some compounds rotate the plane of polarised light when it passes through their solutions; they are **optically active**. Rotation measured with a **polarimeter**: clockwise is **dextrorotatory** (d or +); anticlockwise is **laevorotatory** (l or −).",
      ],
    },
    {
      type: "name-it",
      term: "Chirality and enantiomers",
      statement:
        "A molecule that is **not superimposable on its mirror image** is **chiral**; one that is superimposable is **achiral**. The usual cause is an **asymmetric (chiral) carbon**: a carbon bonded to four different groups. The two non-superimposable mirror-image forms are **enantiomers**. They have identical physical properties (melting point, boiling point, refractive index) except that they rotate plane-polarised light by equal amounts in **opposite** directions.",
    },
    {
      type: "predict",
      messages: ["Butan-2-ol, CH₃CH(OH)CH₂CH₃, and propan-2-ol, CH₃CH(OH)CH₃."],
      question: {
        kind: "mcq",
        id: "halo-stereochemistry.chiral",
        question: "Which is chiral?",
        options: [
          { text: "Butan-2-ol: C-2 has H, OH, CH₃ and C₂H₅, four different groups", correct: true, feedback: "Yes. Propan-2-ol has two identical CH₃ groups on C-2, so it's achiral." },
          { text: "Propan-2-ol", feedback: "Its C-2 carries two CH₃ groups: not four different groups." },
          { text: "Both", feedback: "Only butan-2-ol has an asymmetric carbon." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A mixture of equal amounts of two enantiomers shows **zero rotation**, because the rotations cancel. It is a **racemic mixture** (racemic modification), written dl or (±). Turning one enantiomer into a racemic mixture is **racemisation**.",
        "**Retention** of configuration: the arrangement of groups around the chiral centre is kept in the product. **Inversion**: the product has the opposite arrangement.",
      ],
    },
    {
      type: "name-it",
      term: "Stereochemistry of SN1 and SN2",
      statement:
        "**SN2** on an optically active alkyl halide gives **inversion of configuration**: the nucleophile enters from the back, e.g. (−)-2-bromooctane + OH⁻ gives (+)-octan-2-ol. **SN1** gives **racemisation**: the carbocation is **planar (sp², achiral)**, so the nucleophile can attack equally from either face, giving a 50:50 mixture of the two enantiomers.",
    },
    {
      type: "trap",
      messages: ["A student says: \"A racemic mixture contains no chiral molecules, because it doesn't rotate polarised light.\""],
      question: {
        kind: "mcq",
        id: "halo-stereochemistry.racemic",
        question: "What's wrong?",
        options: [
          {
            text: "Every molecule is chiral; the equal and opposite rotations of the two enantiomers cancel out",
            correct: true,
            feedback: "Yes. Optically inactive overall, but made entirely of chiral molecules.",
          },
          { text: "Nothing: racemic means achiral", feedback: "Racemic is a 50:50 mixture of two chiral enantiomers." },
          { text: "Racemic mixtures do rotate light", feedback: "They show zero net rotation." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Which of these have a chiral carbon? Mark it. (a) 2-chlorobutane; (b) 1-chlorobutane; (c) 2-bromo-2-methylbutane; (d) 3-bromopentane.",
      steps: [
        "(a) CH₃CH(Cl)CH₂CH₃: C-2 has H, Cl, CH₃, C₂H₅: four different groups. **Chiral**.",
        "(b) ClCH₂CH₂CH₂CH₃: C-1 has two H atoms. Achiral.",
        "(c) CH₃C(Br)(CH₃)CH₂CH₃: C-2 has two CH₃ groups. Achiral.",
        "(d) CH₃CH₂CH(Br)CH₂CH₃: C-3 has two C₂H₅ groups. Achiral.",
      ],
      answer: "Only 2-chlorobutane has a chiral carbon (C-2).",
    },
    {
      type: "explain-it",
      id: "halo-stereochemistry.explain",
      prompt: "Explain why the SN1 hydrolysis of an optically active alkyl halide gives a racemic mixture, while SN2 hydrolysis gives a product with inverted configuration.",
      modelAnswer:
        "In the SN1 reaction the alkyl halide first ionises to a carbocation. The carbocation carbon is sp²-hybridised and planar, so it is achiral, and the nucleophile can attack it equally well from either face. Attack from one side gives one enantiomer and from the other side the other enantiomer, in equal amounts, so a racemic, optically inactive mixture is formed. In the SN2 reaction the nucleophile attacks from the side opposite to the leaving halogen in a single step; as the new bond forms and the old one breaks, the three other groups flip over to the other side, so the product has the inverted configuration.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "halo-stereochemistry.exam-racemic",
          question: "What is a racemic mixture?",
          modelAnswer: "An equimolar mixture of two enantiomers, which is optically inactive because their rotations cancel.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "halo-stereochemistry.exam-ar",
          question:
            "**Assertion (A):** Propan-2-ol is optically inactive.\n**Reason (R):** Propan-2-ol has a carbon atom bonded to four different groups.",
          options: ar(2, [
            "R is false: C-2 has two identical CH₃ groups.",
            "R is false.",
            "Correct. A is true because there is no chiral carbon; R is false.",
            "A is true.",
          ]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "halo-stereochemistry.exam-enantiomers",
          question: "What are enantiomers? How do their properties compare?",
          modelAnswer: "Enantiomers are stereoisomers that are non-superimposable mirror images of each other.\nThey have identical physical properties except that they rotate plane-polarised light by equal amounts in opposite directions.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "halo-stereochemistry.exam-outcome",
          question: "(+)-2-Bromobutane reacts with NaOH by SN2. The product is",
          options: [
            { text: "butan-2-ol with inverted configuration", correct: true, feedback: "Yes. SN2 always inverts." },
            { text: "racemic butan-2-ol", feedback: "That's SN1." },
            { text: "butan-2-ol with retained configuration", feedback: "Backside attack inverts it." },
            { text: "but-1-ene only", feedback: "Elimination needs different conditions (alcoholic KOH)." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Optically active", meaning: "Able to rotate the plane of plane-polarised light (dextrorotatory +, laevorotatory −)." },
        { term: "Chiral", meaning: "Not superimposable on its mirror image; usually has a carbon bonded to four different groups." },
        { term: "Enantiomers", meaning: "Non-superimposable mirror-image stereoisomers." },
        { term: "Racemic mixture", meaning: "Equal amounts of two enantiomers; optically inactive (dl or ±)." },
        { term: "Retention / inversion", meaning: "Configuration kept / reversed in the product." },
      ],
      points: [
        "Enantiomers have identical physical properties except the direction of rotation.",
        "SN2: inversion. SN1: racemisation (planar carbocation attacked from both faces).",
        "Butan-2-ol and 2-chlorobutane are chiral; propan-2-ol and 1-chlorobutane are not.",
      ],
      mistakes: ["A racemic mixture is optically inactive but made of chiral molecules.", "Check for two identical groups before calling a carbon chiral."],
      examTips: ["Name the four different groups when you identify a chiral carbon."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "halo-stereochemistry.p-ar-racemic",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** A racemic mixture rotates plane-polarised light.\n**Reason (R):** A racemic mixture contains equal amounts of two enantiomers.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: the rotations cancel."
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
          "feedback": "Correct. A is false because of R."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "halo-stereochemistry.p-chiral-c",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which compound contains a chiral carbon?",
      "options": [
        {
          "text": "Bromoethane",
          "feedback": "No carbon with four different groups."
        },
        {
          "text": "1-Bromobutane",
          "feedback": "C-1 has two H atoms."
        },
        {
          "text": "2-Bromobutane",
          "correct": true,
          "feedback": "C-2 has H, Br, CH₃ and C₂H₅."
        },
        {
          "text": "2-Bromopropane",
          "feedback": "Two CH₃ groups on C-2."
        }
      ]
    },
    {
      "id": "halo-stereochemistry.p-planar",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why does the SN1 hydrolysis of an optically active haloalkane give a racemic mixture?",
      "modelAnswer": "The carbocation formed in the slow step is sp² hybridised and planar, so it is achiral.\nThe nucleophile can attack it equally from either face, giving equal amounts of the two enantiomers, so the product is optically inactive."
    },
    {
      "id": "halo-stereochemistry.p-case-bromooctane",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Optically active (−)-2-bromooctane is treated separately (1) with concentrated aqueous NaOH in a solvent that favours SN2, and (2) with water in a solvent that favours SN1. The products are tested with a polarimeter.",
      "parts": [
        {
          "kind": "mcq",
          "id": "halo-stereochemistry.p-case-bromooctane-1",
          "question": "Product 1 is",
          "options": [
            {
              "text": "racemic octan-2-ol",
              "feedback": "That's SN1."
            },
            {
              "text": "(−)-octan-2-ol with retained configuration",
              "feedback": "SN2 inverts."
            },
            {
              "text": "oct-1-ene",
              "feedback": "Substitution, not elimination, here."
            },
            {
              "text": "(+)-octan-2-ol with inverted configuration",
              "correct": true,
              "feedback": "SN2: backside attack."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "halo-stereochemistry.p-case-bromooctane-2",
          "question": "Product 2 is",
          "options": [
            {
              "text": "(−)-2-bromooctane",
              "feedback": "It has reacted."
            },
            {
              "text": "racemic octan-2-ol, optically inactive",
              "correct": true,
              "feedback": "SN1 through a planar cation."
            },
            {
              "text": "octane",
              "feedback": "No reduction occurs."
            },
            {
              "text": "(+)-octan-2-ol only",
              "feedback": "SN1 gives both enantiomers."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "halo-stereochemistry.p-case-bromooctane-3",
          "question": "The carbon of a carbocation is",
          "options": [
            {
              "text": "sp³ and tetrahedral",
              "feedback": "That's the alkyl halide."
            },
            {
              "text": "chiral",
              "feedback": "A planar cation is achiral."
            },
            {
              "text": "sp² hybridised and planar",
              "correct": true,
              "feedback": "So both faces are open."
            },
            {
              "text": "sp and linear",
              "feedback": "It's trigonal planar."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "halo-stereochemistry.p-case-bromooctane-4",
          "question": "2-Bromooctane is optically active because",
          "options": [
            {
              "text": "it is a liquid",
              "feedback": "State is irrelevant."
            },
            {
              "text": "it contains bromine",
              "feedback": "1-Bromooctane is achiral."
            },
            {
              "text": "it has a long chain",
              "feedback": "Chain length alone doesn't create chirality."
            },
            {
              "text": "C-2 has four different groups",
              "correct": true,
              "feedback": "H, Br, CH₃ and C₆H₁₃."
            }
          ]
        }
      ]
    },
    {
      "id": "halo-stereochemistry.p-stereo-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Define optical activity, chirality, enantiomers, racemic mixture and racemisation. Explain why butan-2-ol is chiral but propan-2-ol is not.",
      "modelAnswer": "Optical activity is the ability of a compound to rotate the plane of plane-polarised light, clockwise (dextro, +) or anticlockwise (laevo, −).\nA chiral molecule is one that is not superimposable on its mirror image, usually because it has a carbon bonded to four different groups.\nEnantiomers are non-superimposable mirror-image isomers, and a racemic mixture is an equal mixture of two enantiomers, which is optically inactive.\nRacemisation is the conversion of one enantiomer into a racemic mixture.\nIn butan-2-ol, C-2 carries H, OH, CH₃ and C₂H₅, four different groups, so it is chiral; in propan-2-ol, C-2 carries two identical CH₃ groups, so it is achiral."
    },
    {
      "id": "halo-stereochemistry.p-retention",
      "kind": "written",
      "marks": 2,
      "level": "difficult",
      "question": "Distinguish between retention and inversion of configuration, and state which mechanism gives each.",
      "modelAnswer": "Retention means the product has the same spatial arrangement of groups around the chiral centre as the reactant; inversion means the arrangement is reversed.\nSN2 reactions give inversion (backside attack), while SN1 gives mostly racemisation, a mixture of retention and inversion."
    },
    {
      "id": "halo-stereochemistry.p-full-chiral",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "An optically active compound C₄H₉Br, A, gives an optically inactive alcohol B by SN1 hydrolysis, and an optically active alcohol C by SN2 hydrolysis. Identify A, explain the results, and explain why its isomer 1-bromobutane is optically inactive.",
      "modelAnswer": "C₄H₉Br is optically active only if it has a chiral carbon, so A is 2-bromobutane, CH₃CH(Br)CH₂CH₃, whose C-2 carries H, Br, CH₃ and C₂H₅.\nBy SN1, A ionises to a planar, achiral secondary carbocation, which water attacks equally from both faces.\nSo B is racemic butan-2-ol, which is optically inactive.\nBy SN2, the nucleophile attacks from the back in one step, so C is butan-2-ol with inverted configuration, which is optically active.\nIn 1-bromobutane, the C–Br carbon has two hydrogen atoms, so there is no chiral carbon and the molecule is superimposable on its mirror image."
    },
  ],
  // practice-bank:end
};
