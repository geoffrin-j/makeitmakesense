import type { Topic } from "../../schema";

export const respondingToBooks: Topic = {
  id: "responding-to-books",
  title: "Choosing and responding to books",
  summary: "Reading for pleasure with purpose: choosing books (blurbs, genres, recommendations, trying something new), keeping a reading journal, and writing a personal response or review that gives a reasoned opinion.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Two reviews of the same novel:\n(a) \"It was boring.\"\n(b) \"The first half drags, with long descriptions of the farm, but the final chapters are gripping once the secret comes out.\""],
      question: {
        kind: "mcq",
        id: "responding-to-books.hook",
        question: "Which is more useful to another reader?",
        options: [
          { text: "(b): it gives a balanced, specific opinion with reasons", correct: true, feedback: "Yes. A good response tells readers why, not just what you thought." },
          { text: "(a): it's short and clear", feedback: "Clear, but there's no reason or detail." },
          { text: "Neither: opinions don't matter", feedback: "Personal responses are valued when they're supported." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Choosing books:** read the blurb and the first page; try a genre you haven't read; follow authors you liked; ask friends, librarians or teachers; look at award lists. Abandoning a book that isn't working for you is fine.",
        "**A reading journal:** note the title, your predictions, favourite quotations, questions, and how your view changes as you read.",
      ],
    },
    {
      type: "name-it",
      term: "Personal response",
      statement: "A personal response is your own reasoned view of a text: what you thought and felt, and why, supported by specific examples. A review adds a brief, spoiler-free summary and a recommendation for a particular kind of reader.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "responding-to-books.blurb",
        question: "What is a blurb mainly for?",
        options: [
          { text: "To interest readers by hinting at the story without giving away the ending", correct: true, feedback: "Yes. Blurbs persuade you to read the book." },
          { text: "To summarise the whole plot including the ending", feedback: "That would spoil it." },
          { text: "To list the chapters", feedback: "That's the contents page." },
          { text: "To give the author's biography only", feedback: "Some blurbs mention the author, but the main job is to hook readers." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Writing a review:** an opening that hooks; a short summary (no spoilers); your views on characters, plot, writing style and themes with examples; and a recommendation (*perfect for readers who love…*).",
        "**Be specific:** \"The dialogue is funny\" → \"The arguments between the twins are so sharp that I laughed aloud.\"",
      ],
    },
    {
      type: "trap",
      messages: ["A review ends: \"…and in the last chapter it turns out the teacher was the thief all along!\""],
      question: {
        kind: "mcq",
        id: "responding-to-books.spoiler",
        question: "What's the problem?",
        options: [
          { text: "It's a spoiler: it ruins the ending for future readers", correct: true, feedback: "Yes. Hint at twists (\"the ending will surprise you\") but don't reveal them." },
          { text: "Reviews shouldn't mention endings at all", feedback: "You can comment on how satisfying it is, without revealing it." },
          { text: "Nothing", feedback: "Readers won't thank you." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Turn this into a reasoned response: \"I liked the main character.\"",
      steps: [
        "Say what kind of character and why you liked them.",
        "Give a specific example from the book.",
        "Link it to the effect on you as a reader.",
      ],
      answer: "I admired Tomas because he keeps trying even when everyone doubts him: when he fails the trial for the team, he trains alone every morning. It made me want him to succeed, so I couldn't stop reading.",
    },
    {
      type: "explain-it",
      id: "responding-to-books.teach",
      prompt: "Teach it: what makes a good book review?",
      modelAnswer:
        "A good review hooks the reader, gives a short summary without spoilers, and gives a clear personal opinion on things like the characters, plot, style and themes, supported with specific examples. It is balanced, mentioning weaknesses as well as strengths, and ends with a recommendation saying what kind of reader would enjoy it.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "responding-to-books.exam-sort",
          question: "Which part of a review is each sentence?",
          columns: ["Summary", "Opinion with reason", "Recommendation"],
          rows: [
            { label: "Perfect for anyone who loves mysteries with a twist.", answer: [2] },
            { label: "Twelve-year-old Ana finds a map hidden in her grandmother's attic.", answer: [0] },
            { label: "The short chapters keep the pace fast, so it's hard to put down.", answer: [1] },
          ],
          explanation: "Summary (what it's about), opinion + reason, recommendation (who should read it).",
        },
        {
          format: "tap",
          kind: "tap",
          id: "responding-to-books.exam-tap",
          question: "Tap the word that shows this is a balanced view.",
          text: "The plot is gripping, [although] some characters feel flat.",
          explanation: "Although introduces a weakness alongside a strength.",
        },
        {
          format: "writing",
          kind: "written",
          id: "responding-to-books.exam-write",
          question: "Write a short review (5–6 sentences) of a book or film you know well. [4]",
          modelAnswer: "Gives a brief summary without spoilers.\nGives a clear personal opinion.\nSupports the opinion with a specific example.\nEnds with a recommendation for a type of reader or viewer.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Blurb", meaning: "A short description on a book's cover that hooks readers." },
        { term: "Personal response", meaning: "A reasoned view of a text, supported by examples." },
      ],
      points: [
        "Choose books: blurb, first page, new genres, recommendations, award lists.",
        "Reading journal: predictions, quotations, questions, changing views.",
        "Review: hook, spoiler-free summary, opinions + examples, recommendation.",
        "Be specific and balanced.",
      ],
      mistakes: ["Don't give spoilers.", "Don't give opinions without reasons."],
      examTips: ["Wide reading builds vocabulary and ideas for your own writing."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "responding-to-books.p-blurb",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What should a blurb avoid?",
      "options": [
        {
          "text": "Being interesting",
          "feedback": "It must be interesting."
        },
        {
          "text": "Mentioning the main character",
          "feedback": "Blurbs usually do."
        },
        {
          "text": "Hinting at a problem",
          "feedback": "That's what hooks readers."
        },
        {
          "text": "Revealing the ending",
          "correct": true,
          "feedback": "Yes. It should hook without spoiling."
        }
      ]
    },
    {
      "id": "responding-to-books.p-fix-review",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make the opinion balanced by adding *although*: \"The plot is exciting. The ending is rushed.\"",
      "fields": [
        {
          "answers": [
            "The plot is exciting, although the ending is rushed.",
            "Although the plot is exciting, the ending is rushed."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Although joins a strength and a weakness.",
      "form": "fix"
    },
    {
      "id": "responding-to-books.p-short-response",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two features of a good book review. [2]",
      "modelAnswer": "A short summary without spoilers.\nA clear opinion supported by specific examples, or a recommendation for a type of reader.",
      "form": "short"
    },
    {
      "id": "responding-to-books.p-write-review",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a short review (5 sentences) of a book, film or series you know. [4]",
      "modelAnswer": "Gives a brief summary without spoilers.\nGives a clear personal opinion.\nSupports it with a specific example.\nEnds with a recommendation.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
