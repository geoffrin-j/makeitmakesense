import type { Topic } from "../../schema";
import { ar } from "../shared";

export const carbonylNaming: Topic = {
  id: "carbonyl-naming",
  title: "Naming and the carbonyl group",
  summary: "The C=O group is in vanilla, cinnamon, nail-polish remover and formalin. Where it sits in the chain decides whether the compound is an aldehyde or a ketone, and its polarity decides how it reacts.",
  minutes: 15,
  screens: [
    {
      type: "hook",
      messages: ["Vanillin (vanilla), cinnamaldehyde (cinnamon) and acetone (nail-polish remover) all contain a C=O group."],
      question: {
        kind: "mcq",
        id: "carbonyl-naming.ald-ket",
        question: "What distinguishes an aldehyde from a ketone?",
        options: [
          {
            text: "In an aldehyde the C=O carbon carries at least one hydrogen; in a ketone it is bonded to two carbon groups",
            correct: true,
            feedback: "Yes. Aldehyde –CHO (always at the end of a chain); ketone C–CO–C (inside a chain).",
          },
          { text: "Aldehydes have two C=O groups", feedback: "One C=O each; the difference is what's attached to it." },
          { text: "Ketones contain no oxygen", feedback: "Both contain the carbonyl oxygen." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Compounds with C=O are **carbonyl compounds**. In **aldehydes** the carbonyl carbon is bonded to a hydrogen and an alkyl or aryl group (or two H in methanal). In **ketones** it is bonded to two alkyl or aryl groups, the same (simple ketones) or different (mixed ketones).",
        "**Common names**: aldehydes take names from the corresponding acids: formaldehyde (from formic acid), acetaldehyde, propionaldehyde, butyraldehyde. Positions on the chain are marked α, β, γ from the carbon next to C=O. Ketones are named by their alkyl groups plus 'ketone': dimethyl ketone (acetone), ethyl methyl ketone.",
      ],
    },
    {
      type: "name-it",
      term: "IUPAC names",
      statement:
        "**Aldehydes**: replace the final 'e' of the alkane with **'-al'**; the –CHO carbon is C-1: CH₃CHO is ethanal; (CH₃)₂CHCHO is 2-methylpropanal. Ring compounds use **-carbaldehyde**: C₆H₅CHO is benzenecarbaldehyde (benzaldehyde). **Ketones**: replace 'e' with **'-one'**, numbering to give the C=O the lowest number: CH₃COCH₃ is propanone; CH₃COCH₂CH₃ is butanone. C₆H₅COCH₃ is 1-phenylethanone (acetophenone); C₆H₅COC₆H₅ is diphenylmethanone (benzophenone).",
    },
    {
      type: "chat",
      messages: [
        "**Structure.** The carbonyl carbon is **sp²** hybridised, forming three σ bonds in a plane at about 120°; its unhybridised p orbital overlaps with a p orbital of oxygen to form the **π bond**. Oxygen also carries two lone pairs.",
        "Oxygen is more electronegative, so the C=O bond is **polar**: carbon is an **electrophilic** (Lewis acid) centre and oxygen a **nucleophilic** (Lewis base) centre. This polarity explains carbonyl compounds' reactions (nucleophiles attack carbon) and their sizeable dipole moments.",
      ],
    },
    {
      type: "predict",
      messages: ["CH₃CH₂COCH₂CH₃."],
      question: {
        kind: "mcq",
        id: "carbonyl-naming.pentanone",
        question: "Its IUPAC name is",
        options: [
          { text: "pentan-3-one", correct: true, feedback: "Yes. Five carbons, C=O at C-3." },
          { text: "pentan-2-one", feedback: "That's CH₃COCH₂CH₂CH₃." },
          { text: "pentanal", feedback: "An aldehyde would have –CHO at the end." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student names CH₃CH(CH₃)CH₂CHO as 2-methylbutanal, numbering from the methyl end."],
      question: {
        kind: "mcq",
        id: "carbonyl-naming.numbering",
        question: "What is the correct name?",
        options: [
          { text: "3-Methylbutanal: the –CHO carbon is always C-1", correct: true, feedback: "Yes. Number from the aldehyde carbon." },
          { text: "2-Methylbutanal", feedback: "That would put the methyl on the carbon next to –CHO." },
          { text: "Isopentanal", feedback: "Use IUPAC numbering from the –CHO carbon." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Give IUPAC names: (a) CH₃CH₂CHO; (b) (CH₃)₂CHCOCH₃; (c) C₆H₅CH₂CHO; (d) CH₃CH=CHCHO.",
      steps: [
        "(a) Three carbons, aldehyde: **propanal**.",
        "(b) Four-carbon chain with C=O at C-2 and methyl at C-3: **3-methylbutan-2-one**.",
        "(c) Ethanal chain with a phenyl group on C-2: **2-phenylethanal**.",
        "(d) Four carbons, C=C at C-2, aldehyde: **but-2-enal**.",
      ],
      answer: "Propanal; 3-methylbutan-2-one; 2-phenylethanal; but-2-enal.",
    },
    {
      type: "explain-it",
      id: "carbonyl-naming.explain",
      prompt: "Describe the structure of the carbonyl group and explain why the carbonyl carbon is attacked by nucleophiles.",
      modelAnswer:
        "The carbonyl carbon is sp²-hybridised: it forms three σ bonds lying in one plane at about 120° to each other, one of them to oxygen. The unhybridised p orbital on carbon overlaps sideways with a p orbital on oxygen to form a π bond, so the C=O group is a double bond with oxygen also carrying two lone pairs. Since oxygen is more electronegative than carbon, the electrons of the double bond are pulled towards oxygen, making the bond polar, with carbon partly positive and oxygen partly negative. The electron-deficient carbonyl carbon is therefore an electrophilic centre that is attacked by nucleophiles, while the oxygen acts as a nucleophilic (Lewis basic) centre.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "carbonyl-naming.exam-acetophenone",
          question: "Write the IUPAC name of acetophenone.",
          modelAnswer: "1-Phenylethanone (C₆H₅COCH₃).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "carbonyl-naming.exam-ar",
          question:
            "**Assertion (A):** The carbonyl carbon is an electrophilic centre.\n**Reason (R):** The C=O bond is polarised because oxygen is more electronegative than carbon.",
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
          id: "carbonyl-naming.exam-common",
          question: "Give the common and IUPAC names of CH₃COCH₃ and HCHO.",
          modelAnswer: "CH₃COCH₃ is acetone (dimethyl ketone), IUPAC name propanone.\nHCHO is formaldehyde, IUPAC name methanal.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "carbonyl-naming.exam-hyb",
          question: "The bond angles around the carbonyl carbon are about",
          options: [
            { text: "120°", correct: true, feedback: "sp², trigonal planar." },
            { text: "109.5°", feedback: "That's sp³." },
            { text: "180°", feedback: "That's sp." },
            { text: "90°", feedback: "No." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Aldehyde", meaning: "A compound with –CHO: the carbonyl carbon bonded to at least one hydrogen." },
        { term: "Ketone", meaning: "A compound with the carbonyl carbon bonded to two alkyl or aryl groups." },
      ],
      points: [
        "IUPAC: aldehydes -al (C-1 is –CHO); ketones -one (lowest locant); ring aldehydes -carbaldehyde.",
        "Common: formaldehyde (methanal), acetaldehyde (ethanal), acetone (propanone), acetophenone (1-phenylethanone), benzophenone (diphenylmethanone).",
        "Carbonyl carbon sp², trigonal planar, ~120°; σ + π bond to O; O has two lone pairs.",
        "C=O is polar: C electrophilic (Lewis acid), O nucleophilic (Lewis base).",
      ],
      mistakes: ["Number aldehydes from the –CHO carbon."],
      examTips: ["Name the longest chain containing the C=O carbon."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "carbonyl-naming.p-propanone",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The IUPAC name of acetone is",
      "options": [
        {
          "text": "dimethyl ether",
          "feedback": "That's an ether."
        },
        {
          "text": "propanone",
          "correct": true,
          "feedback": "CH₃COCH₃."
        },
        {
          "text": "propanal",
          "feedback": "That's CH₃CH₂CHO."
        },
        {
          "text": "ethanone",
          "feedback": "A ketone needs at least three carbons."
        }
      ]
    },
    {
      "id": "carbonyl-naming.p-ald-ket",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Distinguish between aldehydes and ketones structurally, with an example of each.",
      "modelAnswer": "In an aldehyde the carbonyl carbon is bonded to at least one hydrogen atom (–CHO), e.g. ethanal, CH₃CHO.\nIn a ketone the carbonyl carbon is bonded to two alkyl or aryl groups, e.g. propanone, CH₃COCH₃."
    },
    {
      "id": "carbonyl-naming.p-names",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Give IUPAC names: (a) CH₃CH(CH₃)CH₂CHO; (b) CH₃COCH₂CH(CH₃)₂; (c) C₆H₅COC₆H₅.",
      "modelAnswer": "(a) 3-Methylbutanal.\n(b) 4-Methylpentan-2-one.\n(c) Diphenylmethanone (benzophenone)."
    },
    {
      "id": "carbonyl-naming.p-structure-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Describe the structure and polarity of the carbonyl group. How do they explain (a) the reactions of aldehydes and ketones with nucleophiles, (b) their boiling points, (c) their solubility in water?",
      "modelAnswer": "The carbonyl carbon is sp² hybridised, forming three σ bonds in a plane at about 120°, and a π bond with oxygen by sideways overlap of p orbitals.\nOxygen is more electronegative, so the C=O bond is polar, with carbon partly positive (electrophilic) and oxygen partly negative.\n(a) Nucleophiles attack the electrophilic carbon, giving nucleophilic addition reactions.\n(b) Dipole–dipole attractions between C=O groups give boiling points higher than hydrocarbons and ethers but lower than alcohols, which hydrogen bond.\n(c) The carbonyl oxygen accepts hydrogen bonds from water, so lower members are soluble, but solubility falls as the chain grows."
    },
  ],
  // practice-bank:end
};
