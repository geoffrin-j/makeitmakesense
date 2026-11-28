import type { Topic } from "../../schema";

export const collatingSummarising: Topic = {
  id: "collating-summarising",
  title: "Collating and summarising",
  summary: "Gathering relevant points from one or more texts (collating), grouping them, and writing a concise summary in your own words that keeps to the focus of the question.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Task: \"Summarise the benefits of school gardens, using both articles.\" Article 1 is about gardens; Article 2 is about school meals and mentions a garden once."],
      question: {
        kind: "mcq",
        id: "collating-summarising.hook",
        question: "What should you take from Article 2?",
        options: [
          { text: "Only the points about the benefits of school gardens", correct: true, feedback: "Yes. The question's focus decides what's relevant, not the article's." },
          { text: "Everything about school meals", feedback: "Most of it isn't about gardens." },
          { text: "Nothing: it's the wrong article", feedback: "Its garden point may still be useful." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Collating** means gathering information from different places and combining it. Underline the key words of the question (*benefits*, *school gardens*), then highlight every relevant point in each text.",
        "**Group the points:** health benefits, learning benefits, social benefits. Merge repeated points from different texts into one.",
      ],
    },
    {
      type: "name-it",
      term: "Summary",
      statement: "A summary is a short, accurate account of the main points relevant to a focus, in your own words. Collate the relevant points (from one or several texts), group and combine them, leave out examples, repetition and opinions, and write concisely.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "collating-summarising.cut",
        question: "Which should you leave out of a summary?",
        options: [
          { text: "A detailed example, such as a quote from one student", correct: true, feedback: "Yes. Summaries keep the main point, not the illustration." },
          { text: "The main point that gardens improve diet", feedback: "That's a key point: keep it." },
          { text: "A point that answers the question", feedback: "Keep relevant points." },
          { text: "A point found in both texts", feedback: "Include it once." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Own words:** don't copy sentences. Change the structure and use general terms: *pupils grow tomatoes, beans and lettuce* → *pupils grow vegetables*.",
        "**Concise:** combine points in one sentence (*Gardens improve pupils' diet and fitness*), and use connectives to link ideas (*as well as*, *also*).",
      ],
    },
    {
      type: "trap",
      messages: ["A student's summary includes: \"I think every school should have a garden because they're amazing.\""],
      question: {
        kind: "mcq",
        id: "collating-summarising.opinion",
        question: "What's wrong?",
        options: [
          { text: "A summary reports the texts' points; your own opinion doesn't belong there", correct: true, feedback: "Yes. Stay objective." },
          { text: "Nothing", feedback: "The task didn't ask for your view." },
          { text: "It's too short", feedback: "The problem is that it's an opinion." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Collate and summarise the benefits of cycling: Text A: \"Cycling to school improves fitness and saves families bus fares.\" Text B: \"Students who cycle arrive more alert, and cycling cuts traffic pollution around schools.\"",
      steps: [
        "Collate: fitness; saves money; more alert; less pollution.",
        "Group: personal benefits (fitness, alertness, money) and wider benefits (pollution).",
        "Write concisely in your own words.",
      ],
      answer: "Cycling to school helps students become fitter and more alert in lessons, saves families money, and reduces pollution around schools.",
    },
    {
      type: "explain-it",
      id: "collating-summarising.teach",
      prompt: "Teach it: how do you write a summary using two texts?",
      modelAnswer:
        "Underline the focus of the question, then find and highlight every relevant point in both texts. Group similar points and merge any that appear in both. Leave out examples, repetition and opinions, then write the points concisely in your own words, combining them into linked sentences.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "collating-summarising.exam-sort",
          question: "Focus: why bees are important. Keep or cut?",
          columns: ["Keep", "Cut"],
          rows: [
            { label: "Bees pollinate many food crops.", answer: [0] },
            { label: "My uncle keeps bees in his garden.", answer: [1] },
            { label: "Honey is a valuable product.", answer: [0] },
            { label: "Bees have five eyes.", answer: [1] },
          ],
          explanation: "Keep points that answer the focus; cut anecdotes and irrelevant facts.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "collating-summarising.exam-tap",
          question: "Tap the general word that could replace the list in a summary.",
          text: "Students grow carrots, peas and onions. They are proud of their [vegetables].",
          explanation: "A general term (vegetables) keeps a summary concise.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "collating-summarising.exam-short",
          question: "Summarise in your own words (one or two sentences): \"Libraries lend books for free, offer quiet places to study, run clubs for children and give people without computers access to the internet.\" [3]",
          modelAnswer: "Mentions free access to books.\nMentions study space and activities such as clubs.\nMentions internet access for those without computers, in own words and concisely.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Collate", meaning: "Gather and combine information from different sources." },
        { term: "Summary", meaning: "A short account of the main relevant points in your own words." },
      ],
      points: [
        "Underline the focus; highlight relevant points in every text.",
        "Group and merge points.",
        "Cut examples, repetition, anecdotes and opinions.",
        "Own words; general terms; combine points.",
      ],
      mistakes: ["Don't copy sentences.", "Don't add your opinion."],
      examTips: ["IGCSE Paper 1 includes a summary question: this is the core skill."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "collating-summarising.p-own-words",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why should a summary be in your own words?",
      "options": [
        {
          "text": "It shows you've understood, and avoids copying",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Because quotations are banned everywhere",
          "feedback": "Quotations are fine in analysis, not summaries."
        },
        {
          "text": "Because the original is wrong",
          "feedback": "No."
        },
        {
          "text": "To make it longer",
          "feedback": "Summaries should be concise."
        }
      ]
    },
    {
      "id": "collating-summarising.p-collate",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You are summarising the dangers of noise pollution from two articles. Article B has a paragraph about the history of trains. What should you do?",
      "options": [
        {
          "text": "Include all of it",
          "feedback": "It's off the focus."
        },
        {
          "text": "Copy it word for word",
          "feedback": "Never copy."
        },
        {
          "text": "Leave it out unless it mentions the dangers of noise",
          "correct": true,
          "feedback": "Yes. Relevance to the focus decides."
        },
        {
          "text": "Ignore Article B entirely",
          "feedback": "It may have other relevant points."
        }
      ]
    },
    {
      "id": "collating-summarising.p-sort-summary",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Focus: how volunteering helps young people. Keep or cut?",
      "columns": [
        "Keep",
        "Cut"
      ],
      "rows": [
        {
          "label": "It builds confidence and communication skills.",
          "answer": [
            0
          ]
        },
        {
          "label": "My friend volunteers on Saturdays at the animal shelter near the station.",
          "answer": [
            1
          ]
        },
        {
          "label": "It can help with future job applications.",
          "answer": [
            0
          ]
        },
        {
          "label": "The shelter was founded in 1985.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Keep relevant points; cut anecdotes and irrelevant facts.",
      "form": "table"
    },
    {
      "id": "collating-summarising.p-fix-general",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Replace the list with one general word: \"She packed apples, bananas and oranges.\"",
      "fields": [
        {
          "answers": [
            "She packed fruit.",
            "She packed some fruit.",
            "She packed fruits."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A general term keeps a summary concise.",
      "form": "fix"
    },
    {
      "id": "collating-summarising.p-short-summary",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Summarise in one sentence: \"Walking to school improves fitness. It also helps the environment by reducing car journeys. Many pupils say they feel more awake in lessons after walking.\" [3]",
      "modelAnswer": "Mentions the benefit to fitness.\nMentions the environmental benefit of fewer car journeys.\nMentions feeling more alert in lessons, written concisely in own words.",
      "form": "short"
    },
    {
      "id": "collating-summarising.p-write-summary",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a two-sentence summary of a school day, in your own words, for someone who has never been to your school. [3]",
      "modelAnswer": "Gives the main parts of the day.\nUses own words concisely.\nLeaves out unimportant details.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
