import type { Topic } from "../../schema";
import { ar } from "../shared";

export const iupacNomenclature: Topic = {
  id: "iupac-nomenclature",
  title: "IUPAC nomenclature of organic compounds",
  summary: "'Wood spirit', 'methyl alcohol' and 'methanol' are one compound. IUPAC gives every structure exactly one name.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: [
        "Methanol was once called 'wood spirit' because it was made by heating wood. Common names like this tell you its history, not its structure.",
      ],
      question: {
        kind: "mcq",
        id: "iupac-nomenclature.why",
        question: "What's the main advantage of IUPAC names?",
        options: [
          {
            text: "From the name you can draw the exact structure, and each structure has one name",
            correct: true,
            feedback: "Yes. With millions of organic compounds, that's essential.",
          },
          { text: "They're shorter than common names", feedback: "Often they're longer. Their value is that they describe the structure exactly." },
          { text: "They honour the discoverer", feedback: "That's how some common names arose. IUPAC names describe structure." },
        ],
      },
    },
    {
      type: "name-it",
      term: "IUPAC name structure",
      statement:
        "**Prefix(es)** (substituents, with locants, in alphabetical order) + **word root** (number of carbons in the main chain: meth 1, eth 2, prop 3, but 4, pent 5, hex 6, hept 7, oct 8) + **primary suffix** (-ane, -ene, -yne) + **secondary suffix** (principal functional group: -ol, -al, -one, -oic acid, …). Choose the longest chain containing the principal group and number it to give the lowest locants.",
    },
    {
      type: "predict",
      messages: ["$\\ce{CH3-CH(CH3)-CH2-CH3}$: a four-carbon chain with a methyl on one carbon."],
      question: {
        kind: "mcq",
        id: "iupac-nomenclature.methylbutane",
        question: "What's its IUPAC name?",
        options: [
          { text: "2-Methylbutane", correct: true, feedback: "Yes. Number from the end nearer the branch." },
          { text: "3-Methylbutane", feedback: "Number from the other end to give the branch the lowest locant: 2." },
          { text: "Pentane", feedback: "Pentane is the straight five-carbon chain. This one is branched." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Examples: $\\ce{CH3CH2CH2OH}$ propan-1-ol; $\\ce{CH3CH(OH)CH3}$ propan-2-ol; $\\ce{CH3CH2CHO}$ propanal; $\\ce{CH3COCH3}$ propanone; $\\ce{CH3CH2COOH}$ propanoic acid.",
        "When there are several groups, one is the **principal** functional group (suffix) and the rest become prefixes. Priority: –COOH > –SO₃H > –COOR > –COCl > –CONH₂ > –CN > –CHO > >C=O > –OH > –NH₂ > C=C > C≡C. Halo (–X), nitro (–NO₂) and alkoxy (–OR) are always prefixes.",
      ],
    },
    {
      type: "trap",
      messages: ["$\\ce{HO-CH2-CH2-COOH}$."],
      question: {
        kind: "mcq",
        id: "iupac-nomenclature.priority",
        question: "What's its IUPAC name?",
        options: [
          { text: "3-Hydroxypropanoic acid", correct: true, feedback: "Yes. –COOH outranks –OH, so the acid is the suffix and C1; –OH becomes 'hydroxy' at C3." },
          { text: "3-Carboxypropan-1-ol", feedback: "–COOH has higher priority than –OH, so it gets the suffix." },
          { text: "1-Hydroxypropanoic acid", feedback: "The acid carbon is C1, so the –OH is on C3." },
        ],
      },
      after: ["Substituted benzenes: positions 1,2 = **ortho (o-)**, 1,3 = **meta (m-)**, 1,4 = **para (p-)**. So 1,2-dichlorobenzene is o-dichlorobenzene."],
    },
    {
      type: "worked",
      problem: "Name (a) $\\ce{CH3-CH(CH3)-}$$\\ce{CH2-CH(CH3)-CH3}$ and (b) $\\ce{CH2=CH-CH2-OH}$.",
      steps: [
        "(a) Longest chain: 5 carbons → pentane. Methyl groups on C2 and C4 (from either end, so the locants are the same).",
        "Two identical substituents → 'di', with both locants: **2,4-dimethylpentane**.",
        "(b) Main chain 3 carbons with a C=C and an –OH. –OH is the principal group (suffix -ol) and gets the lowest number: C1. The double bond then starts at C2.",
        "Name: prop + **2-en** + **1-ol** → **prop-2-en-1-ol**.",
      ],
      answer: "(a) 2,4-Dimethylpentane; (b) prop-2-en-1-ol (allyl alcohol).",
    },
    {
      type: "explain-it",
      id: "iupac-nomenclature.explain-steps",
      prompt: "Describe the steps for naming a branched alkane by IUPAC rules.",
      modelAnswer:
        "(1) Find the longest continuous carbon chain; its length gives the word root. (2) Number the chain from the end that gives the substituents the lowest locants. (3) Name each substituent (methyl, ethyl…) with its locant; use di-, tri- for repeated groups. (4) Arrange substituent prefixes alphabetically, then add the root and the suffix -ane.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "iupac-nomenclature.exam-propanol",
          question: "Give the IUPAC name of $\\ce{CH3CH(OH)CH3}$.",
          modelAnswer: "Propan-2-ol.",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "iupac-nomenclature.exam-ar-butene",
          question:
            "**Assertion (A):** $\\ce{CH3-CH=CH-CH3}$ is named but-2-ene.\n**Reason (R):** The chain is numbered so that the double bond gets the lowest possible locant.",
          options: ar(0, ["Correct.", "R explains A.", "R is true.", "A is true."]),
        },
        {
          format: "short-answer",
          kind: "written",
          id: "iupac-nomenclature.exam-names",
          question: "Name: (a) $\\ce{CH3CH2CH(CH3)CH2CH3}$ (b) $\\ce{CH3COCH2CH3}$ (c) $\\ce{CH3CH2CH2CHO}$.",
          modelAnswer: "(a) 3-Methylpentane. (b) Butan-2-one. (c) Butanal.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "iupac-nomenclature.exam-dimethyl",
          question: "The IUPAC name of $\\ce{(CH3)3C-CH2-CH3}$ is:",
          options: [
            { text: "2,2-Dimethylbutane", correct: true, feedback: "Yes. Longest chain: 4 C; two methyls on C2." },
            { text: "2-Methylpentane", feedback: "The longest chain is 4 carbons, with two methyls on the same carbon." },
            { text: "3,3-Dimethylbutane", feedback: "Number from the end nearer the branches: 2,2." },
            { text: "Hexane", feedback: "Hexane is unbranched. This molecule is highly branched." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Word root", meaning: "Indicates the number of carbons in the main chain (meth-, eth-, prop-, but-, pent-, …)." },
        { term: "Locant", meaning: "Number showing the position of a substituent or functional group on the chain." },
        { term: "Principal functional group", meaning: "Highest-priority group; named as the suffix." },
      ],
      points: [
        "Name = prefixes + root + primary suffix (-ane/-ene/-yne) + secondary suffix.",
        "Lowest locants; alphabetical prefixes (ignore di-, tri- when alphabetising).",
        "Suffixes: -ol (alcohol), -al (aldehyde), -one (ketone), -oic acid, -oate (ester), -amine, -nitrile.",
        "Priority: –COOH > –SO₃H > –COOR > –COCl > –CONH₂ > –CN > –CHO > >C=O > –OH > –NH₂ > C=C > C≡C.",
        "Always prefixes: halo, nitro, alkoxy.",
        "Benzene positions: ortho 1,2; meta 1,3; para 1,4.",
      ],
      mistakes: [
        "Don't number to give the substituent rather than the functional group the lowest locant.",
        "Don't forget alphabetical order of prefixes (ethyl before methyl).",
        "Don't count 'di', 'tri' in alphabetical ordering.",
      ],
      examTips: [
        "Write locants with hyphens and commas: 2,2-dimethylbutane; propan-2-ol.",
        "For aldehydes and acids, the functional carbon is always C1 (no locant needed).",
      ],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "iupac-nomenclature.p-propanol",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The IUPAC name of $\\ce{CH3CH2CH2OH}$ is",
      "options": [
        {
          "text": "1-propanone",
          "feedback": "There's no C=O."
        },
        {
          "text": "propan-1-ol",
          "correct": true,
          "feedback": "Three carbons, OH on carbon 1."
        },
        {
          "text": "propan-2-ol",
          "feedback": "That has OH on the middle carbon."
        },
        {
          "text": "propanal",
          "feedback": "That's an aldehyde."
        }
      ]
    },
    {
      "id": "iupac-nomenclature.p-ar-propanal",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "**Assertion (A):** The IUPAC name of $\\ce{CH3CH2CHO}$ is propanal.\n**Reason (R):** The carbon of the –CHO group is counted as part of the main chain.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "correct": true,
          "feedback": "Correct: three carbons including the CHO carbon."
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
      "id": "iupac-nomenclature.p-two-names",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Write the IUPAC names of (i) $\\ce{CH3CH(CH3)CH3}$ and (ii) $\\ce{CH3CH2COCH3}$.",
      "modelAnswer": "(i) The longest chain has three carbons with a methyl group on carbon 2, so the name is 2-methylpropane.\n(ii) The chain has four carbons with the C=O on carbon 2, so the name is butan-2-one."
    },
    {
      "id": "iupac-nomenclature.p-case-rules",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "To name an alkane: find the longest continuous chain of carbon atoms, number it so that the substituents get the lowest numbers, and name each substituent with its position number. Prefixes are listed in alphabetical order.",
      "parts": [
        {
          "kind": "mcq",
          "id": "iupac-nomenclature.p-case-rules-1",
          "question": "The longest chain in $\\ce{CH3CH2CH(CH3)CH3}$ has",
          "options": [
            {
              "text": "5 carbons",
              "feedback": "The methyl is a branch."
            },
            {
              "text": "2 carbons",
              "feedback": "There's a four-carbon chain."
            },
            {
              "text": "3 carbons",
              "feedback": "Look for the longest chain."
            },
            {
              "text": "4 carbons",
              "correct": true,
              "feedback": "CH₃–CH₂–CH–CH₃ with a methyl branch."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "iupac-nomenclature.p-case-rules-2",
          "question": "Its IUPAC name is",
          "options": [
            {
              "text": "3-methylbutane",
              "feedback": "Number to give the lowest locant."
            },
            {
              "text": "pentane",
              "feedback": "The chain is branched."
            },
            {
              "text": "2-methylbutane",
              "correct": true,
              "feedback": "Methyl on carbon 2 of a four-carbon chain."
            },
            {
              "text": "isopentane-2",
              "feedback": "Use the IUPAC rules."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "iupac-nomenclature.p-case-rules-3",
          "question": "In naming, ethyl is written before methyl because",
          "options": [
            {
              "text": "ethyl has a lower locant",
              "feedback": "It's alphabetical."
            },
            {
              "text": "substituents are listed alphabetically",
              "correct": true,
              "feedback": "e comes before m."
            },
            {
              "text": "ethyl is larger",
              "feedback": "Size doesn't decide the order."
            },
            {
              "text": "methyl is always last",
              "feedback": "The order is alphabetical."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "iupac-nomenclature.p-case-rules-4",
          "question": "The name for $\\ce{CH3CH(CH3)CH(CH3)CH3}$ is",
          "options": [
            {
              "text": "2-methylpentane",
              "feedback": "The longest chain has four carbons."
            },
            {
              "text": "2,2-dimethylbutane",
              "feedback": "The methyls are on different carbons."
            },
            {
              "text": "dimethylbutane",
              "feedback": "Locants are needed."
            },
            {
              "text": "2,3-dimethylbutane",
              "correct": true,
              "feedback": "Two methyls on carbons 2 and 3."
            }
          ]
        }
      ]
    },
    {
      "id": "iupac-nomenclature.p-five-easy",
      "kind": "written",
      "marks": 5,
      "level": "easy",
      "question": "Write the IUPAC names of: (a) $\\ce{CH3CH2CH2CH2Cl}$, (b) $\\ce{CH3CH=CHCH3}$, (c) $\\ce{CH3CH2COOH}$, (d) $\\ce{(CH3)3COH}$, (e) $\\ce{HC#CCH2CH3}$.",
      "modelAnswer": "(a) A four-carbon chain with chlorine on carbon 1, so the compound is named 1-chlorobutane.\n(b) A four-carbon chain with a double bond starting at carbon 2, so the compound is named but-2-ene.\n(c) A three-carbon acid in which the COOH carbon is carbon 1, so the compound is named propanoic acid.\n(d) A three-carbon chain with a methyl group and OH both on carbon 2, so the compound is named 2-methylpropan-2-ol.\n(e) A four-carbon chain with a triple bond starting at carbon 1, so the compound is named but-1-yne."
    },
    {
      "id": "iupac-nomenclature.p-3-methylpentane",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The IUPAC name of $\\ce{CH3CH2CH(CH3)CH2CH3}$ is",
      "options": [
        {
          "text": "3-methylbutane",
          "feedback": "The main chain has five carbons."
        },
        {
          "text": "2-ethylbutane",
          "feedback": "The longest chain has five carbons."
        },
        {
          "text": "hexane",
          "feedback": "It's branched."
        },
        {
          "text": "3-methylpentane",
          "correct": true,
          "feedback": "Five-carbon chain, methyl on carbon 3."
        }
      ]
    },
    {
      "id": "iupac-nomenclature.p-three-avg",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Write the IUPAC names of (i) $\\ce{CH2=CHCH2OH}$, (ii) $\\ce{CH3CHClCH2CH3}$ and (iii) $\\ce{CH3CH2CH(CH3)COOH}$.",
      "modelAnswer": "(i) A three-carbon chain with OH on carbon 1 and a double bond from carbon 2, so the name is prop-2-en-1-ol.\n(ii) A four-carbon chain with chlorine on carbon 2, so the name is 2-chlorobutane.\n(iii) A four-carbon acid, counting the COOH carbon as carbon 1, with a methyl on carbon 2, so the name is 2-methylbutanoic acid."
    },
    {
      "id": "iupac-nomenclature.p-five-avg",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Write the IUPAC names of: (a) $\\ce{CH3CH(OH)CH2COOH}$, (b) $\\ce{CH2=CHCHO}$, (c) $\\ce{CH3COCH2COOH}$, (d) $\\ce{ClCH2CH2CH2Br}$, (e) $\\ce{HOCH2CH2OH}$.",
      "modelAnswer": "(a) The acid group decides the name; the OH on carbon 3 becomes a prefix, so the compound is 3-hydroxybutanoic acid.\n(b) A three-carbon aldehyde with a double bond from carbon 2, so the compound is named prop-2-enal.\n(c) The acid is the main group and the ketone on carbon 3 becomes the prefix oxo, so the compound is 3-oxobutanoic acid.\n(d) Both ends tie at 1 and 3, so the alphabetically first prefix gets the lower number: 1-bromo-3-chloropropane.\n(e) A two-carbon chain with an OH group on each carbon, so the compound is ethane-1,2-diol."
    },
    {
      "id": "iupac-nomenclature.p-case-priority",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "When a compound has more than one functional group, the highest-priority group (for example, –COOH > –CHO > C=O > –OH > –NH₂) gives the suffix and the others are written as prefixes (hydroxy, oxo, amino). The chain is numbered to give the suffix group the lowest number.",
      "parts": [
        {
          "kind": "mcq",
          "id": "iupac-nomenclature.p-case-priority-1",
          "question": "In $\\ce{HOCH2CH2CHO}$, the suffix comes from",
          "options": [
            {
              "text": "neither",
              "feedback": "The aldehyde does."
            },
            {
              "text": "the –CHO group",
              "correct": true,
              "feedback": "Aldehyde ranks above alcohol."
            },
            {
              "text": "both",
              "feedback": "Only one gives the suffix."
            },
            {
              "text": "the –OH group",
              "feedback": "–OH is lower priority."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "iupac-nomenclature.p-case-priority-2",
          "question": "Its IUPAC name is",
          "options": [
            {
              "text": "propan-1-ol-3-al",
              "feedback": "Use a prefix for OH."
            },
            {
              "text": "3-formylpropan-1-ol",
              "feedback": "The aldehyde gives the suffix."
            },
            {
              "text": "1-hydroxypropanal",
              "feedback": "Numbering starts at the CHO carbon."
            },
            {
              "text": "3-hydroxypropanal",
              "correct": true,
              "feedback": "CHO carbon is 1, OH on carbon 3."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "iupac-nomenclature.p-case-priority-3",
          "question": "The name of $\\ce{H2NCH2COOH}$ is",
          "options": [
            {
              "text": "1-aminoethanoic acid",
              "feedback": "Carbon 1 is the COOH carbon."
            },
            {
              "text": "2-aminoethanoic acid",
              "correct": true,
              "feedback": "COOH carbon is 1, amino on carbon 2."
            },
            {
              "text": "2-carboxyethanamine",
              "feedback": "The acid gives the suffix."
            },
            {
              "text": "aminomethanoic acid",
              "feedback": "There are two carbons."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "iupac-nomenclature.p-case-priority-4",
          "question": "In $\\ce{CH3COCH2CHO}$, the ketone is shown as",
          "options": [
            {
              "text": "the prefix keto",
              "feedback": "IUPAC uses oxo."
            },
            {
              "text": "nothing",
              "feedback": "It's shown as oxo."
            },
            {
              "text": "the prefix oxo",
              "correct": true,
              "feedback": "3-oxobutanal."
            },
            {
              "text": "the suffix -one",
              "feedback": "The aldehyde gives the suffix."
            }
          ]
        }
      ]
    },
    {
      "id": "iupac-nomenclature.p-five-hard",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write the IUPAC names of: (a) $\\ce{CH3CH2CH(C2H5)CH2CH3}$, (b) $\\ce{CH2=CHCH=CH2}$, (c) $\\ce{CH3C#CCH(CH3)2}$, (d) $\\ce{CH3CH(NH2)CH3}$, (e) $\\ce{CH3CH2OCH3}$.",
      "modelAnswer": "(a) The longest chain has five carbons with an ethyl group on carbon 3, so the compound is named 3-ethylpentane.\n(b) A four-carbon chain with double bonds starting at carbons 1 and 3, so the compound is named buta-1,3-diene.\n(c) Numbering from the end nearer the triple bond gives a triple bond at carbon 2 and a methyl at carbon 4: 4-methylpent-2-yne.\n(d) A three-carbon chain with the amino group on carbon 2, so the compound is named propan-2-amine.\n(e) The larger group is ethane and the smaller becomes methoxy, so the ether is named methoxyethane."
    },
  ],
  // practice-bank:end
};
