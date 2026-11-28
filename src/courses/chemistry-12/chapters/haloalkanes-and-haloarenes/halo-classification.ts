import type { Topic } from "../../schema";
import { ar } from "../shared";

export const haloClassification: Topic = {
  id: "halo-classification",
  title: "Classification and naming",
  summary: "Replace a hydrogen of a hydrocarbon by a halogen and you get a haloalkane or haloarene. Where the halogen sits (which kind of carbon) decides how the compound behaves.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Chloroquine treats malaria, chloramphenicol treats typhoid, and halothane was once a common anaesthetic. All contain a carbon–halogen bond."],
      question: {
        kind: "mcq",
        id: "halo-classification.what",
        question: "What is a haloalkane?",
        options: [
          {
            text: "An alkane in which one or more hydrogen atoms are replaced by halogen atoms",
            correct: true,
            feedback: "Yes. R–X, where X is F, Cl, Br or I attached to an sp³ carbon.",
          },
          { text: "An alkene with a halogen added across the double bond only", feedback: "That's one way to make some of them, but the definition is about replacing H by X on an alkane." },
          { text: "A salt of a halogen, like NaCl", feedback: "Salts are ionic. Haloalkanes are covalent organic compounds." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "In a **haloalkane** (alkyl halide) the halogen is bonded to an **sp³** carbon of an alkyl group. In a **haloarene** (aryl halide) it is bonded to an **sp²** carbon of an aromatic ring, as in chlorobenzene, $\\ce{C6H5Cl}$.",
        "By number of halogen atoms: **mono-, di-, tri-** and **polyhalogen** compounds. Dihalides with both halogens on the same carbon are **geminal** (gem-dihalides, alkylidene halides), e.g. $\\ce{CH3CHCl2}$; on adjacent carbons, **vicinal** (vic-dihalides, alkylene dihalides), e.g. $\\ce{ClCH2CH2Cl}$.",
      ],
    },
    {
      type: "name-it",
      term: "Classification by the carbon holding the halogen",
      statement:
        "**sp³ C–X**: alkyl halides, classed as **primary (1°)**, **secondary (2°)** or **tertiary (3°)** by how many carbons are attached to the C–X carbon; **allylic halides** (X on the carbon next to a C=C, e.g. $\\ce{CH2=CHCH2Cl}$); **benzylic halides** (X on the carbon next to a benzene ring, e.g. $\\ce{C6H5CH2Cl}$). **sp² C–X**: **vinylic halides** (X on a C=C carbon, e.g. $\\ce{CH2=CHCl}$) and **aryl halides** (X on a ring carbon).",
    },
    {
      type: "predict",
      messages: ["$\\ce{(CH3)3CBr}$: the carbon holding Br is bonded to three CH₃ groups."],
      question: {
        kind: "mcq",
        id: "halo-classification.tertiary",
        question: "This is a",
        options: [
          { text: "tertiary (3°) alkyl halide", correct: true, feedback: "Yes. Three carbons attached to the C–Br carbon: 2-bromo-2-methylpropane." },
          { text: "primary alkyl halide", feedback: "A primary C–X carbon has only one other carbon attached." },
          { text: "vinylic halide", feedback: "There's no C=C; the carbon is sp³." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Naming.** Common names put the alkyl group before the halide: ethyl chloride, isopropyl bromide. In **IUPAC** names the halogen is a prefix (fluoro, chloro, bromo, iodo) on the parent alkane, numbered so the halogen gets the lowest locant: $\\ce{CH3CHBrCH3}$ is **2-bromopropane**; $\\ce{(CH3)3CCl}$ is **2-chloro-2-methylpropane**.",
        "Haloarenes: chlorobenzene; for disubstituted rings use 1,2- (ortho, o-), 1,3- (meta, m-) and 1,4- (para, p-): 1,4-dichlorobenzene is p-dichlorobenzene. $\\ce{CH2Cl2}$ is dichloromethane (methylene chloride), $\\ce{CHCl3}$ trichloromethane (chloroform), $\\ce{CCl4}$ tetrachloromethane.",
      ],
    },
    {
      type: "trap",
      messages: ["A student names $\\ce{CH2=CHCH2Br}$ as a vinylic halide because it contains a C=C bond."],
      question: {
        kind: "mcq",
        id: "halo-classification.allylic",
        question: "What is it really?",
        options: [
          {
            text: "An allylic halide: Br is on the sp³ carbon next to the C=C, not on the double-bond carbon",
            correct: true,
            feedback: "Yes. 3-Bromopropene. A vinylic halide has X directly on a C=C carbon, like CH₂=CHBr.",
          },
          { text: "A vinylic halide", feedback: "Count the carbons: Br is on C-3, which is sp³." },
          { text: "An aryl halide", feedback: "There's no aromatic ring." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write IUPAC names and classify: (a) $\\ce{CH3CH2CH(Cl)CH3}$, (b) $\\ce{(CH3)2CHCH2Br}$, (c) $\\ce{C6H5CH2Cl}$, (d) $\\ce{CH3CHBr2}$.",
      steps: [
        "(a) Four-carbon chain, Cl on C-2: **2-chlorobutane**, a secondary (2°) alkyl halide.",
        "(b) Longest chain of three carbons, Br on C-1, methyl on C-2: **1-bromo-2-methylpropane**, a primary (1°) alkyl halide.",
        "(c) Cl on the CH₂ attached to the ring: **(chloromethyl)benzene**, benzyl chloride, a benzylic halide.",
        "(d) Both Br on C-1: **1,1-dibromoethane**, a geminal dihalide.",
      ],
      answer: "2-chlorobutane (2°), 1-bromo-2-methylpropane (1°), (chloromethyl)benzene (benzylic), 1,1-dibromoethane (gem).",
    },
    {
      type: "explain-it",
      id: "halo-classification.explain",
      prompt: "Distinguish between haloalkanes and haloarenes, and explain the terms allylic, benzylic and vinylic halides with one example of each.",
      modelAnswer:
        "In haloalkanes the halogen is attached to an sp³-hybridised carbon of an alkyl group, as in CH₃CH₂Cl; in haloarenes it is attached to an sp²-hybridised carbon of an aromatic ring, as in chlorobenzene. In an allylic halide the halogen is on the sp³ carbon next to a carbon–carbon double bond, as in 3-chloropropene, CH₂=CHCH₂Cl. In a benzylic halide it is on the sp³ carbon next to a benzene ring, as in benzyl chloride, C₆H₅CH₂Cl. In a vinylic halide the halogen is attached directly to an sp² carbon of a C=C double bond, as in chloroethene, CH₂=CHCl.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "halo-classification.exam-name",
          question: "Write the IUPAC name of $\\ce{(CH3)2CHCH(Cl)CH3}$.",
          modelAnswer: "2-Chloro-3-methylbutane.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "halo-classification.exam-ar",
          question:
            "**Assertion (A):** Chloroethene is a vinylic halide.\n**Reason (R):** In chloroethene the chlorine atom is bonded to an sp²-hybridised carbon of a C=C double bond.",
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
          id: "halo-classification.exam-gem-vic",
          question: "Write the structures of the geminal and vicinal dibromides of ethane, and name them.",
          modelAnswer: "Geminal: CH₃CHBr₂, 1,1-dibromoethane (both Br on the same carbon).\nVicinal: BrCH₂CH₂Br, 1,2-dibromoethane (Br on adjacent carbons).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "halo-classification.exam-c4h9br",
          question: "How many structural isomers (alkyl bromides) have the formula C₄H₉Br?",
          options: [
            { text: "4", correct: true, feedback: "1-bromobutane, 2-bromobutane, 1-bromo-2-methylpropane, 2-bromo-2-methylpropane." },
            { text: "2", feedback: "There are two carbon skeletons, each with two positions." },
            { text: "3", feedback: "Count the branched chain too: two positions there as well." },
            { text: "5", feedback: "Only four distinct structures exist." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Haloalkane", meaning: "A compound in which a halogen is bonded to an sp³ carbon of an alkyl group (R–X)." },
        { term: "Haloarene", meaning: "A compound in which a halogen is bonded directly to an sp² carbon of an aromatic ring (Ar–X)." },
        { term: "Geminal / vicinal dihalide", meaning: "Both halogens on the same carbon / on adjacent carbons." },
      ],
      points: [
        "sp³ C–X: 1°, 2°, 3° alkyl halides; allylic (X next to C=C); benzylic (X next to ring).",
        "sp² C–X: vinylic (X on C=C carbon); aryl (X on ring carbon).",
        "IUPAC: halogen as prefix, lowest locant: 2-bromopropane, 2-chloro-2-methylpropane.",
        "CH₂Cl₂ dichloromethane; CHCl₃ trichloromethane (chloroform); CCl₄ tetrachloromethane.",
      ],
      mistakes: ["Allylic ≠ vinylic: check whether X is on the C=C carbon itself.", "Classify 1°/2°/3° by carbons attached to the C–X carbon."],
      examTips: ["For isomer questions, list every carbon skeleton, then every distinct position of X."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "halo-classification.p-allyl",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "$\\ce{CH2=CHCH2Cl}$ is an example of",
      "options": [
        {
          "text": "a benzylic halide",
          "feedback": "Benzylic means next to a benzene ring."
        },
        {
          "text": "an aryl halide",
          "feedback": "There's no aromatic ring."
        },
        {
          "text": "a vinylic halide",
          "feedback": "In a vinylic halide X is on the C=C carbon."
        },
        {
          "text": "an allylic halide",
          "correct": true,
          "feedback": "Cl is on the sp³ carbon next to C=C."
        }
      ]
    },
    {
      "id": "halo-classification.p-gem-vic",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are geminal and vicinal dihalides? Give one example of each.",
      "modelAnswer": "Geminal dihalides have both halogen atoms on the same carbon atom, e.g. CH₃CHCl₂ (1,1-dichloroethane).\nVicinal dihalides have the halogen atoms on adjacent carbon atoms, e.g. ClCH₂CH₂Cl (1,2-dichloroethane)."
    },
    {
      "id": "halo-classification.p-isomers-c5",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Write the structures and IUPAC names of three primary isomers of C₅H₁₁Cl.",
      "modelAnswer": "CH₃CH₂CH₂CH₂CH₂Cl: 1-chloropentane.\nClCH₂CH(CH₃)CH₂CH₃: 1-chloro-2-methylbutane.\nClCH₂CH₂CH(CH₃)₂: 1-chloro-3-methylbutane (also (CH₃)₃CCH₂Cl, 1-chloro-2,2-dimethylpropane)."
    },
    {
      "id": "halo-classification.p-c5h11cl",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How many structural isomers of C₅H₁₁Cl are there?",
      "options": [
        {
          "text": "6",
          "feedback": "Count all three skeletons."
        },
        {
          "text": "3",
          "feedback": "That's only the straight-chain isomers."
        },
        {
          "text": "10",
          "feedback": "Only eight are distinct."
        },
        {
          "text": "8",
          "correct": true,
          "feedback": "3 from pentane, 4 from 2-methylbutane, 1 from 2,2-dimethylpropane."
        }
      ]
    },
  ],
  // practice-bank:end
};
