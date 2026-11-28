import type { Topic } from "../../schema";
import { ar } from "../shared";

export const acidNaming: Topic = {
  id: "acid-naming",
  title: "Carboxylic acids: naming and structure",
  summary: "The –COOH group combines a carbonyl and a hydroxyl, but it behaves like neither: resonance makes it a group of its own, less reactive towards nucleophiles than aldehydes and far more acidic than alcohols.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Formic acid stings in ant bites (Latin *formica*, ant). Acetic acid is vinegar (Latin *acetum*). Butyric acid is the smell of rancid butter (Latin *butyrum*)."],
      question: {
        kind: "mcq",
        id: "acid-naming.common",
        question: "Where do many common names of carboxylic acids come from?",
        options: [
          {
            text: "The natural sources they were first found in",
            correct: true,
            feedback: "Yes. Their IUPAC names come from the parent alkane instead.",
          },
          { text: "Their pKa values", feedback: "The names are much older than pKa." },
          { text: "The number of oxygen atoms", feedback: "All have –COOH; names came from sources." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Carboxylic acids contain the **carboxyl group, –COOH**: a carbonyl attached to a hydroxyl. Aliphatic acids with long chains (C₁₂–C₁₈) are **fatty acids**, found as esters in natural fats.",
        "**IUPAC naming**: replace the final 'e' of the alkane with **'-oic acid'**, counting the –COOH carbon as C-1. CH₃COOH is ethanoic acid; CH₃CH₂COOH propanoic acid; (CH₃)₂CHCOOH 2-methylpropanoic acid. With more than one –COOH, keep the 'e': HOOC–CH₂–COOH is propanedioic acid (malonic acid); HOOC–COOH ethanedioic acid (oxalic acid).",
        "C₆H₅COOH is benzoic acid (benzenecarboxylic acid); HOOC–C₆H₄–COOH (1,2) is phthalic acid (benzene-1,2-dicarboxylic acid).",
      ],
    },
    {
      type: "name-it",
      term: "Structure of the carboxyl group",
      statement:
        "The carboxyl carbon is **sp²** hybridised, with bonds in one plane at about 120°. The –COOH group is planar and is stabilised by **resonance**: a lone pair on the –OH oxygen is delocalised onto the C=O. As a result the carboxyl carbon is **less electrophilic** than the carbonyl carbon of aldehydes and ketones, so carboxylic acids don't give typical carbonyl reactions (no 2,4-DNP, Tollens', or bisulphite adducts).",
    },
    {
      type: "predict",
      messages: ["CH₃CH(CH₃)CH₂COOH."],
      question: {
        kind: "mcq",
        id: "acid-naming.name",
        question: "Its IUPAC name is",
        options: [
          { text: "3-methylbutanoic acid", correct: true, feedback: "Yes. –COOH is C-1; methyl on C-3." },
          { text: "2-methylbutanoic acid", feedback: "Count from the –COOH carbon." },
          { text: "isopentanoic acid", feedback: "Use IUPAC numbering." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student expects ethanoic acid to form a 2,4-DNP derivative, since it contains C=O."],
      question: {
        kind: "mcq",
        id: "acid-naming.dnp",
        question: "Why doesn't it?",
        options: [
          {
            text: "Resonance with the –OH reduces the electrophilic character of the carboxyl carbon",
            correct: true,
            feedback: "Yes. The carboxyl group doesn't behave like a simple carbonyl.",
          },
          { text: "Ethanoic acid has no C=O", feedback: "It has one, but resonance changes its behaviour." },
          { text: "2,4-DNP only reacts with alcohols", feedback: "It reacts with aldehydes and ketones." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Give IUPAC names: (a) HCOOH; (b) CH₃CH₂CH₂COOH; (c) CH₃CH=CHCOOH; (d) HOOC(CH₂)₄COOH.",
      steps: [
        "(a) One carbon: methanoic acid (formic acid).",
        "(b) Four carbons: butanoic acid (butyric acid).",
        "(c) Four carbons, C=C at C-2: but-2-enoic acid.",
        "(d) Six carbons with two –COOH: hexanedioic acid (adipic acid).",
      ],
      answer: "Methanoic, butanoic, but-2-enoic and hexanedioic acid.",
    },
    {
      type: "explain-it",
      id: "acid-naming.explain",
      prompt: "Describe the structure of the carboxyl group and explain why carboxylic acids do not give the characteristic reactions of aldehydes and ketones.",
      modelAnswer:
        "In the carboxyl group the carbon is sp²-hybridised, so the carbon, the two oxygens and the attached carbon or hydrogen lie in one plane with bond angles of about 120°. A lone pair of electrons on the oxygen of the –OH group is delocalised onto the carbonyl group by resonance, so the carboxyl group is a resonance hybrid. This delocalisation reduces the positive character, and therefore the electrophilic character, of the carboxyl carbon compared with the carbonyl carbon of aldehydes and ketones. As a result, carboxylic acids do not undergo the typical nucleophilic addition reactions of carbonyl compounds, such as forming 2,4-DNP derivatives or bisulphite adducts.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "acid-naming.exam-oxalic",
          question: "Write the IUPAC name of oxalic acid.",
          modelAnswer: "Ethanedioic acid (HOOC–COOH).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "acid-naming.exam-ar",
          question:
            "**Assertion (A):** Carboxylic acids do not give the 2,4-DNP test.\n**Reason (R):** The carbonyl carbon of the carboxyl group is less electrophilic because of resonance.",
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
          id: "acid-naming.exam-common",
          question: "Give the common and IUPAC names of HCOOH and CH₃COOH.",
          modelAnswer: "HCOOH is formic acid, IUPAC methanoic acid.\nCH₃COOH is acetic acid, IUPAC ethanoic acid.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "acid-naming.exam-phthalic",
          question: "Phthalic acid is",
          options: [
            { text: "benzene-1,2-dicarboxylic acid", correct: true, feedback: "Two –COOH groups ortho to each other." },
            { text: "benzene-1,4-dicarboxylic acid", feedback: "That's terephthalic acid." },
            { text: "benzoic acid", feedback: "Only one –COOH." },
            { text: "hexanedioic acid", feedback: "That's adipic acid." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Carboxylic acid", meaning: "A compound containing the carboxyl group, –COOH." },
        { term: "Fatty acids", meaning: "Long-chain (C₁₂–C₁₈) aliphatic carboxylic acids, found as esters in fats." },
      ],
      points: [
        "IUPAC: alkan-oic acid; –COOH carbon is C-1; diacids keep 'e': propanedioic, ethanedioic.",
        "Common: formic (methanoic), acetic (ethanoic), butyric (butanoic), oxalic (ethanedioic), adipic (hexanedioic), phthalic (benzene-1,2-dicarboxylic).",
        "–COOH is planar, sp²; resonance makes its carbon less electrophilic: no 2,4-DNP, Tollens' or NaHSO₃ reactions.",
      ],
      mistakes: ["Don't treat –COOH as an ordinary carbonyl."],
      examTips: ["Number from the –COOH carbon."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "acid-naming.p-ar-dnp",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Carboxylic acids react with 2,4-DNP like aldehydes.\n**Reason (R):** Resonance reduces the electrophilic character of the carboxyl carbon.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false."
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
          "feedback": "Correct. A is false, and R is the reason."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "acid-naming.p-ar-planar",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "**Assertion (A):** The carboxyl group is planar.\n**Reason (R):** The carboxyl carbon is sp² hybridised.",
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
  ],
  // practice-bank:end
};
