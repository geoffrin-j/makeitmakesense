import type { Topic } from "../../schema";

export const writingToBrief: Topic = {
  id: "writing-to-brief",
  title: "Writing to a brief",
  summary: "Decoding a writing task: form, audience, purpose and content (FAP), the length, and the bullet points you must cover, so your writing does exactly what's asked.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Task: \"Write a letter to your head teacher persuading them to start a gardening club. Explain the benefits and suggest how it could be run.\"\nA student writes an exciting story about a magical garden."],
      question: {
        kind: "mcq",
        id: "writing-to-brief.hook",
        question: "What went wrong?",
        options: [
          { text: "They ignored the form (letter), audience (head teacher) and purpose (persuade)", correct: true, feedback: "Yes. However well written, it doesn't answer the brief." },
          { text: "Stories are never allowed", feedback: "They are, when the task asks for one." },
          { text: "Nothing: it's about gardens", feedback: "The topic matches, but nothing else does." },
        ],
      },
    },
    {
      type: "name-it",
      term: "The brief (FAP)",
      statement: "A writing brief tells you the Form (letter, article, speech…), Audience (who reads it), Purpose (persuade, inform, describe…) and content to cover. Decode all of them before you plan.",
    },
    {
      type: "chat",
      messages: [
        "Underline and label the task:\n**Form:** letter. **Audience:** head teacher (formal). **Purpose:** persuade. **Content:** the benefits, and how the club could be run.",
        "**Bullet points** in a task are a checklist: cover every one, usually in separate paragraphs.",
        "**Length:** if it says 300 words, aim close to it: too short can't develop ideas; far too long wastes time and risks errors.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "writing-to-brief.audience",
        question: "\"Write an article for your school magazine about a trip you enjoyed.\" Who is the audience?",
        options: [
          { text: "Students (and staff) who read the school magazine", correct: true, feedback: "Yes. A friendly, lively tone suits them." },
          { text: "A government minister", feedback: "No minister is mentioned." },
          { text: "Your best friend only", feedback: "A magazine has many readers." },
          { text: "Nobody: articles have no audience", feedback: "Every piece has an audience." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Task: \"Write a speech for your class about reducing waste. Include: why waste matters; what students can do; a memorable ending.\" A student writes a strong speech covering the first two points only."],
      question: {
        kind: "mcq",
        id: "writing-to-brief.bullets",
        question: "What's the risk?",
        options: [
          { text: "Missing a bullet point can lose content marks", correct: true, feedback: "Yes. Treat bullet points as a checklist, and tick each off." },
          { text: "None: endings don't matter", feedback: "The task specifically asks for one." },
          { text: "It's too persuasive", feedback: "The issue is the missing content." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Decode: \"Your local council wants to close the town's only swimming pool. Write an article for the local newspaper giving your views. (About 300 words.)\"",
      steps: [
        "Form: newspaper article (headline, paragraphs). Audience: local residents (adults, varied views).",
        "Purpose: argue/persuade (giving your views). Content: the proposed closure and why it matters.",
        "Length: about 300 words, so roughly 4–5 paragraphs.",
      ],
      answer: "A ~300-word persuasive newspaper article for local residents, with a headline, arguing about the pool's closure.",
    },
    {
      type: "explain-it",
      id: "writing-to-brief.teach",
      prompt: "Teach it: what should you identify in a writing task before you start, and why?",
      modelAnswer:
        "Identify the form (such as a letter or speech), the audience (who will read it), the purpose (to persuade, inform or describe), the content or bullet points to cover, and the length. These decide your layout, tone, vocabulary and structure; missing any of them means you may write well but still not answer the task.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "writing-to-brief.exam-sort",
          question: "\"Write a formal email to a museum asking about a class visit.\" Label each part.",
          columns: ["Form", "Audience", "Purpose"],
          rows: [
            { label: "formal email", answer: [0] },
            { label: "a museum (its staff)", answer: [1] },
            { label: "asking about a visit (to enquire)", answer: [2] },
          ],
          explanation: "Form, audience and purpose shape everything you write.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "writing-to-brief.exam-tap",
          question: "Tap the word that tells you the purpose of this task.",
          text: "Write a speech to [persuade] your classmates to join the debate club.",
          explanation: "Persuade is the purpose.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "writing-to-brief.exam-short",
          question: "Decode this task: \"Write a diary entry about your first day at a new school.\" Give the form, audience and purpose. [3]",
          modelAnswer: "Form: a diary entry.\nAudience: yourself (private).\nPurpose: to describe events and reflect on feelings (to recount).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "FAP", meaning: "Form, Audience, Purpose: what to identify in every writing task." }],
      points: [
        "Underline form, audience, purpose, content and length.",
        "Bullet points are a checklist: cover each one.",
        "Aim close to the suggested length.",
      ],
      mistakes: ["Don't write a different form from the one asked for.", "Don't skip a bullet point."],
      examTips: ["Write F, A and P in the margin before planning: it takes seconds and keeps you on target."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "writing-to-brief.p-fap",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does FAP stand for?",
      "options": [
        {
          "text": "Form, Audience, Purpose",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "First, After, Previous",
          "feedback": "No."
        },
        {
          "text": "Font, Address, Paragraph",
          "feedback": "No."
        },
        {
          "text": "Fact, Argument, Point",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "writing-to-brief.p-purpose",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Write a leaflet persuading teenagers to eat more vegetables.\" What is the purpose?",
      "options": [
        {
          "text": "To persuade",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To entertain",
          "feedback": "No."
        },
        {
          "text": "To instruct",
          "feedback": "Not mainly."
        },
        {
          "text": "To describe",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "writing-to-brief.p-bullets",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A task lists three bullet points. What should you do with them?",
      "options": [
        {
          "text": "Choose your favourite one",
          "feedback": "Missing points can cost marks."
        },
        {
          "text": "Ignore them",
          "feedback": "No."
        },
        {
          "text": "Cover all three, usually in separate paragraphs",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Copy them out",
          "feedback": "Develop them, don't copy."
        }
      ]
    },
    {
      "id": "writing-to-brief.p-tap-audience",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that names the audience.",
      "text": "Write a letter to your [headteacher] asking for a new club.",
      "explanation": "The head teacher is the reader.",
      "form": "tap"
    },
    {
      "id": "writing-to-brief.p-tap-form",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that names the form.",
      "text": "Write an [article] for your school magazine about your favourite hobby.",
      "explanation": "Article is the form.",
      "form": "tap"
    },
    {
      "id": "writing-to-brief.p-tap-purpose",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that names the purpose.",
      "text": "Write a speech to [convince] your classmates to recycle more.",
      "explanation": "Convince = persuade: the purpose.",
      "form": "tap"
    },
    {
      "id": "writing-to-brief.p-sort-fap",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "\"Write a formal email to a museum asking about tickets.\"",
      "columns": [
        "Form",
        "Audience",
        "Purpose"
      ],
      "rows": [
        {
          "label": "formal email",
          "answer": [
            0
          ]
        },
        {
          "label": "museum staff",
          "answer": [
            1
          ]
        },
        {
          "label": "to ask about tickets",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Decode the brief.",
      "form": "table"
    },
    {
      "id": "writing-to-brief.p-sort-register",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which register suits each audience?",
      "columns": [
        "Formal",
        "Informal"
      ],
      "rows": [
        {
          "label": "A letter to a newspaper editor",
          "answer": [
            0
          ]
        },
        {
          "label": "A message to your cousin",
          "answer": [
            1
          ]
        },
        {
          "label": "A report for the head teacher",
          "answer": [
            0
          ]
        },
        {
          "label": "A diary entry",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Audience decides register.",
      "form": "table"
    },
    {
      "id": "writing-to-brief.p-fix-form",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "\"Write a journal entry about…\" Type the form.",
      "fields": [
        {
          "answers": [
            "journal",
            "diary",
            "journal entry",
            "diary entry"
          ],
          "format": "text"
        }
      ],
      "explanation": "A journal (diary) entry.",
      "form": "fix"
    },
    {
      "id": "writing-to-brief.p-fix-reg",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "\"Write to the council…\" Type one word for the register needed.",
      "fields": [
        {
          "answers": [
            "formal"
          ],
          "format": "text"
        }
      ],
      "explanation": "Formal.",
      "form": "fix"
    },
    {
      "id": "writing-to-brief.p-short-decode",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Decode: \"Write a speech for your year group persuading them to join a charity run.\" Give the form, audience and purpose. [2]",
      "modelAnswer": "Form: a speech; audience: your year group (students your age).\nPurpose: to persuade them to join the charity run.",
      "form": "short"
    },
    {
      "id": "writing-to-brief.p-short-length",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why should you aim close to the suggested word count? Give three reasons. [3]",
      "modelAnswer": "Too short means ideas can't be developed fully.\nToo long wastes time and risks more errors.\nThe suggested length matches what the task expects for its marks.",
      "form": "short"
    },
    {
      "id": "writing-to-brief.p-write-brief",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Task: \"Write a letter to your local newspaper about a problem in your area and what should be done.\" Plan it: decode FAP and give a paragraph plan. [5]",
      "modelAnswer": "Identifies the form (letter to a newspaper).\nIdentifies the audience (readers/editor of a local newspaper) and register (formal).\nIdentifies the purpose (to inform and persuade).\nGives a logical paragraph plan (problem, effects, solution).\nCovers both parts of the task (the problem and what should be done).",
      "form": "writing"
    },
    {
      "id": "writing-to-brief.p-st-task",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "Read the task.\n\"Write an email to a friend telling them about your holiday. Include where you went, what you did and what you enjoyed most.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "writing-to-brief.p-st-task-1",
          "question": "Decode it.",
          "columns": [
            "Form",
            "Audience",
            "Purpose"
          ],
          "rows": [
            {
              "label": "email",
              "answer": [
                0
              ]
            },
            {
              "label": "a friend",
              "answer": [
                1
              ]
            },
            {
              "label": "to tell about your holiday",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "FAP.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "writing-to-brief.p-st-task-2",
          "question": "What register suits it?",
          "options": [
            {
              "text": "Very formal",
              "feedback": "Too stiff for a friend."
            },
            {
              "text": "Scientific",
              "feedback": "No."
            },
            {
              "text": "Legal",
              "feedback": "No."
            },
            {
              "text": "Informal",
              "correct": true,
              "feedback": "Yes: it's to a friend."
            }
          ]
        },
        {
          "kind": "written",
          "id": "writing-to-brief.p-st-task-3",
          "question": "How many bullet points must be covered, and what are they?",
          "modelAnswer": "Three: where you went, what you did, and what you enjoyed most.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
    {
      "id": "writing-to-brief.p-st-mistake",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the task and the student's response.\nTask: \"Write a report for your head teacher on how to reduce litter in school.\"\nResponse begins: \"Hey Sir! Litter is gross lol. Here's a story about a crisp packet…\"",
      "parts": [
        {
          "kind": "grid",
          "id": "writing-to-brief.p-st-mistake-1",
          "question": "What has the student got wrong?",
          "columns": [
            "Wrong",
            "Right"
          ],
          "rows": [
            {
              "label": "Form (it should be a report)",
              "answer": [
                0
              ]
            },
            {
              "label": "Register (it should be formal)",
              "answer": [
                0
              ]
            },
            {
              "label": "Topic (litter)",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "The topic's fine; form and register aren't.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "writing-to-brief.p-st-mistake-2",
          "question": "Which opening suits the task?",
          "options": [
            {
              "text": "\"This report sets out ways to reduce litter around the school.\"",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "\"Litter is SO annoying!!!\"",
              "feedback": "Informal."
            },
            {
              "text": "\"Once upon a time…\"",
              "feedback": "A story."
            },
            {
              "text": "\"Hi!\"",
              "feedback": "Informal."
            }
          ]
        },
        {
          "kind": "written",
          "id": "writing-to-brief.p-st-mistake-3",
          "question": "Rewrite the opening sentence so it suits the task.",
          "modelAnswer": "A formal opening that states the report's purpose.\nFor example: \"This report examines the problem of litter in school and recommends ways to reduce it.\"",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
