import type { Topic } from "../../schema";

export const agreement: Topic = {
  id: "agreement",
  title: "Subject–verb agreement",
  summary: "She walks, they walk: matching the verb to its subject, even when other words get in the way (the box of apples is), with and/or, everyone and each.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["\"The box of chocolates are on the table.\""],
      question: {
        kind: "mcq",
        id: "agreement.hook",
        question: "Is the verb right?",
        options: [
          { text: "No: it should be is, because the subject is the box", correct: true, feedback: "Yes. What's on the table? The box (one). Of chocolates just describes it, so the verb is singular: is." },
          { text: "Yes: chocolates is plural, so are", feedback: "Chocolates is closest to the verb, but it isn't the subject. One box is on the table." },
          { text: "Either is fine", feedback: "The verb must agree with the real subject: the box." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Subject–verb agreement",
      statement: "A verb must agree with its subject: a singular subject takes a singular verb (she walks, the box is) and a plural subject takes a plural verb (they walk, the boxes are).",
    },
    {
      type: "chat",
      messages: [
        "In the present tense, the verb adds -s for he, she, it or one thing: \"The dog **barks**\" but \"The dogs **bark**.\" With be: I **am**, he/she/it **is**, we/you/they **are**; past: was / were.",
        "The trick is finding the real subject (Lesson 2.1). Ignore phrases in between: \"The **list** of names **is** long.\" \"One of my friends **lives** in Lima.\" (One lives.)",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "agreement.one-of",
        question: "\"One of the windows ___ broken.\"",
        options: [
          { text: "is", correct: true, feedback: "Yes. The subject is one, so the verb is singular." },
          { text: "are", feedback: "Windows is plural, but the subject is one (of the windows)." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**And** joins subjects into a plural: \"Sam **and** Priya **are** late.\"",
        "With **or** / **nor**, the verb agrees with the nearer subject: \"Either my sisters or my brother **is** coming.\" \"Either my brother or my sisters **are** coming.\"",
        "**Everyone, everybody, someone, nobody, each** and **every** are singular: \"Everyone **has** a ticket.\" \"Each of the players **has** a shirt.\"",
        "Collective nouns (team, family, class) are usually singular; British English also allows plural when you mean the members: \"The team **is** winning\" / \"The team **are** arguing among themselves.\" Pick one and stay consistent.",
      ],
    },
    {
      type: "trap",
      messages: ["\"Everyone in the classes ___ their own laptop.\""],
      question: {
        kind: "mcq",
        id: "agreement.everyone",
        question: "Which verb?",
        options: [
          { text: "has", correct: true, feedback: "Yes. Everyone is singular, even though it means many people, and the phrase in the classes doesn't change that." },
          { text: "have", feedback: "Everyone feels plural, but grammatically it takes a singular verb: everyone has." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Choose the verbs: \"The noise of the engines (was/were) deafening, but neither the pilot nor the passengers (was/were) worried.\"",
      steps: [
        "Subject of the first verb: the noise (of the engines is a phrase): singular, was.",
        "Neither … nor: agree with the nearer subject, the passengers: plural, were.",
      ],
      answer: "The noise of the engines was deafening, but neither the pilot nor the passengers were worried.",
    },
    {
      type: "explain-it",
      id: "agreement.teach",
      prompt: "Teach it: why is it \"The price of the tickets is high\" and not \"are high\"?",
      modelAnswer:
        "The verb agrees with the subject, not with the nearest noun. The subject is the price, which is singular; of the tickets is just a phrase describing it. So the verb is singular: is. To check, remove the phrase: \"The price is high.\"",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "agreement.exam-fix",
          question: "Correct the verb: \"The results of the survey shows that most students walk to school.\"",
          fields: [{ answers: ["The results of the survey show that most students walk to school."], format: "sentence" }],
          explanation: "The subject is the results (plural), so show.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "agreement.exam-tap",
          question: "Tap the two verbs that don't agree with their subjects.",
          text: "Each of the runners [were] given a medal, and the list of winners [were] read out at the end.",
          explanation: "Each (singular) was given; the list (singular) was read out. The of-phrases don't change the subject.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "agreement.exam-or",
          question: "\"Either the teachers or the head ___ the prizes.\"",
          options: [
            { text: "presents", correct: true, feedback: "Yes. With or, agree with the nearer subject: the head (singular)." },
            { text: "present", feedback: "With either … or, the verb agrees with the nearer subject, the head." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Agreement", meaning: "A singular subject takes a singular verb; a plural subject takes a plural verb." }],
      points: [
        "Find the real subject; ignore phrases between it and the verb (the box of apples is).",
        "One of … takes a singular verb (one of my friends lives).",
        "And → plural. Or / nor → agree with the nearer subject.",
        "Everyone, everybody, someone, nobody, each, every → singular.",
        "Collective nouns: usually singular; British English allows plural for the members. Be consistent.",
      ],
      mistakes: ["Don't agree with the nearest noun (the list of names are).", "Don't use a plural verb after everyone or each."],
      examTips: ["Agreement slips cost accuracy marks: when proofreading, find each subject and check its verb."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "agreement.p-dogs",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The dogs barks at night.",
          "feedback": "Dogs is plural, so bark without -s."
        },
        {
          "text": "The dogs is barking at night.",
          "feedback": "Plural subject: are barking."
        },
        {
          "text": "The dog bark at night.",
          "feedback": "One dog takes barks."
        },
        {
          "text": "The dogs bark at night.",
          "correct": true,
          "feedback": "Yes. Plural subject, plural verb (no -s)."
        }
      ]
    },
    {
      "id": "agreement.p-list",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"The list of instructions ___ very long.\"",
      "options": [
        {
          "text": "are",
          "feedback": "Instructions is plural, but it isn't the subject: the list is."
        },
        {
          "text": "is",
          "correct": true,
          "feedback": "Yes. The subject is the list (singular)."
        }
      ]
    },
    {
      "id": "agreement.p-neither",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"Neither the coach nor the players ___ happy with the result.\"",
      "options": [
        {
          "text": "were",
          "correct": true,
          "feedback": "Yes. With nor, agree with the nearer subject: the players (plural)."
        },
        {
          "text": "is",
          "feedback": "The sentence is in the past, and the nearer subject is plural."
        },
        {
          "text": "was",
          "feedback": "Agree with the nearer subject, the players: were."
        }
      ]
    },
    {
      "id": "agreement.p-tap-agree",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the verb that doesn't agree with its subject.",
      "text": "My brother [play] football every Saturday.",
      "explanation": "My brother (he) plays.",
      "form": "tap"
    },
    {
      "id": "agreement.p-tap-each",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two verbs that don't agree with their subjects.",
      "text": "Everyone in the band [have] a solo, and each of the songs [are] under three minutes.",
      "explanation": "Everyone has; each of the songs is.",
      "form": "tap"
    },
    {
      "id": "agreement.p-fix-she",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "Correct the verb: \"She don't like spicy food.\"",
      "fields": [
        {
          "answers": [
            "She doesn't like spicy food."
          ],
          "format": "sentence"
        },
        {
          "answers": [
            "She does not like spicy food."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "She (third person) takes does: she doesn't.",
      "form": "fix"
    },
    {
      "id": "agreement.p-fix-agreement",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Correct the two agreement mistakes: \"The quality of the photos are poor, and nobody want to use them.\"",
      "fields": [
        {
          "answers": [
            "The quality of the photos is poor, and nobody wants to use them."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "The quality is; nobody (singular) wants.",
      "form": "fix"
    },
    {
      "id": "agreement.p-short-box",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "\"The box of old letters were found in the attic.\" Explain the mistake and correct it. [3]",
      "modelAnswer": "The verb should agree with the subject, the box, which is singular.\nOf old letters is a phrase describing the box, so it doesn't change the verb.\nCorrect version: The box of old letters was found in the attic.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
