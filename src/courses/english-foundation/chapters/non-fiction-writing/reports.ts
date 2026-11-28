import type { Topic } from "../../schema";

export const reports: Topic = {
  id: "reports",
  title: "Reports",
  summary: "Writing a clear, formal report: title, introduction, subheadings, objective findings and recommendations, in an impersonal style.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Your head teacher asks for a report on whether the school canteen should serve breakfast."],
      question: {
        kind: "mcq",
        id: "reports.hook",
        question: "What will the head teacher most want from it?",
        options: [
          { text: "Clear, organised findings and a recommendation they can act on", correct: true, feedback: "Yes. Reports help someone make a decision." },
          { text: "An exciting story about breakfast", feedback: "Reports inform; they aren't stories." },
          { text: "Your favourite breakfast foods", feedback: "Personal tastes aren't findings." },
          { text: "A poem", feedback: "No." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Report",
      statement: "A report presents information on a topic for a specific reader, usually to help them decide something. It has a title, an introduction stating its purpose, subheadings, objective findings, and a conclusion with recommendations, in a formal, impersonal style.",
    },
    {
      type: "chat",
      messages: [
        "**Structure:**\nTitle: Report on Breakfast Provision\nIntroduction: purpose and how information was gathered (\"This report examines… A survey of 120 students was carried out.\")\nSubheadings for each area: Demand, Costs, Concerns\nConclusion and recommendations: \"It is recommended that…\"",
        "**Style:** formal, objective, often impersonal (\"Students reported that…\", \"It was found that…\"), facts and figures, little emotive language.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "reports.style",
        question: "Which sentence suits a report?",
        options: [
          { text: "Most students surveyed (78%) said they would use a breakfast club.", correct: true, feedback: "Yes. Objective, specific and formal." },
          { text: "Breakfast is AMAZING and everyone loves it!", feedback: "Emotive and exaggerated." },
          { text: "I think breakfast is nice.", feedback: "Personal and vague." },
          { text: "Once upon a time there was a canteen.", feedback: "A story opening." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A report's conclusion: \"Anyway, that's everything. Bye!\""],
      question: {
        kind: "mcq",
        id: "reports.conclusion",
        question: "What should it do instead?",
        options: [
          { text: "Summarise the main findings and make clear recommendations", correct: true, feedback: "Yes. \"In conclusion, there is strong demand… It is recommended that a trial breakfast club runs for one term.\"" },
          { text: "Add a new topic", feedback: "Conclusions shouldn't introduce new topics." },
          { text: "Tell a joke", feedback: "Inappropriate for a report." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write the introduction to a report on improving the school library.",
      steps: [
        "State the purpose: what the report examines and for whom.",
        "Say how information was gathered: a survey, interviews, observation.",
        "Keep it formal and brief.",
      ],
      answer: "This report examines how the school library could be improved, as requested by the head teacher. Information was gathered from a survey of 150 students and interviews with the librarian.",
    },
    {
      type: "explain-it",
      id: "reports.teach",
      prompt: "Teach it: describe the structure and style of a report.",
      modelAnswer:
        "A report has a title, an introduction that states its purpose and how information was gathered, subheadings that organise the findings into sections, and a conclusion that summarises the findings and gives recommendations. The style is formal and objective, using facts and figures and impersonal phrases like \"it was found that\", rather than emotive language.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "reports.exam-sort",
          question: "Which section of a report does each sentence belong in?",
          columns: ["Introduction", "Findings", "Recommendations"],
          rows: [
            { label: "This report examines the use of the school field.", answer: [0] },
            { label: "Sixty per cent of students use the field at lunch.", answer: [1] },
            { label: "It is recommended that more benches are installed.", answer: [2] },
          ],
          explanation: "Purpose, evidence, action.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "reports.exam-tap",
          question: "Tap the word that is too emotive for a report.",
          text: "The survey found that the changing rooms are [disgusting] and need repair.",
          explanation: "Disgusting is emotive; a report would say in poor condition.",
        },
        {
          format: "writing",
          kind: "written",
          id: "reports.exam-write",
          question: "Write a short report (title, introduction, one subheaded section, recommendation) on whether your school should have a longer lunch break. [5]",
          modelAnswer: "Includes a clear title.\nThe introduction states the purpose (and how information was gathered).\nUses at least one subheading with relevant findings.\nEnds with a clear recommendation.\nUses a formal, objective style throughout.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Report", meaning: "A formal, organised text presenting findings and recommendations for a specific reader." }],
      points: [
        "Title → introduction (purpose, method) → subheaded findings → conclusion and recommendations.",
        "Formal, objective, impersonal; facts and figures.",
        "\"It was found that…\", \"It is recommended that…\"",
      ],
      mistakes: ["Don't use emotive language or personal anecdotes.", "Don't end without recommendations."],
      examTips: ["Subheadings are the quickest signal to an examiner that you know the report form."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "reports.p-rec",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Where do recommendations go in a report?",
      "options": [
        {
          "text": "In the title",
          "feedback": "No."
        },
        {
          "text": "Nowhere",
          "feedback": "Reports usually include them."
        },
        {
          "text": "In the conclusion at the end",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Before the introduction",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "reports.p-tap-emotive",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word too emotive for a report.",
      "text": "The survey found the toilets are [horrible] and need repair.",
      "explanation": "Horrible → in poor condition.",
      "form": "tap"
    },
    {
      "id": "reports.p-sort-report",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which section?",
      "columns": [
        "Introduction",
        "Findings",
        "Recommendations"
      ],
      "rows": [
        {
          "label": "This report examines lunchtime clubs.",
          "answer": [
            0
          ]
        },
        {
          "label": "Seventy per cent of students attend at least one club.",
          "answer": [
            1
          ]
        },
        {
          "label": "It is recommended that a chess club is added.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Report structure.",
      "form": "table"
    },
    {
      "id": "reports.p-fix-phrase",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Complete the formal report phrase: \"It is ___ that the library opens later.\"",
      "fields": [
        {
          "answers": [
            "recommended"
          ],
          "format": "text"
        }
      ],
      "explanation": "It is recommended that…",
      "form": "fix"
    },
    {
      "id": "reports.p-short-style",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two features of report style. [2]",
      "modelAnswer": "Formal and objective, with facts and figures.\nImpersonal phrasing (\"It was found that…\") and subheadings to organise sections.",
      "form": "short"
    },
    {
      "id": "reports.p-st-report",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the report extract.\n\"Report on School Lunches. Introduction: This report looks at lunches. Findings: Lunches are gross and everyone hates them. Recommendation: Make them better.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "reports.p-st-report-1",
          "question": "Tap the emotive word that doesn't suit a report.",
          "text": "Findings: Lunches are [gross] and everyone hates them.",
          "explanation": "Gross is emotive; reports are objective.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "reports.p-st-report-2",
          "question": "What's wrong with \"everyone hates them\"?",
          "options": [
            {
              "text": "It's an exaggerated claim without evidence",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It's too formal",
              "feedback": "No."
            },
            {
              "text": "It's a recommendation",
              "feedback": "No."
            },
            {
              "text": "Nothing",
              "feedback": "It's unsupported."
            }
          ]
        },
        {
          "kind": "written",
          "id": "reports.p-st-report-3",
          "question": "Rewrite the findings and recommendation in report style.",
          "modelAnswer": "Uses objective evidence (e.g. a survey figure).\nUses formal, impersonal phrasing (e.g. \"It was found that…\").\nGives a specific recommendation (\"It is recommended that…\").",
          "marks": 3
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
