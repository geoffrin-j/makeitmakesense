import type { Topic } from "../../schema";

export const balancedArguments: Topic = {
  id: "balanced-arguments",
  title: "Balanced arguments",
  summary: "Discursive writing: presenting both sides fairly, linking them with contrasting connectives, and reaching a reasoned conclusion.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Task: \"Discuss whether school uniforms should be compulsory.\"\nA student writes only about why uniforms are terrible."],
      question: {
        kind: "mcq",
        id: "balanced-arguments.hook",
        question: "What did they miss?",
        options: [
          { text: "\"Discuss\" asks for both sides, fairly, before a conclusion", correct: true, feedback: "Yes. A discursive essay weighs up the arguments rather than only pushing one." },
          { text: "Nothing: one side is enough", feedback: "That would be a persuasive piece, not a discussion." },
          { text: "They should have written a story", feedback: "No: a balanced essay." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Balanced (discursive) argument",
      statement: "A balanced argument presents the arguments for and against an issue fairly, with evidence, in a measured tone, then reaches a reasoned conclusion, which may give the writer's own view.",
    },
    {
      type: "chat",
      messages: [
        "**Structure options:**\n(a) Introduction → arguments for → arguments against → conclusion.\n(b) Introduction → point and counterpoint, side by side → conclusion.",
        "**Connectives:** On the one hand… On the other hand… However… Supporters argue… Critics claim… Whereas… In contrast…",
        "**Tone:** measured and fair: \"Some people believe…\" rather than \"Only fools believe…\". The conclusion weighs both sides and may say which is stronger, and why.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "balanced-arguments.tone",
        question: "Which sentence suits a balanced argument?",
        options: [
          { text: "Supporters argue that uniforms reduce pressure to wear expensive clothes.", correct: true, feedback: "Yes. Measured and fair." },
          { text: "Uniforms are obviously a terrible idea.", feedback: "One-sided and emotive." },
          { text: "Everyone who likes uniforms is boring.", feedback: "An insult, not an argument." },
          { text: "Uniforms!!!", feedback: "Not an argument." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student's conclusion: \"So there are good and bad points. The end.\""],
      question: {
        kind: "mcq",
        id: "balanced-arguments.conclusion",
        question: "How could it be better?",
        options: [
          { text: "Weigh the strongest points and give a reasoned judgement", correct: true, feedback: "Yes. \"Although uniforms limit self-expression, their benefits for equality and cost mean they should remain, perhaps with more choice.\"" },
          { text: "Add new arguments", feedback: "Conclusions shouldn't introduce new points." },
          { text: "End with a joke", feedback: "Not appropriate." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Plan a balanced essay: \"Should students have part-time jobs?\"",
      steps: [
        "Introduction: the issue and why it matters.",
        "For: money and independence; work experience and skills.",
        "Against: less time for study and rest; risk of tiredness affecting grades.",
        "Conclusion: weigh them, e.g. a few hours at weekends can bring benefits without harming study.",
      ],
      answer: "Intro → for (money, skills) → against (time, tiredness) → reasoned conclusion (limited hours are a good balance).",
    },
    {
      type: "explain-it",
      id: "balanced-arguments.teach",
      prompt: "Teach it: how is a balanced argument different from a persuasive piece?",
      modelAnswer:
        "A persuasive piece argues one side to convince the reader, using emotive techniques. A balanced argument presents both sides fairly, with evidence, in a measured tone, using contrasting connectives like \"on the other hand\", and ends with a reasoned conclusion that weighs the arguments before giving a judgement.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "balanced-arguments.exam-sort",
          question: "On the issue of a four-day school week: for or against?",
          columns: ["For", "Against"],
          rows: [
            { label: "Students would be less tired.", answer: [0] },
            { label: "Parents might struggle with childcare.", answer: [1] },
            { label: "Schools could save on energy costs.", answer: [0] },
            { label: "Longer school days could be exhausting.", answer: [1] },
          ],
          explanation: "A balanced essay presents both.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "balanced-arguments.exam-tap",
          question: "Tap the connective that introduces the other side.",
          text: "Phones can distract students. [However], they can also be useful learning tools.",
          explanation: "However introduces the contrasting view.",
        },
        {
          format: "writing",
          kind: "written",
          id: "balanced-arguments.exam-write",
          question: "Write a balanced paragraph (5–6 sentences) on whether zoos should exist, presenting both sides, then a one-sentence conclusion. [5]",
          modelAnswer: "Presents at least one clear argument for zoos (e.g. conservation, education).\nPresents at least one clear argument against (e.g. animal welfare, small enclosures).\nUses contrasting connectives (e.g. On the other hand, However).\nKeeps a measured, fair tone.\nEnds with a reasoned conclusion weighing the two sides.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Discursive writing", meaning: "Writing that discusses an issue from more than one side." }],
      points: [
        "Structure: intro → for → against → conclusion (or point/counterpoint).",
        "Connectives: on the one hand, on the other hand, however, whereas, critics argue.",
        "Measured tone; conclusion weighs both and may give a reasoned view.",
      ],
      mistakes: ["Don't argue only one side when asked to discuss.", "Don't add new points in the conclusion."],
      examTips: ["\"Discuss\" = balanced; \"persuade\" or \"argue for\" = one side. Check the command word."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "balanced-arguments.p-discuss",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"Discuss\" in a task means you should:",
      "options": [
        {
          "text": "List facts only",
          "feedback": "No."
        },
        {
          "text": "Tell a story",
          "feedback": "No."
        },
        {
          "text": "Present both sides fairly, then conclude",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Argue one side only",
          "feedback": "That's persuade."
        }
      ]
    },
    {
      "id": "balanced-arguments.p-connective",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which connective introduces the other side?",
      "options": [
        {
          "text": "Firstly",
          "feedback": "Starts."
        },
        {
          "text": "Furthermore",
          "feedback": "Adds."
        },
        {
          "text": "On the other hand",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "For example",
          "feedback": "Illustrates."
        }
      ]
    },
    {
      "id": "balanced-arguments.p-conclusion",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What should a balanced argument's conclusion do?",
      "options": [
        {
          "text": "Weigh both sides and give a reasoned judgement",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "End abruptly",
          "feedback": "No."
        },
        {
          "text": "Repeat the introduction word for word",
          "feedback": "No."
        },
        {
          "text": "Introduce new arguments",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "balanced-arguments.p-tap-contrast",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the connective that introduces the opposing view.",
      "text": "Zoos protect species. [However], many animals suffer in small enclosures.",
      "explanation": "However introduces the other side.",
      "form": "tap"
    },
    {
      "id": "balanced-arguments.p-sort-for-against",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "For or against a later school start?",
      "columns": [
        "For",
        "Against"
      ],
      "rows": [
        {
          "label": "Teenagers need more sleep.",
          "answer": [
            0
          ]
        },
        {
          "label": "After-school activities would finish late.",
          "answer": [
            1
          ]
        },
        {
          "label": "Students might concentrate better.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Both sides.",
      "form": "table"
    },
    {
      "id": "balanced-arguments.p-sort-tone",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Suits a balanced argument?",
      "columns": [
        "Suits",
        "Doesn't suit"
      ],
      "rows": [
        {
          "label": "Supporters argue that…",
          "answer": [
            0
          ]
        },
        {
          "label": "Only idiots believe that…",
          "answer": [
            1
          ]
        },
        {
          "label": "Critics point out that…",
          "answer": [
            0
          ]
        },
        {
          "label": "This is obviously right!!!",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Measured tone.",
      "form": "table"
    },
    {
      "id": "balanced-arguments.p-fix-word",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the command word that signals a balanced essay (e.g. \"___ whether…\").",
      "fields": [
        {
          "answers": [
            "discuss"
          ],
          "format": "text"
        }
      ],
      "explanation": "Discuss.",
      "form": "fix"
    },
    {
      "id": "balanced-arguments.p-short-diff",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How does a balanced argument differ from a persuasive one? [2]",
      "modelAnswer": "A balanced argument presents both sides fairly; a persuasive one argues one side.\nA balanced argument uses a measured tone and ends with a reasoned conclusion.",
      "form": "short"
    },
    {
      "id": "balanced-arguments.p-write-balanced",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a balanced paragraph (5 sentences) on whether students should wear uniforms. [4]",
      "modelAnswer": "Presents an argument for.\nPresents an argument against.\nUses contrasting connectives and a measured tone.\nEnds with a reasoned judgement.",
      "form": "writing"
    },
    {
      "id": "balanced-arguments.p-st-essay",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Read the plan.\n\"Topic: Should homework be banned? P1: intro. P2: homework causes stress. P3: homework is pointless. P4: conclusion: ban it.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "balanced-arguments.p-st-essay-1",
          "question": "Why isn't this a balanced plan?",
          "options": [
            {
              "text": "It has a conclusion",
              "feedback": "That's fine."
            },
            {
              "text": "It only gives arguments against homework",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It has four paragraphs",
              "feedback": "That's fine."
            },
            {
              "text": "It has an introduction",
              "feedback": "That's fine."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "balanced-arguments.p-st-essay-2",
          "question": "Tap the word in P3 that is too extreme for a balanced essay.",
          "text": "P3: homework is [pointless].",
          "explanation": "Pointless is one-sided and absolute.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "balanced-arguments.p-st-essay-3",
          "question": "Rewrite P3 as an argument for the other side.",
          "modelAnswer": "Gives a fair argument in favour of homework.\nFor example: \"Homework helps students practise and remember what they learn.\"",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
