import type { Topic } from "../../schema";

export const modalVerbs: Topic = {
  id: "modal-verbs",
  title: "Modal verbs",
  summary: "Must, might, should, could, can't: how sure you are, what's allowed and what's needed, plus should have and could have (never \"could of\").",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Your friend hasn't answered your messages all day.\n\"She must be busy.\" \"She might be busy.\" \"She can't be busy.\""],
      question: {
        kind: "mcq",
        id: "modal-verbs.hook",
        question: "Which sounds most certain that she's busy?",
        options: [
          { text: "She must be busy.", correct: true, feedback: "Yes. Must here means you're almost sure, from the evidence." },
          { text: "She might be busy.", feedback: "Might shows it's only possible." },
          { text: "She can't be busy.", feedback: "Can't means you're almost sure she isn't busy." },
        ],
      },
      after: ["One small word changes how sure you sound. That's what modal verbs do."],
    },
    {
      type: "name-it",
      term: "Modal verb",
      statement: "Modal verbs (can, could, may, might, must, shall, should, will, would) go before a main verb in its base form to show how certain, possible, allowed or necessary something is.",
    },
    {
      type: "chat",
      messages: [
        "**Certainty**, from most to least sure: will → must → should → may → might / could → can't (almost sure it's not).",
        "**Obligation and advice:** must and have to (necessary), should (good advice), don't have to (not necessary), mustn't (not allowed). \"You **don't have to** come\" and \"You **mustn't** come\" mean very different things.",
        "**Permission and ability:** can (allowed, or able), may (polite or formal permission), could (past ability, or a polite request: Could you help?).",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "modal-verbs.mustnt",
        question: "A sign at a pool: \"You ___ run near the water.\" (Running is forbidden.)",
        options: [
          { text: "mustn't", correct: true, feedback: "Yes. Mustn't means it isn't allowed." },
          { text: "don't have to", feedback: "That means it isn't necessary, as if running were optional." },
          { text: "might not", feedback: "That's about possibility, not rules." },
          { text: "shouldn't have", feedback: "That's about a past mistake." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "For the **past**, use modal + **have** + past participle: \"I **should have** left earlier\" (regret: I didn't). \"She **could have** won\" (it was possible, but she didn't). \"They **must have** forgotten\" (I'm sure they did).",
        "In speech, should have sounds like \"should've\", which is why people mistakenly write \"should **of**\". It's always **have**.",
      ],
    },
    {
      type: "trap",
      messages: ["Which is correct in written English?"],
      question: {
        kind: "mcq",
        id: "modal-verbs.could-of",
        question: "Choose one.",
        options: [
          { text: "We could have caught the earlier train.", correct: true, feedback: "Yes. Modal + have + past participle." },
          { text: "We could of caught the earlier train.", feedback: "\"Could of\" comes from the sound of could've. It's always could have." },
          { text: "We could have catched the earlier train.", feedback: "Catch is irregular: caught." },
          { text: "We could caught the earlier train.", feedback: "For the past, add have: could have caught." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Choose modals: \"You (necessary) wear a helmet. You (advice) check your brakes. You (not necessary) bring water: we'll provide it.\"",
      steps: [
        "Necessary: must (or have to). \"You must wear a helmet.\"",
        "Advice: should. \"You should check your brakes.\"",
        "Not necessary: don't have to (not mustn't, which would forbid it). \"You don't have to bring water.\"",
      ],
      answer: "You must wear a helmet. You should check your brakes. You don't have to bring water: we'll provide it.",
    },
    {
      type: "explain-it",
      id: "modal-verbs.teach",
      prompt: "Teach it: explain the difference between \"You mustn't tell her\" and \"You don't have to tell her\".",
      modelAnswer:
        "\"You mustn't tell her\" means telling her is not allowed: you are forbidden to do it. \"You don't have to tell her\" means it isn't necessary: you can choose whether to tell her or not. They look similar but mean very different things.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "modal-verbs.exam-fix",
          question: "Correct the sentence: \"You should of told me you would be late.\"",
          fields: [{ answers: ["You should have told me you would be late.", "You should've told me you would be late."], format: "sentence" }],
          explanation: "It's should have (should've), never should of.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "modal-verbs.exam-tap",
          question: "Tap the modal that shows the speaker is almost sure.",
          text: "The lights are off, so they [must] be out, although they might come back soon.",
          explanation: "Must (deduction from evidence) shows near-certainty; might shows only possibility.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "modal-verbs.exam-regret",
          question: "\"I should have revised more.\" What does the speaker mean?",
          options: [
            { text: "They didn't revise enough and regret it", correct: true, feedback: "Yes. Should have + participle expresses regret about the past." },
            { text: "They will revise more", feedback: "It's about the past, not the future." },
            { text: "They revised a lot", feedback: "The opposite: they wish they had revised more." },
            { text: "They weren't allowed to revise", feedback: "Should is about advice or regret, not permission." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Modal verb", meaning: "can, could, may, might, must, shall, should, will, would: + base verb, to show certainty, possibility, permission or obligation." }],
      points: [
        "Certainty: will > must > should > may > might/could; can't = almost sure it's not.",
        "must / have to = necessary; should = advice; don't have to = not necessary; mustn't = not allowed.",
        "Past: should have / could have / must have + past participle.",
      ],
      mistakes: ["Never write could of / should of / would of: could have.", "Don't add -s or to after a modal (she can swims, you must to go)."],
      examTips: ["In persuasive writing, must and should sound confident; might and could sound tentative. Choose deliberately."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "modal-verbs.p-must",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"You ___ wear a seatbelt. It's the law.\"",
      "options": [
        {
          "text": "don't have to",
          "feedback": "That means it's optional."
        },
        {
          "text": "must",
          "correct": true,
          "feedback": "Yes. Must shows it's necessary."
        },
        {
          "text": "could",
          "feedback": "Could suggests a possibility or option."
        },
        {
          "text": "might",
          "feedback": "Might is only possibility."
        }
      ]
    },
    {
      "id": "modal-verbs.p-dont-have-to",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"You don't have to bring lunch.\" What does it mean?",
      "options": [
        {
          "text": "Bringing lunch is optional",
          "correct": true,
          "feedback": "Yes. Don't have to = not necessary."
        },
        {
          "text": "You should bring lunch",
          "feedback": "Should gives advice to do it."
        },
        {
          "text": "You're not allowed to bring lunch",
          "feedback": "That would be mustn't."
        },
        {
          "text": "You brought lunch",
          "feedback": "It isn't about the past."
        }
      ]
    },
    {
      "id": "modal-verbs.p-tap-could-of",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that is wrong.",
      "text": "We could [of] won if we had trained harder.",
      "explanation": "It's could have won (could've), never could of.",
      "form": "tap"
    },
    {
      "id": "modal-verbs.p-sort-certainty",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "How sure is the speaker?",
      "columns": [
        "Almost certain",
        "Possible",
        "Almost certainly not"
      ],
      "rows": [
        {
          "label": "She must be home.",
          "answer": [
            0
          ]
        },
        {
          "label": "She might be home.",
          "answer": [
            1
          ]
        },
        {
          "label": "She can't be home.",
          "answer": [
            2
          ]
        },
        {
          "label": "She could be home.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Must = deduction (almost certain); might/could = possible; can't = almost certainly not.",
      "form": "table"
    },
    {
      "id": "modal-verbs.p-fix-should-have",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "Correct the sentence: \"I should of called you.\"",
      "fields": [
        {
          "answers": [
            "I should have called you."
          ],
          "format": "sentence"
        },
        {
          "answers": [
            "I should've called you."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Should have (should've), not should of.",
      "form": "fix"
    },
    {
      "id": "modal-verbs.p-fix-mustnt",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Rewrite with the right modal so it means \"not allowed\": \"You don't have to use phones in the exam.\"",
      "fields": [
        {
          "answers": [
            "You mustn't use phones in the exam."
          ],
          "format": "sentence"
        },
        {
          "answers": [
            "You must not use phones in the exam."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Not allowed = mustn't. Don't have to means it's only optional.",
      "form": "fix"
    },
    {
      "id": "modal-verbs.p-short-should-must",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain the difference between \"You should see a doctor\" and \"You must see a doctor\". [2]",
      "modelAnswer": "Should gives advice: it's a good idea, but the choice is yours.\nMust shows it's necessary or urgent: there's no real choice.",
      "form": "short"
    },
    {
      "id": "modal-verbs.p-write-rules",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write three rules for a school trip, using *must*, *should* and *don't have to* once each. [3]",
      "modelAnswer": "Uses must correctly for a rule that is necessary.\nUses should correctly for advice.\nUses don't have to correctly for something optional.",
      "form": "writing"
    },
    {
      "id": "modal-verbs.p-st-advice",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "Read the advice from a camping guide.\n\"You must tell someone where you're going. You should pack a torch. You don't have to bring a tent: shelters are provided. You mustn't light fires outside the marked areas.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "modal-verbs.p-st-advice-1",
          "question": "What does each modal show?",
          "columns": [
            "Necessary",
            "Advice",
            "Optional",
            "Not allowed"
          ],
          "rows": [
            {
              "label": "must tell",
              "answer": [
                0
              ]
            },
            {
              "label": "should pack",
              "answer": [
                1
              ]
            },
            {
              "label": "don't have to bring",
              "answer": [
                2
              ]
            },
            {
              "label": "mustn't light",
              "answer": [
                3
              ]
            }
          ],
          "explanation": "Must = necessary; should = advice; don't have to = optional; mustn't = not allowed.",
          "marks": 4
        },
        {
          "kind": "mcq",
          "id": "modal-verbs.p-st-advice-2",
          "question": "Why does the guide use *must* for telling someone where you're going?",
          "options": [
            {
              "text": "It isn't allowed",
              "feedback": "That's mustn't."
            },
            {
              "text": "It might happen",
              "feedback": "Must here is about obligation, not possibility."
            },
            {
              "text": "It's essential for safety",
              "correct": true,
              "feedback": "Yes. Must makes it a requirement, not a suggestion."
            },
            {
              "text": "It's a nice idea but optional",
              "feedback": "That would be should or could."
            }
          ]
        },
        {
          "kind": "written",
          "id": "modal-verbs.p-st-advice-3",
          "question": "Explain why the writer uses *don't have to* rather than *mustn't* for the tent.",
          "modelAnswer": "Don't have to means it isn't necessary, because shelters are provided.\nMustn't would mean tents are forbidden, which isn't what the writer means.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
