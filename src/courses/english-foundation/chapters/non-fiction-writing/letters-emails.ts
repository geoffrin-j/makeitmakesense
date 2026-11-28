import type { Topic } from "../../schema";

export const lettersEmails: Topic = {
  id: "letters-emails",
  title: "Letters and emails",
  summary: "Writing formal and informal letters and emails: greetings and sign-offs, a clear purpose up front, one point per paragraph, and the right tone for the reader.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A formal complaint email begins: \"Hey there!! So basically your bus was late AGAIN lol.\""],
      question: {
        kind: "mcq",
        id: "letters-emails.hook",
        question: "Why will this probably be ignored?",
        options: [
          { text: "The tone is far too casual for a formal complaint, so it isn't taken seriously", correct: true, feedback: "Yes. A clear, polite, formal complaint is much more likely to get results." },
          { text: "Emails can't complain", feedback: "They can, if they're written well." },
          { text: "It's too long", feedback: "It's the tone, not the length." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Formal letter or email",
      statement: "A formal letter or email has a formal greeting, states its purpose in the first paragraph, gives one point per paragraph, says what action is wanted, and ends with a formal sign-off. Informal ones to friends are chattier.",
    },
    {
      type: "chat",
      messages: [
        "**Formal structure:**\nDear Mr Okoro, / Dear Sir or Madam,\n¶1 why you're writing (\"I am writing to complain about…\")\n¶2–3 details and reasons, one point each\n¶4 what you want to happen (\"I would be grateful if…\")\nYours sincerely, (name known) / Yours faithfully, (name not known), then your full name.",
        "**Informal:** Hi Sam, / Dear Gran, → chatty tone, questions, contractions → Love, / See you soon, / Best wishes.",
        "**Emails** add a clear subject line (\"Complaint about bus service, 12 May\").",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "letters-emails.opening",
        question: "Which is the best first sentence for a formal letter of complaint?",
        options: [
          { text: "I am writing to complain about the delivery I received on 3 March.", correct: true, feedback: "Yes. It states the purpose clearly and formally." },
          { text: "You won't believe what happened!", feedback: "Too informal and vague." },
          { text: "How are you today?", feedback: "Small talk doesn't suit a complaint." },
          { text: "This letter is a letter.", feedback: "Says nothing." },
        ],
      },
    },
    {
      type: "visual",
      visual: "register-dial",
      caption: "See how the same request changes from informal to formal: your letter's tone should match its reader.",
    },
    {
      type: "trap",
      messages: ["A formal letter ends: \"Write back soon, Yours sincerely, Kofi xx\"."],
      question: {
        kind: "mcq",
        id: "letters-emails.signoff",
        question: "What's wrong?",
        options: [
          { text: "Mixed tone: \"Write back soon\" and kisses are informal in a formal letter", correct: true, feedback: "Yes. Formal: \"I look forward to hearing from you. Yours sincerely, Kofi Mensah.\"" },
          { text: "Yours sincerely is wrong for every letter", feedback: "It's right for a named recipient." },
          { text: "Nothing", feedback: "The tone slips." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Plan a formal email to a sports centre asking to book the hall for a school charity event.",
      steps: [
        "Subject line: Booking enquiry: school charity event, 20 June.",
        "¶1 purpose: I am writing to ask whether the main hall is available on 20 June.",
        "¶2 details: the event, the number of guests, the times. ¶3 questions: cost, equipment. ¶4 action: I would be grateful for a reply by 1 June.",
        "Sign-off: Yours sincerely (if named) or Yours faithfully (if not).",
      ],
      answer: "Subject → purpose → details → questions → requested action → formal sign-off.",
    },
    {
      type: "explain-it",
      id: "letters-emails.teach",
      prompt: "Teach it: describe the structure of a formal letter.",
      modelAnswer:
        "Start with a formal greeting (Dear Ms Patel or Dear Sir or Madam). The first paragraph states why you're writing. The middle paragraphs give details and reasons, one point each. The last paragraph says what you'd like to happen. End with Yours sincerely if you named the person or Yours faithfully if you didn't, followed by your full name, keeping a polite, formal tone throughout.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "letters-emails.exam-sort",
          question: "Formal or informal letter?",
          columns: ["Formal", "Informal"],
          rows: [
            { label: "Dear Sir or Madam,", answer: [0] },
            { label: "Hi Nana!", answer: [1] },
            { label: "I would be grateful if you could reply.", answer: [0] },
            { label: "Can't wait to see you!", answer: [1] },
          ],
          explanation: "Greeting and phrasing set the register.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "letters-emails.exam-fix",
          question: "Rewrite this formal opening correctly: \"hey, im writing coz the bus was late\"",
          fields: [{ answers: ["I am writing because the bus was late.", "I am writing to complain that the bus was late.", "I am writing to inform you that the bus was late.", "I am writing to complain because the bus was late."], format: "sentence" }],
          explanation: "Formal: I am writing to complain that the bus was late.",
        },
        {
          format: "writing",
          kind: "written",
          id: "letters-emails.exam-write",
          question: "Write a short formal letter (greeting, 3 short paragraphs, sign-off) to your local council asking for a pedestrian crossing near your school. [5]",
          modelAnswer: "Uses a correct formal greeting and matching sign-off.\nStates the purpose clearly in the first paragraph.\nGives reasons (e.g. safety, traffic, near misses) in the middle paragraph.\nSays what action is wanted in the final paragraph.\nKeeps a polite, formal tone with no slang or contractions.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Yours sincerely", meaning: "Formal sign-off when you named the person (Dear Mr Okoro)." },
        { term: "Yours faithfully", meaning: "Formal sign-off when you didn't (Dear Sir or Madam)." },
      ],
      points: [
        "Formal: greeting → purpose → details (one point per paragraph) → action wanted → sign-off + full name.",
        "Emails: add a clear subject line.",
        "Informal: chatty, contractions, Love / Best wishes.",
      ],
      mistakes: ["Don't mix formal and informal phrases.", "Don't bury the purpose at the end."],
      examTips: ["IGCSE letter tasks reward a clear purpose, a consistent register and every bullet point covered."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "letters-emails.p-faithfully",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A letter starts \"Dear Sir or Madam\". It should end:",
      "options": [
        {
          "text": "Yours sincerely",
          "feedback": "That's for a named person."
        },
        {
          "text": "Love",
          "feedback": "Informal."
        },
        {
          "text": "Cheers",
          "feedback": "Informal."
        },
        {
          "text": "Yours faithfully",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "letters-emails.p-purpose",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Where should a formal letter state its purpose?",
      "options": [
        {
          "text": "In the last line only",
          "feedback": "Readers need it first."
        },
        {
          "text": "In the sign-off",
          "feedback": "Too late."
        },
        {
          "text": "Nowhere",
          "feedback": "It must be clear."
        },
        {
          "text": "In the first paragraph",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "letters-emails.p-tap-informal",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "This is a formal letter. Tap the informal word.",
      "text": "I am writing to complain about the [rubbish] service.",
      "explanation": "Rubbish → poor.",
      "form": "tap"
    },
    {
      "id": "letters-emails.p-sort-letter",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Formal or informal?",
      "columns": [
        "Formal",
        "Informal"
      ],
      "rows": [
        {
          "label": "Dear Ms Rao,",
          "answer": [
            0
          ]
        },
        {
          "label": "Hi Gran!",
          "answer": [
            1
          ]
        },
        {
          "label": "Yours sincerely,",
          "answer": [
            0
          ]
        },
        {
          "label": "Love you lots,",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Greetings and sign-offs.",
      "form": "table"
    },
    {
      "id": "letters-emails.p-fix-formal",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Rewrite formally: \"Can ya send me the info?\"",
      "fields": [
        {
          "answers": [
            "Could you send me the information?",
            "Could you please send me the information?",
            "Please could you send me the information?",
            "I would be grateful if you could send me the information."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Formal and polite.",
      "form": "fix"
    },
    {
      "id": "letters-emails.p-short-structure",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Describe the structure of a formal letter. [2]",
      "modelAnswer": "Formal greeting, then a first paragraph stating the purpose, then middle paragraphs with details (one point each).\nA final paragraph saying what action is wanted, then a formal sign-off and full name.",
      "form": "short"
    },
    {
      "id": "letters-emails.p-write-letter",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a short formal email (subject line, 3 short paragraphs) to a sports centre asking about holiday courses. [4]",
      "modelAnswer": "Includes a clear subject line and formal greeting.\nStates the purpose in the first paragraph.\nAsks specific questions (dates, cost, ages).\nUses a formal sign-off and consistent formal register.",
      "form": "writing"
    },
    {
      "id": "letters-emails.p-st-letter",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "Read the letter.\n\"Hey council, the park is a dump. Fix it. Bye, Sam\"",
      "parts": [
        {
          "kind": "grid",
          "id": "letters-emails.p-st-letter-1",
          "question": "What's wrong?",
          "columns": [
            "Wrong",
            "Fine"
          ],
          "rows": [
            {
              "label": "Greeting (Hey council)",
              "answer": [
                0
              ]
            },
            {
              "label": "Topic (the park)",
              "answer": [
                1
              ]
            },
            {
              "label": "Sign-off (Bye)",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Form and register.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "letters-emails.p-st-letter-2",
          "question": "Which greeting fits?",
          "options": [
            {
              "text": "Hiya,",
              "feedback": "No."
            },
            {
              "text": "Yo,",
              "feedback": "No."
            },
            {
              "text": "Dear Sir or Madam,",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Oi,",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "written",
          "id": "letters-emails.p-st-letter-3",
          "question": "Rewrite the main request formally.",
          "modelAnswer": "A polite, formal request.\nFor example: \"I am writing to ask the council to repair and clean the park.\"",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
