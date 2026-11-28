import type { Topic } from "../../schema";

export const biography: Topic = {
  id: "biography",
  title: "Biography, autobiography and context",
  summary: "Life stories told by someone else (third person) or by the person themselves (first person), their features, and how the time and place a text was written shape its meaning.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"I was born in a small village, and I walked six kilometres to school every day.\"\n(b) \"She was born in a small village and walked six kilometres to school every day.\""],
      question: {
        kind: "mcq",
        id: "biography.hook",
        question: "Which is from an autobiography?",
        options: [
          { text: "(a): the person is telling their own life story in the first person", correct: true, feedback: "Yes. An autobiography is written by the person themselves; a biography by someone else." },
          { text: "(b)", feedback: "She shows someone else is telling the story: a biography." },
          { text: "Neither", feedback: "Both are life stories; the narrator differs." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Biography and autobiography",
      statement: "A biography is a life story written by someone else, in the third person. An autobiography is a person's account of their own life, in the first person. Both are usually chronological, factual and include key events, dates and reflections.",
    },
    {
      type: "chat",
      messages: [
        "**Biography features:** third person (he, she, they), mostly past tense, chronological order, facts and dates, key achievements, quotations from people who knew them, and the writer's judgement of the person.",
        "**Autobiography features:** first person (I), personal feelings and memories, reflection (\"Looking back, I realise…\"), and a personal voice. It's honest from one side, which means it can also be biased.",
        "A **memoir** is like an autobiography but focuses on one part of a life, such as a childhood or a journey.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "biography.bias",
        question: "Why might an autobiography be less objective than a biography?",
        options: [
          { text: "People may present their own lives in a favourable or selective way", correct: true, feedback: "Yes. They choose what to include and how to describe it." },
          { text: "Autobiographies are always invented", feedback: "They're true accounts, but from one viewpoint." },
          { text: "Biographies have no viewpoint", feedback: "Biographers also make choices, but they're outside the story." },
          { text: "Autobiographies don't use facts", feedback: "They do." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Context** is when, where and why a text was written. It shapes meaning: a letter written during a war, a diary from a time when girls couldn't attend school, or a speech made before a big change all mean more when you know their context.",
        "Readers' context matters too: a text about phones from 1995 reads very differently today. Ask: what was happening when this was written, and how might attitudes have changed?",
      ],
    },
    {
      type: "trap",
      messages: ["A story written 100 years ago describes a journey from London to Mumbai taking several weeks by ship. A student calls the writer \"wrong\" because you can fly in hours."],
      question: {
        kind: "mcq",
        id: "biography.context",
        question: "What has the student missed?",
        options: [
          { text: "The context: when it was written, that was how long the journey took", correct: true, feedback: "Yes. Read texts in their context before judging them." },
          { text: "Nothing: the writer is wrong", feedback: "It was accurate for its time." },
          { text: "Ships are faster than planes", feedback: "No." },
          { text: "It's a myth", feedback: "It's a realistic account of its time." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Rewrite as biography (third person): \"I started painting at seven. My first exhibition, in 2010, changed my life.\" (The artist is called Lena Okafor.)",
      steps: [
        "Change I to her name or she; my to her.",
        "Keep the facts, dates and order.",
        "A biographer might add a judgement.",
      ],
      answer: "Lena Okafor began painting at the age of seven. Her first exhibition, in 2010, proved to be the turning point of her career.",
    },
    {
      type: "explain-it",
      id: "biography.teach",
      prompt: "Teach it: compare a biography and an autobiography, and explain why context matters when reading either.",
      modelAnswer:
        "A biography is written by someone else in the third person and often uses research, quotations and the writer's judgement; an autobiography is written by the person in the first person, with personal memories and feelings, but it can be selective or biased. Context, when and where it was written, matters because events, opportunities and attitudes of that time shape what the person did and how it is described.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "biography.exam-sort",
          question: "Biography or autobiography?",
          columns: ["Biography", "Autobiography"],
          rows: [
            { label: "\"I will never forget my first day at work.\"", answer: [1] },
            { label: "\"He was born in Nairobi in 1962.\"", answer: [0] },
            { label: "\"Friends describe her as fearless.\"", answer: [0] },
            { label: "\"Looking back, I wish I had listened.\"", answer: [1] },
          ],
          explanation: "First person and reflection = autobiography; third person and others' views = biography.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "biography.exam-tap",
          question: "Tap the word that shows this is written in the third person.",
          text: "In 1990, [she] became the first woman in her town to qualify as a pilot.",
          explanation: "She shows someone else is telling the life story.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "biography.exam-short",
          question: "Explain what context means and why it matters when reading a diary written 80 years ago. [2]",
          modelAnswer: "Context is the time, place and circumstances in which a text was written.\nKnowing it helps the reader understand the events, attitudes and language of that time, instead of judging them by today's standards.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Biography", meaning: "A life story written by someone else, in the third person." },
        { term: "Autobiography", meaning: "A person's account of their own life, in the first person." },
        { term: "Memoir", meaning: "An autobiographical account of one part of a life." },
        { term: "Context", meaning: "When, where and why a text was written (and read)." },
      ],
      points: [
        "Both: usually chronological, factual, key events and dates.",
        "Biography: third person, research, quotations, the writer's judgement.",
        "Autobiography: first person, memories, feelings, reflection; may be selective.",
        "Read texts in their context before judging them.",
      ],
      mistakes: ["Don't assume an autobiography is the whole, unbiased truth."],
      examTips: ["When a text is old, mention how its context shapes its meaning."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "biography.p-bi-person",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"I grew up beside the sea.\" What kind of life writing is this from?",
      "options": [
        {
          "text": "A biography",
          "feedback": "A biography uses he, she or they."
        },
        {
          "text": "An autobiography",
          "correct": true,
          "feedback": "Yes. The first person shows the writer is telling their own life."
        },
        {
          "text": "A recipe",
          "feedback": "No."
        },
        {
          "text": "A fable",
          "feedback": "A fable is invented."
        }
      ]
    },
    {
      "id": "biography.p-bi-memoir",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is a memoir?",
      "options": [
        {
          "text": "A life story by someone else",
          "feedback": "That's a biography."
        },
        {
          "text": "A personal account of one part of the writer's life",
          "correct": true,
          "feedback": "Yes. It's narrower than a full autobiography."
        },
        {
          "text": "A list of facts about a country",
          "feedback": "That's an information text."
        },
        {
          "text": "A made-up adventure",
          "feedback": "Memoirs are true."
        }
      ]
    },
    {
      "id": "biography.p-bi-context",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A diary from 1940 describes food being rationed. Why does knowing the context help?",
      "options": [
        {
          "text": "It doesn't matter when a text was written",
          "feedback": "Context shapes meaning."
        },
        {
          "text": "It means the writer was exaggerating",
          "feedback": "Rationing was real then."
        },
        {
          "text": "It explains why the writer had so little food and why they mention it so often",
          "correct": true,
          "feedback": "Yes. Context explains events and attitudes of the time."
        },
        {
          "text": "It proves the diary is invented",
          "feedback": "Context doesn't make it false."
        }
      ]
    },
    {
      "id": "biography.p-short-features",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two features of a biography. [2]",
      "modelAnswer": "Written in the third person (he, she, they).\nEvents in chronological order, with facts and dates.",
      "form": "short"
    },
    {
      "id": "biography.p-short-compare",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give one advantage and one disadvantage of an autobiography compared with a biography. [2]",
      "modelAnswer": "Advantage: it gives the person's own thoughts, feelings and memories.\nDisadvantage: it may be selective or biased, presenting the writer favourably.",
      "form": "short"
    },
    {
      "id": "biography.p-short-old",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "An old letter calls travelling by train \"astonishingly fast\". Explain how context helps a modern reader understand this. [3]",
      "modelAnswer": "When the letter was written, trains were new and much faster than horses.\nThe writer was amazed by something we now take for granted.\nReaders should judge the description by the standards of its time, not today's.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
