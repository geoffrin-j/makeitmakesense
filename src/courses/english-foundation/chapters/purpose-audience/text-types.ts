import type { Topic } from "../../schema";

export const textTypes: Topic = {
  id: "text-types",
  title: "Text types and their features",
  summary: "Letters, reports, articles, speeches, diaries, instructions and stories: the features readers expect from each, so your writing fits its form.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A piece of writing starts: \"Dear Diary,\" and ends: \"Yours sincerely, Ama Owusu.\""],
      question: {
        kind: "mcq",
        id: "text-types.hook",
        question: "What's wrong?",
        options: [
          { text: "It mixes the features of two different text types", correct: true, feedback: "Yes. \"Dear Diary\" opens a diary; \"Yours sincerely\" closes a formal letter. Each form has its own conventions." },
          { text: "Diaries can't have names", feedback: "The problem is the formal letter ending in a diary." },
          { text: "Nothing", feedback: "Readers would be confused about what kind of text this is." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Text type (form)",
      statement: "A text type, or form, is a kind of writing with expected features (conventions): for example, a letter has a greeting and sign-off; a report has a title and subheadings.",
    },
    {
      type: "chat",
      messages: [
        "**Formal letter / email:** Dear Mr Tan, → clear purpose → paragraphs → Yours sincerely (name known) / Yours faithfully (Dear Sir or Madam). **Informal letter:** Hi Sam, friendly tone, contractions, Best wishes / Love.",
        "**Report:** title, introduction, subheadings, factual and formal, often recommendations. **Article:** headline, engaging opening, paragraphs, may persuade or inform, lively tone.",
        "**Speech:** greeting the audience, direct address (you), rhetorical questions, repetition, a memorable ending. **Diary / journal:** first person, past tense, feelings, informal. **Instructions:** title, list of materials, numbered steps, commands.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "text-types.report",
        question: "Which feature would you expect in a report but NOT usually in a story?",
        options: [
          { text: "Subheadings", correct: true, feedback: "Yes. Reports use subheadings to organise information so readers can find it." },
          { text: "Paragraphs", feedback: "Both use paragraphs." },
          { text: "Past tense", feedback: "Stories often use the past tense too." },
          { text: "Characters", feedback: "Characters belong to stories, not reports." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["You're writing a formal letter that begins \"Dear Sir or Madam\"."],
      question: {
        kind: "mcq",
        id: "text-types.faithfully",
        question: "How should it end?",
        options: [
          { text: "Yours faithfully", correct: true, feedback: "Yes. When you don't know the name, end with Yours faithfully." },
          { text: "Yours sincerely", feedback: "Yours sincerely is used when you've named the person (Dear Ms Patel)." },
          { text: "Love from", feedback: "Far too informal for a formal letter." },
          { text: "Cheers", feedback: "Very informal." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Plan the features for a speech to your class persuading them to join a beach clean-up.",
      steps: [
        "Opening: greet the audience directly (Good morning, everyone).",
        "Techniques: direct address (you), a rhetorical question (Do we want our beach covered in plastic?), a short story or fact, repetition for emphasis.",
        "Ending: a clear call to action (Sign up today and be part of the change).",
      ],
      answer: "Greeting → hook question → reasons with facts → repetition and direct address → call to action.",
    },
    {
      type: "explain-it",
      id: "text-types.teach",
      prompt: "Teach it: compare the features of a formal letter and an article.",
      modelAnswer:
        "A formal letter has a greeting (Dear Ms Patel), a clear purpose in the first paragraph, formal language and a formal sign-off (Yours sincerely). An article has a headline, an engaging opening to hook readers, and paragraphs that inform or persuade a wider audience, often with a livelier tone and maybe subheadings or quotations. Both use paragraphs and standard English.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "text-types.exam-sort",
          question: "Which text type does each feature belong to?",
          columns: ["Formal letter", "Report", "Speech", "Diary"],
          rows: [
            { label: "Yours faithfully", answer: [0] },
            { label: "Subheadings and recommendations", answer: [1] },
            { label: "\"Ladies and gentlemen…\"", answer: [2] },
            { label: "\"Today was the worst day ever.\"", answer: [3] },
          ],
          explanation: "Each feature signals its form: letter sign-off, report structure, speech address, personal diary voice.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "text-types.exam-instructions",
          question: "Which feature is most important in instructions?",
          options: [
            { text: "Steps in order, using commands", correct: true, feedback: "Yes. Readers must follow the steps exactly." },
            { text: "Rhetorical questions", feedback: "Those belong in persuasive texts." },
            { text: "Dialogue", feedback: "Instructions don't need characters speaking." },
            { text: "A personal sign-off", feedback: "That's for letters." },
          ],
        },
        {
          format: "fix",
          kind: "typed",
          id: "text-types.exam-fix",
          question: "Correct the sign-off for a letter that began \"Dear Mr Lee\": \"Yours faithfully, Ana\"",
          fields: [{ answers: ["Yours sincerely, Ana"], format: "sentence" }],
          explanation: "You named the person, so: Yours sincerely.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Conventions", meaning: "The features readers expect from a type of text." }],
      points: [
        "Formal letter: Dear Mr X → Yours sincerely; Dear Sir or Madam → Yours faithfully.",
        "Report: title, introduction, subheadings, factual, formal, recommendations.",
        "Article: headline, hooking opening, paragraphs, engaging tone.",
        "Speech: address the audience, rhetorical questions, repetition, call to action.",
        "Diary: first person, feelings, informal. Instructions: materials, numbered steps, commands.",
      ],
      mistakes: ["Don't mix conventions (Dear Diary … Yours sincerely).", "Don't mix up sincerely and faithfully."],
      examTips: ["IGCSE tasks name a form (letter, report, article, speech, journal, interview): showing its features earns marks."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "text-types.p-sincerely",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A letter begins \"Dear Ms Rao\". How should it end?",
      "options": [
        {
          "text": "See ya",
          "feedback": "Far too informal."
        },
        {
          "text": "Yours faithfully",
          "feedback": "That's for Dear Sir or Madam."
        },
        {
          "text": "Yours sincerely",
          "correct": true,
          "feedback": "Yes. You named her."
        },
        {
          "text": "Love from",
          "feedback": "Too informal."
        }
      ]
    },
    {
      "id": "text-types.p-report",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which feature belongs to a report?",
      "options": [
        {
          "text": "A cliffhanger",
          "feedback": "That's a story."
        },
        {
          "text": "Rhetorical questions to the audience",
          "feedback": "That's a speech."
        },
        {
          "text": "Subheadings and a formal, factual tone",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Dear Diary",
          "feedback": "That's a diary."
        }
      ]
    },
    {
      "id": "text-types.p-tap-wrong-feature",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "This is a formal letter. Tap the first word of the sign-off that doesn't fit.",
      "text": "I look forward to your reply. [Lots] of love, Ama",
      "explanation": "Lots of love suits a friend; a formal letter needs Yours sincerely or Yours faithfully.",
      "form": "tap"
    },
    {
      "id": "text-types.p-sort-features",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Which text type does each feature belong to?",
      "columns": [
        "Speech",
        "Diary",
        "Instructions",
        "Article"
      ],
      "rows": [
        {
          "label": "Good evening, everyone…",
          "answer": [
            0
          ]
        },
        {
          "label": "I felt so nervous today.",
          "answer": [
            1
          ]
        },
        {
          "label": "1. Remove the lid.",
          "answer": [
            2
          ]
        },
        {
          "label": "A headline",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Address, personal feelings, numbered steps, headline.",
      "form": "table"
    },
    {
      "id": "text-types.p-fix-faithfully",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sign-off for a letter that began \"Dear Sir or Madam\": \"Yours sincerely, Ben\"",
      "fields": [
        {
          "answers": [
            "Yours faithfully, Ben"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Unknown name → Yours faithfully.",
      "form": "fix"
    },
    {
      "id": "text-types.p-short-letter-article",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two differences between a formal letter and an article. [2]",
      "modelAnswer": "A formal letter has a greeting and sign-off (Dear… / Yours sincerely); an article has a headline.\nA letter is addressed to one person or organisation; an article is written for a wider audience (often with a livelier tone or subheadings).",
      "form": "short"
    },
    {
      "id": "text-types.p-write-letter",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a short formal letter (greeting, 2 paragraphs, sign-off) to a museum asking about school group visits. [4]",
      "modelAnswer": "Uses a correct formal greeting and matching sign-off.\nStates the purpose clearly in the first paragraph.\nAsks specific questions (dates, cost, group size) in the second.\nUses formal, polite language throughout.",
      "form": "writing"
    },
    {
      "id": "text-types.p-st-features",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the opening.\n\"Good morning, everyone. Have you ever wondered how much food our school throws away? Today, I want to change that.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "text-types.p-st-features-1",
          "question": "What text type is this?",
          "options": [
            {
              "text": "A diary",
              "feedback": "Diaries aren't addressed to an audience."
            },
            {
              "text": "A report",
              "feedback": "Reports are impersonal."
            },
            {
              "text": "A speech",
              "correct": true,
              "feedback": "Yes. It greets the audience and speaks to them directly."
            },
            {
              "text": "Instructions",
              "feedback": "No steps."
            }
          ]
        },
        {
          "kind": "grid",
          "id": "text-types.p-st-features-2",
          "question": "Which feature is each part?",
          "columns": [
            "Greeting the audience",
            "Rhetorical question",
            "Statement of purpose"
          ],
          "rows": [
            {
              "label": "Good morning, everyone.",
              "answer": [
                0
              ]
            },
            {
              "label": "Have you ever wondered…?",
              "answer": [
                1
              ]
            },
            {
              "label": "Today, I want to change that.",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Typical speech features.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "text-types.p-st-features-3",
          "question": "Suggest a strong way to end this speech.",
          "modelAnswer": "A call to action asking the audience to do something, e.g. \"Join the food-waste team today.\"",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
