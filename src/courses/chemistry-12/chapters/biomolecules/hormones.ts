import type { Topic } from "../../schema";
import { ar } from "../shared";

export const hormones: Topic = {
  id: "hormones",
  title: "Hormones",
  summary: "Chemical messengers poured straight into the blood: insulin and glucagon balance blood sugar, adrenaline readies you for action, thyroxine sets the pace of metabolism.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["After a meal, blood glucose rises, and within minutes it's brought back to normal. Between meals it's kept from falling too low."],
      question: {
        kind: "mcq",
        id: "hormones.balance",
        question: "Which pair of hormones does this?",
        options: [
          {
            text: "Insulin lowers blood glucose; glucagon raises it",
            correct: true,
            feedback: "Yes. Together they keep blood glucose within narrow limits.",
          },
          { text: "Thyroxine and adrenaline", feedback: "They have other roles." },
          { text: "Oestrogen and testosterone", feedback: "Those are sex hormones." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Hormones",
      statement:
        "**Hormones** are molecules that act as **intercellular messengers**. They are produced by **endocrine glands** and poured **directly into the bloodstream**, which carries them to their site of action. By chemical nature, some are **steroids** (oestrogens and androgens), some are **polypeptides** (insulin, endorphins), and some are **amino acid derivatives** (epinephrine and norepinephrine, thyroxine).",
    },
    {
      type: "chat",
      messages: [
        "Hormones keep the body's activities in balance. **Insulin** is released when blood glucose rises rapidly; **glucagon** tends to increase blood glucose. **Epinephrine (adrenaline) and norepinephrine** mediate responses to external stimuli. **Growth hormones and sex hormones** control growth and development.",
        "**Thyroxine**, made in the thyroid gland, is an **iodinated derivative of the amino acid tyrosine**. Too little thyroxine causes **hypothyroidism** (lethargy, obesity); too much causes **hyperthyroidism**. Low iodine in the diet can cause **goitre** (enlarged thyroid); iodised salt prevents it.",
        "Steroid hormones from the adrenal cortex: **glucocorticoids** control carbohydrate metabolism and moderate inflammation and stress; **mineralocorticoids** control kidney excretion of water and salt. Sex hormones (from the gonads) control secondary sexual characteristics.",
      ],
    },
    {
      type: "predict",
      messages: ["A person's thyroid gland makes too little hormone because their diet lacks iodine."],
      question: {
        kind: "mcq",
        id: "hormones.iodine",
        question: "Why does iodine matter?",
        options: [
          { text: "Thyroxine is an iodinated derivative of tyrosine", correct: true, feedback: "No iodine, no thyroxine: goitre can result." },
          { text: "Iodine is part of insulin", feedback: "Insulin is a polypeptide without iodine." },
          { text: "Iodine is a vitamin", feedback: "It's a mineral needed to make thyroxine." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student says: \"All hormones are proteins.\""],
      question: {
        kind: "mcq",
        id: "hormones.types",
        question: "What's wrong?",
        options: [
          {
            text: "Only some are polypeptides (insulin); others are steroids (oestrogen) or amino acid derivatives (adrenaline, thyroxine)",
            correct: true,
            feedback: "Yes. Hormones belong to several chemical classes.",
          },
          { text: "Nothing", feedback: "Steroid hormones aren't proteins." },
          { text: "All hormones are steroids", feedback: "Insulin is a polypeptide." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Classify each hormone by chemical nature and give its role: insulin, oestrogen, epinephrine, thyroxine, glucagon.",
      steps: [
        "Insulin: polypeptide; lowers blood glucose.",
        "Oestrogen: steroid; female sex hormone, development and secondary sexual characteristics.",
        "Epinephrine: amino acid derivative; responses to external stimuli.",
        "Thyroxine: amino acid derivative (iodinated tyrosine); controls metabolism. Glucagon: polypeptide; raises blood glucose.",
      ],
      answer: "Polypeptides: insulin, glucagon. Steroid: oestrogen. Amino acid derivatives: epinephrine, thyroxine.",
    },
    {
      type: "explain-it",
      id: "hormones.explain",
      prompt: "What are hormones? Classify them by chemical nature with examples, and explain how insulin and glucagon regulate blood glucose.",
      modelAnswer:
        "Hormones are molecules that act as intercellular messengers; they are produced by endocrine glands and released directly into the bloodstream, which carries them to their site of action. Chemically, some are steroids, such as oestrogens and androgens; some are polypeptides, such as insulin and endorphins; and some are amino acid derivatives, such as epinephrine, norepinephrine and thyroxine. Insulin is released in response to a rapid rise in blood glucose and lowers it, while glucagon tends to increase the blood glucose level. Acting together, the two hormones keep the blood glucose level within narrow limits.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "1-mark",
          kind: "written",
          id: "hormones.exam-thyroxine",
          question: "Thyroxine is a derivative of which amino acid?",
          modelAnswer: "Tyrosine (thyroxine is an iodinated derivative of it).",
        },
        {
          format: "assertion-reason",
          kind: "mcq",
          id: "hormones.exam-ar",
          question:
            "**Assertion (A):** Hormones act at sites far from where they are produced.\n**Reason (R):** Hormones are poured directly into the bloodstream, which carries them through the body.",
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
          id: "hormones.exam-classes",
          question: "Give one example each of a steroid hormone and a polypeptide hormone.",
          modelAnswer: "Steroid hormone: oestrogen (or testosterone, an androgen).\nPolypeptide hormone: insulin (or endorphins).",
        },
        {
          format: "challenge",
          kind: "mcq",
          id: "hormones.exam-goitre",
          question: "Goitre is linked to a shortage of",
          options: [
            { text: "iodine, needed for thyroxine", correct: true, feedback: "Iodised salt prevents it." },
            { text: "insulin", feedback: "That's diabetes." },
            { text: "vitamin D", feedback: "That's rickets." },
            { text: "glucagon", feedback: "No." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Hormones", meaning: "Intercellular messengers produced by endocrine glands and released directly into the blood." }],
      points: [
        "Steroids: oestrogens, androgens (also glucocorticoids, mineralocorticoids). Polypeptides: insulin, endorphins, glucagon. Amino acid derivatives: epinephrine, norepinephrine, thyroxine.",
        "Insulin lowers, glucagon raises blood glucose; together they keep it within narrow limits.",
        "Epinephrine/norepinephrine: responses to external stimuli. Growth and sex hormones: growth and development.",
        "Thyroxine: iodinated tyrosine; low level → hypothyroidism; iodine deficiency → goitre.",
      ],
      mistakes: ["Not all hormones are proteins."],
      examTips: ["Classify each hormone by chemical nature before describing its role."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "hormones.p-insulin",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Insulin is chemically a",
      "options": [
        {
          "text": "carbohydrate",
          "feedback": "No."
        },
        {
          "text": "steroid",
          "feedback": "Oestrogen is a steroid."
        },
        {
          "text": "polypeptide",
          "correct": true,
          "feedback": "51 amino acids."
        },
        {
          "text": "vitamin",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "hormones.p-hormones-def",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are hormones? Give one example of a steroid hormone.",
      "modelAnswer": "Hormones are intercellular messengers produced by endocrine glands and released directly into the blood.\nOestrogen (or testosterone) is a steroid hormone."
    },
    {
      "id": "hormones.p-case-glucose",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "After lunch, a student's blood glucose rises, and within an hour it returns to normal. Before dinner it does not fall too low.",
      "parts": [
        {
          "kind": "mcq",
          "id": "hormones.p-case-glucose-1",
          "question": "The hormone that lowers blood glucose is",
          "options": [
            {
              "text": "insulin",
              "correct": true,
              "feedback": "Released when glucose rises."
            },
            {
              "text": "adrenaline",
              "feedback": "Stimuli response."
            },
            {
              "text": "glucagon",
              "feedback": "Raises it."
            },
            {
              "text": "thyroxine",
              "feedback": "Metabolism."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hormones.p-case-glucose-2",
          "question": "The hormone that raises blood glucose is",
          "options": [
            {
              "text": "insulin",
              "feedback": "Lowers it."
            },
            {
              "text": "glucagon",
              "correct": true,
              "feedback": "Opposes insulin."
            },
            {
              "text": "thyroxine",
              "feedback": "No."
            },
            {
              "text": "oestrogen",
              "feedback": "Sex hormone."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hormones.p-case-glucose-3",
          "question": "Hormones reach their targets through",
          "options": [
            {
              "text": "the lungs",
              "feedback": "No."
            },
            {
              "text": "the gut",
              "feedback": "No."
            },
            {
              "text": "the bloodstream",
              "correct": true,
              "feedback": "Endocrine glands release them into blood."
            },
            {
              "text": "nerves",
              "feedback": "That's nervous signalling."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hormones.p-case-glucose-4",
          "question": "Insulin is a",
          "options": [
            {
              "text": "steroid",
              "feedback": "No."
            },
            {
              "text": "polypeptide",
              "correct": true,
              "feedback": "51 amino acids."
            },
            {
              "text": "amino acid derivative",
              "feedback": "That's adrenaline."
            },
            {
              "text": "vitamin",
              "feedback": "No."
            }
          ]
        }
      ]
    },
    {
      "id": "hormones.p-thyroxine",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is thyroxine? What happens if the diet lacks iodine?",
      "modelAnswer": "Thyroxine is a hormone made in the thyroid gland; it is an iodinated derivative of the amino acid tyrosine.\nIf the diet lacks iodine, too little thyroxine is made and the thyroid gland enlarges (goitre); iodised salt prevents this."
    },
    {
      "id": "hormones.p-case-types",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Hormones fall into chemical classes. Consider: oestrogen, insulin, adrenaline (epinephrine), thyroxine, glucagon.",
      "parts": [
        {
          "kind": "mcq",
          "id": "hormones.p-case-types-1",
          "question": "A steroid hormone among these is",
          "options": [
            {
              "text": "adrenaline",
              "feedback": "Amino acid derivative."
            },
            {
              "text": "oestrogen",
              "correct": true,
              "feedback": "Steroid."
            },
            {
              "text": "insulin",
              "feedback": "Polypeptide."
            },
            {
              "text": "thyroxine",
              "feedback": "Amino acid derivative."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hormones.p-case-types-2",
          "question": "Two polypeptide hormones are",
          "options": [
            {
              "text": "oestrogen and insulin",
              "feedback": "Oestrogen is a steroid."
            },
            {
              "text": "adrenaline and thyroxine",
              "feedback": "Amino acid derivatives."
            },
            {
              "text": "insulin and glucagon",
              "correct": true,
              "feedback": "Both peptides."
            },
            {
              "text": "oestrogen and thyroxine",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hormones.p-case-types-3",
          "question": "Adrenaline helps the body",
          "options": [
            {
              "text": "make vitamins",
              "feedback": "No."
            },
            {
              "text": "digest proteins",
              "feedback": "No."
            },
            {
              "text": "respond to external stimuli",
              "correct": true,
              "feedback": "Fight-or-flight."
            },
            {
              "text": "store glycogen",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "mcq",
          "id": "hormones.p-case-types-4",
          "question": "Thyroxine contains",
          "options": [
            {
              "text": "no nitrogen",
              "feedback": "It has nitrogen."
            },
            {
              "text": "sulphur only",
              "feedback": "No."
            },
            {
              "text": "iron",
              "feedback": "No."
            },
            {
              "text": "iodine",
              "correct": true,
              "feedback": "Iodinated tyrosine."
            }
          ]
        }
      ]
    },
    {
      "id": "hormones.p-hormones-full",
      "kind": "written",
      "marks": 5,
      "level": "average",
      "question": "Classify hormones by chemical nature with examples and explain the functions of insulin, glucagon, adrenaline and thyroxine.",
      "modelAnswer": "Some hormones are steroids (oestrogens, androgens), some polypeptides (insulin, endorphins) and some amino acid derivatives (epinephrine, thyroxine).\nInsulin is released when blood glucose rises and lowers it.\nGlucagon tends to increase blood glucose; together the two keep it within narrow limits.\nAdrenaline (epinephrine) and norepinephrine mediate responses to external stimuli.\nThyroxine, an iodinated derivative of tyrosine, controls metabolism; too little causes hypothyroidism, and iodine shortage causes goitre."
    },
    {
      "id": "hormones.p-goitre",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the link between iodine in the diet, thyroxine and goitre, and how this is prevented.",
      "modelAnswer": "Thyroxine is an iodinated derivative of tyrosine made in the thyroid gland, so iodine is needed to make it.\nWith too little iodine, too little thyroxine is made (hypothyroidism) and the thyroid gland enlarges, a condition called goitre.\nIt is prevented by adding sodium iodide to table salt (iodised salt)."
    },
    {
      "id": "hormones.p-messenger-full",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Explain how hormones act as chemical messengers and compare them with vitamins and enzymes.",
      "modelAnswer": "Hormones are produced by endocrine glands and released directly into the blood, which carries them to target cells where they act.\nThey regulate body activities, e.g. insulin and glucagon keep blood glucose within narrow limits.\nVitamins are organic compounds obtained mainly from the diet in small amounts; the body can't make most of them.\nEnzymes are catalysts, mostly globular proteins, that speed up specific reactions by lowering activation energy.\nHormones are made in the body and act as signals, enzymes act as catalysts, and vitamins act as essential dietary factors."
    },
  ],
  // practice-bank:end
};
