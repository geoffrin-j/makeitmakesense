import type { Topic } from "../../schema";

export const articles: Topic = {
  id: "articles",
  title: "Articles",
  summary: "Writing magazine and newspaper articles: catchy headline, engaging opening, a clear line of argument or information, and a voice that suits the readers.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Two article openings for a school magazine:\n(a) \"This article is about phones.\"\n(b) \"Your phone probably buzzes dozens of times a day. How many of those buzzes actually matter?\""],
      question: {
        kind: "mcq",
        id: "articles.hook",
        question: "Which makes readers want to keep going?",
        options: [
          { text: "(b)", correct: true, feedback: "Yes. A surprising fact and a direct question pull the reader in." },
          { text: "(a)", feedback: "It announces the topic but gives no reason to read on." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Article",
      statement: "An article is written for a magazine, newspaper or website. It has a headline (and often a subheading), an engaging opening, well-developed paragraphs, and a voice suited to its readers, and it may inform, argue or entertain.",
    },
    {
      type: "chat",
      messages: [
        "**Headline:** short and catchy: a pun, alliteration, a question or a bold claim (\"Switch Off to Switch On\").",
        "**Opening:** hook with a fact, a question, a short anecdote or a bold statement.",
        "**Body:** one point per paragraph with examples, facts or quotations; vary sentences. **Ending:** a strong final thought or call to action.",
        "**Voice:** for a school magazine, lively and direct (\"you\"); for a newspaper, more formal.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "articles.headline",
        question: "Which is the best headline for an article encouraging students to try volunteering?",
        options: [
          { text: "Give a Little, Gain a Lot", correct: true, feedback: "Yes. Short, catchy and it hints at the message." },
          { text: "An Article About Volunteering", feedback: "Flat and obvious." },
          { text: "Volunteering", feedback: "One word, no hook." },
          { text: "Some Information Regarding Volunteer Opportunities", feedback: "Too dull for a magazine." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student writes an article for a school magazine in the style of a formal legal report, full of \"heretofore\" and \"aforementioned\"."],
      question: {
        kind: "mcq",
        id: "articles.voice",
        question: "What's the problem?",
        options: [
          { text: "The voice doesn't suit the audience: students want a lively, readable style", correct: true, feedback: "Yes. Match the voice to the publication and readers." },
          { text: "Articles must be in slang", feedback: "Lively doesn't mean slang; it means engaging." },
          { text: "Nothing: formal is always better", feedback: "Not for this audience." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Plan an article for a school magazine: \"Why we should all try a new sport this year\".",
      steps: [
        "Headline: \"New Year, New Game\". Opening hook: \"When did you last try something for the very first time?\"",
        "Body: ¶ health and fitness; ¶ making friends; ¶ learning resilience (with a short example of a student).",
        "Ending: a call to action: \"Sign-ups for the taster sessions close on Friday: grab your trainers.\"",
      ],
      answer: "Catchy headline → question hook → three developed benefit paragraphs → call to action.",
    },
    {
      type: "explain-it",
      id: "articles.teach",
      prompt: "Teach it: what features make a good magazine article?",
      modelAnswer:
        "A catchy headline (using a pun, alliteration or a question), an engaging opening that hooks the reader with a fact, question or anecdote, well-developed paragraphs with one main point each supported by examples, a voice that suits the readers (lively and direct for a school magazine), and a strong ending such as a final thought or call to action.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "articles.exam-sort",
          question: "Which hooking technique does each opening use?",
          columns: ["Surprising fact", "Question", "Anecdote"],
          rows: [
            { label: "Last summer, my cousin spent a week without her phone.", answer: [2] },
            { label: "Teenagers spend over seven hours a day on screens.", answer: [0] },
            { label: "What would you do with an extra hour every day?", answer: [1] },
          ],
          explanation: "Three ways to hook a reader.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "articles.exam-tap",
          question: "Tap the word that makes this headline alliterative.",
          text: "Plastic-Free Fridays: A [Fresh] Start",
          explanation: "Free, Fridays and Fresh repeat the f sound.",
        },
        {
          format: "writing",
          kind: "written",
          id: "articles.exam-write",
          question: "Write the headline and first two paragraphs of a school magazine article persuading students to read more books. [5]",
          modelAnswer: "Writes a catchy headline.\nOpens with an engaging hook (fact, question or anecdote).\nThe second paragraph develops one clear point with an example.\nUses a lively voice suited to students.\nWriting is accurate and organised in paragraphs.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Article", meaning: "A piece for a magazine, newspaper or website that informs, argues or entertains." }],
      points: [
        "Catchy headline (pun, alliteration, question).",
        "Hooking opening: fact, question, anecdote, bold statement.",
        "One point per paragraph, with evidence; vary sentences.",
        "Voice suits the readers; strong ending or call to action.",
      ],
      mistakes: ["Don't announce (\"This article is about…\").", "Don't use a voice that doesn't suit the audience."],
      examTips: ["IGCSE article tasks reward a clear sense of audience: decide who reads the publication first."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "articles.p-headline",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the best headline for an article about a school garden?",
      "options": [
        {
          "text": "Garden",
          "feedback": "No hook."
        },
        {
          "text": "An Article",
          "feedback": "Flat."
        },
        {
          "text": "Information About the Garden Project",
          "feedback": "Dull."
        },
        {
          "text": "Growing Minds, One Seed at a Time",
          "correct": true,
          "feedback": "Yes: catchy."
        }
      ]
    },
    {
      "id": "articles.p-tap-hook",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that makes this article opening a question hook.",
      "text": "[What] would you do with an extra hour every day?",
      "explanation": "A question opening.",
      "form": "tap"
    },
    {
      "id": "articles.p-short-article",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three features of an effective magazine article. [3]",
      "modelAnswer": "A catchy headline.\nAn engaging opening hook (fact, question or anecdote).\nA voice suited to the readers and a strong ending or call to action (with developed paragraphs).",
      "form": "short"
    },
    {
      "id": "articles.p-write-article",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a school magazine article (headline + 3 short paragraphs) about why students should try volunteering. [5]",
      "modelAnswer": "Writes a catchy headline.\nOpens with an engaging hook.\nDevelops at least two benefits with examples.\nUses a lively voice suited to students.\nEnds with a call to action.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
