import type { Topic } from "../../schema";
import { ar } from "../shared";

export const phenolPreparation: Topic = {
  id: "phenol-preparation",
  title: "Preparing phenols",
  summary: "Phenol was first extracted from coal tar. Today most of it comes from cumene, a process that also makes acetone as a bonus.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Phenol (carbolic acid) was first isolated in the early nineteenth century from coal tar. Industry now makes millions of tonnes a year for plastics like Bakelite."],
      question: {
        kind: "mcq",
        id: "phenol-preparation.industry",
        question: "Which hydrocarbon is the main industrial starting material for phenol?",
        options: [
          {
            text: "Cumene (isopropylbenzene)",
            correct: true,
            feedback: "Yes. Air oxidation and acid treatment give phenol and acetone.",
          },
          { text: "Methane", feedback: "Phenol needs a benzene ring." },
          { text: "Ethene", feedback: "No ring there either." },
        ],
      },
    },
    // REVIEW: the book gives 300 atm in Chapter 6 and 320 atm in Chapter 7 for this step; "about 300 atm" is used in both chapters here.
    {
      type: "chat",
      messages: [
        "**1. From haloarenes.** Chlorobenzene is fused with NaOH at **623 K and high pressure (about 300 atm)**, giving sodium phenoxide; acidification gives phenol. (Remember how unreactive haloarenes are.)",
        "**2. From benzenesulphonic acid.** Benzene is sulphonated with oleum; the benzenesulphonic acid is fused with **molten NaOH**, giving sodium phenoxide, then acid gives phenol.",
        "**3. From diazonium salts.** A diazonium salt (from aniline, NaNO₂ and HCl at 273–278 K) is **warmed with water** or treated with dilute acid: it hydrolyses to phenol, releasing N₂.",
      ],
    },
    {
      type: "name-it",
      term: "Phenol from cumene",
      statement:
        "**Cumene** (isopropylbenzene) is oxidised by **air** to **cumene hydroperoxide**, $\\ce{C6H5C(CH3)2OOH}$, which is then treated with **dilute acid** to give **phenol** and **acetone** (propanone). Acetone, a valuable by-product, is obtained in large quantities by this method.",
    },
    {
      type: "predict",
      messages: ["Benzenediazonium chloride solution is warmed gently."],
      question: {
        kind: "mcq",
        id: "phenol-preparation.diazo",
        question: "What forms?",
        options: [
          { text: "Phenol, with nitrogen gas released", correct: true, feedback: "$\\ce{C6H5N2+Cl- + H2O -> C6H5OH + N2 + HCl}$." },
          { text: "Aniline", feedback: "That's the starting amine; warming gives phenol." },
          { text: "Chlorobenzene", feedback: "That needs Cu₂Cl₂ (Sandmeyer)." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student writes: \"In the cumene process, cumene is reduced to phenol.\""],
      question: {
        kind: "mcq",
        id: "phenol-preparation.oxidised",
        question: "What's wrong?",
        options: [
          {
            text: "Cumene is oxidised by air to a hydroperoxide, which acid then cleaves into phenol and acetone",
            correct: true,
            feedback: "Yes. It's an oxidation followed by acid-catalysed rearrangement.",
          },
          { text: "Nothing", feedback: "It's an oxidation, not a reduction." },
          { text: "The product is benzene", feedback: "The products are phenol and acetone." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write the steps to make phenol from (a) benzene via benzenesulphonic acid, (b) aniline.",
      steps: [
        "(a) $\\ce{C6H6 ->[oleum] C6H5SO3H}$; fusing $\\ce{C6H5SO3H}$ with NaOH gives $\\ce{C6H5ONa}$; acidify: $\\ce{C6H5ONa ->[H+] C6H5OH}$.",
        "(b) Diazotise: $\\ce{C6H5NH2 + NaNO2 + HCl ->[273–278 K] C6H5N2+Cl-}$.",
        "Then warm with water: $\\ce{C6H5N2+Cl- + H2O -> C6H5OH + N2 + HCl}$.",
      ],
      answer: "(a) Sulphonate, fuse with NaOH, acidify. (b) Diazotise at 0–5 °C, then warm with water.",
    },
    {
      type: "explain-it",
      id: "phenol-preparation.explain",
      prompt: "Describe the industrial preparation of phenol from cumene, and one other method of preparing phenol.",
      modelAnswer:
        "Cumene (isopropylbenzene) is oxidised by air to cumene hydroperoxide, C₆H₅C(CH₃)₂OOH. On treatment with dilute acid, the hydroperoxide is converted into phenol and acetone; acetone is obtained in large quantities as a useful by-product. Another method is from diazonium salts: aniline is diazotised with sodium nitrite and hydrochloric acid at 273–278 K to give benzenediazonium chloride, which, on warming with water, is hydrolysed to phenol with the release of nitrogen gas.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "phenol-preparation.exam-byproduct",
          question: "Name the by-product of the manufacture of phenol from cumene.",
          modelAnswer: "Acetone (propanone).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "phenol-preparation.exam-ar",
          question:
            "**Assertion (A):** Chlorobenzene is converted into phenol only under drastic conditions (623 K, about 300 atm).\n**Reason (R):** The C–Cl bond in chlorobenzene has partial double-bond character.",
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
          id: "phenol-preparation.exam-cumene",
          question: "Write the two steps in the preparation of phenol from cumene.",
          modelAnswer: "Cumene is oxidised by air (O₂) to cumene hydroperoxide, C₆H₅C(CH₃)₂OOH.\nThe hydroperoxide is treated with dilute acid to give phenol and acetone.",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "phenol-preparation.exam-oleum",
          question: "Benzene is converted to phenol via benzenesulphonic acid. The step after sulphonation is",
          options: [
            { text: "fusion with sodium hydroxide", correct: true, feedback: "Then acidification." },
            { text: "treatment with Cu₂Cl₂", feedback: "That's for diazonium salts." },
            { text: "reduction with LiAlH₄", feedback: "Not used here." },
            { text: "hydrolysis with steam alone", feedback: "Fusion with NaOH is needed." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      points: [
        "From chlorobenzene: NaOH at 623 K, about 300 atm, then H⁺.",
        "From benzenesulphonic acid: oleum, then fuse with NaOH, then H⁺.",
        "From diazonium salts: warm with water or dilute acid (N₂ released).",
        "From cumene: air → cumene hydroperoxide; dilute acid → phenol + acetone (industrial method).",
      ],
      mistakes: ["The cumene process is an oxidation."],
      examTips: ["Always mention acidification as the last step from sodium phenoxide."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "phenol-preparation.p-cumene",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Describe the preparation of phenol from cumene. What is the by-product?",
      "modelAnswer": "Cumene (isopropylbenzene) is oxidised by air to cumene hydroperoxide.\nThe hydroperoxide is treated with dilute acid, which converts it into phenol.\nAcetone (propanone) is formed as a by-product in large amounts."
    },
    {
      "id": "phenol-preparation.p-ar-phenol-hcl",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "**Assertion (A):** Phenol can be made by heating chlorobenzene with aqueous NaOH at room temperature.\n**Reason (R):** The C–Cl bond in chlorobenzene has partial double-bond character.",
      "options": [
        {
          "text": "Both A and R are true, and R is the correct explanation of A.",
          "feedback": "A is false: it needs 623 K and high pressure."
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
          "feedback": "Correct. A is false, because of R."
        }
      ],
      "form": "assertion-reason"
    },
    {
      "id": "phenol-preparation.p-three-ways",
      "kind": "written",
      "marks": 3,
      "level": "average",
      "question": "Give three laboratory or industrial methods of preparing phenol, naming the starting material and key reagent for each.",
      "modelAnswer": "From chlorobenzene: fusion with NaOH at 623 K and high pressure, then acidification.\nFrom benzenesulphonic acid: fusion with molten NaOH, then acidification.\nFrom benzenediazonium chloride: warming with water (or from cumene: air oxidation, then dilute acid)."
    },
    {
      "id": "phenol-preparation.p-phenol-prep-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Describe four methods of preparing phenol, with equations or conditions, and explain why the cumene process is preferred industrially.",
      "modelAnswer": "From chlorobenzene: fuse with NaOH at 623 K and high pressure to give sodium phenoxide, then acidify.\nFrom benzenesulphonic acid (made with oleum): fuse with molten NaOH, then acidify.\nFrom diazonium salts: warm benzenediazonium chloride with water, C₆H₅N₂⁺Cl⁻ + H₂O → C₆H₅OH + N₂ + HCl.\nFrom cumene: oxidise with air to cumene hydroperoxide, then treat with dilute acid to give phenol and acetone.\nThe cumene process uses cheap raw materials (cumene from benzene and propene, and air) under mild conditions, and gives valuable acetone as a by-product."
    },
  ],
  // practice-bank:end
};
