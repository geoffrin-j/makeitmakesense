import type { Topic } from "../../schema";

export const skimmingScanning: Topic = {
  id: "skimming-scanning",
  title: "Skimming and scanning",
  summary: "Two fast reading skills: skimming for the gist and scanning for a detail. When to use each, and how they save time in a reading exam.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["You have a two-page article about a city marathon and one question: \"What time did the race start?\""],
      question: {
        kind: "mcq",
        id: "skimming-scanning.hook",
        question: "What's the fastest way to answer?",
        options: [
          { text: "Run your eyes down the page looking for a time, like 9:00 or \"o'clock\"", correct: true, feedback: "Yes. That's scanning: hunting for one specific detail without reading every word." },
          { text: "Read every word carefully from the start", feedback: "That works, but it's slow when you only need one fact." },
          { text: "Read only the title", feedback: "The title rarely gives a detail like the start time." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Skimming and scanning",
      statement: "Skimming is reading quickly to get the general idea (the gist). Scanning is searching quickly for a specific detail, such as a name, number, date or key word.",
    },
    {
      type: "chat",
      messages: [
        "**Skim** to find out what a text is about: read the title, headings, first and last paragraphs, and the first sentence of each paragraph (the topic sentences).",
        "**Scan** to find a fact: decide what it looks like (a number, a capital letter for a name, a key word from the question), then sweep your eyes over the text until you spot it. Then read that part carefully.",
        "In an exam: skim the whole text first so you know its shape, then scan for each question's answer.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "skimming-scanning.which",
        question: "You need to know what an article is mainly about before answering questions on it. Which skill?",
        options: [
          { text: "Skimming", correct: true, feedback: "Yes. Skimming gives you the gist and the structure." },
          { text: "Scanning", feedback: "Scanning finds one detail; here you want the overall idea." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student scans for the word \"cost\" to answer \"How much did the tickets cost?\", but the text says \"Entry was priced at $12.\""],
      question: {
        kind: "mcq",
        id: "skimming-scanning.synonym",
        question: "What should they have scanned for?",
        options: [
          { text: "A number or a price sign, and words with similar meanings (price, priced, fee)", correct: true, feedback: "Yes. Texts often use synonyms of the question's words, so scan for the kind of answer too." },
          { text: "Only the exact word cost", feedback: "The text never uses cost, so the answer would be missed." },
          { text: "The first sentence", feedback: "The answer could be anywhere." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Text: \"The Riverside Book Festival returns this weekend. More than 40 authors will appear across three days, from Friday 12 to Sunday 14 May. Tickets cost $5 for adults; children go free.\" Find: (a) the gist; (b) how many authors.",
      steps: [
        "(a) Skim the first sentence and the overall content: a book festival is happening this weekend.",
        "(b) Scan for a number linked to authors: \"More than 40 authors\".",
      ],
      answer: "(a) It's an announcement about a book festival this weekend. (b) More than 40.",
    },
    {
      type: "explain-it",
      id: "skimming-scanning.teach",
      prompt: "Teach it: explain the difference between skimming and scanning, and when you'd use each in a reading exam.",
      modelAnswer:
        "Skimming means reading quickly for the general idea, by looking at the title, headings and the first sentences of paragraphs; I'd use it first to understand what the whole text is about. Scanning means searching quickly for one specific detail, like a date, number or name; I'd use it for questions that ask for a particular fact, then read that part closely.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "skimming-scanning.exam-tap",
          question: "Scan the text: tap the word that tells you how long the bridge is.",
          text: "The new bridge, opened in March, stretches [800] metres across the bay and carries 20,000 cars a day.",
          explanation: "Scan for a number next to a length word (metres): 800 metres.",
        },
        {
          format: "sort",
          kind: "grid",
          id: "skimming-scanning.exam-sort",
          question: "Skim or scan?",
          columns: ["Skim", "Scan"],
          rows: [
            { label: "Find the date of the concert", answer: [1] },
            { label: "Get a sense of what a leaflet is about", answer: [0] },
            { label: "Find the name of the winner", answer: [1] },
            { label: "Decide if a website is useful for your project", answer: [0] },
          ],
          explanation: "Specific details = scan; general idea = skim.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "skimming-scanning.exam-first",
          question: "When skimming an article, which parts give you the most information quickly?",
          options: [
            { text: "The title, headings and first sentence of each paragraph", correct: true, feedback: "Yes. They carry the main ideas." },
            { text: "The middle of each paragraph", feedback: "That's usually detail and examples." },
            { text: "Every adjective", feedback: "Adjectives won't give you the gist." },
            { text: "The last word of each line", feedback: "That tells you nothing useful." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Skimming", meaning: "Reading quickly for the general idea (gist)." },
        { term: "Scanning", meaning: "Searching quickly for a specific detail." },
      ],
      points: [
        "Skim: title, headings, first and last paragraphs, first sentence of each paragraph.",
        "Scan: decide what the answer looks like (number, name, key word), then sweep for it.",
        "Scan for synonyms of the question's words, not just the exact word.",
        "Exam: skim the whole text first, then scan for each answer and read that part closely.",
      ],
      mistakes: ["Don't scan only for the exact word in the question."],
      examTips: ["After scanning to the right place, slow down and read the sentence carefully before you answer."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "skimming-scanning.p-skim",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You want the general idea of a long article. What do you read first?",
      "options": [
        {
          "text": "The title, headings and first sentence of each paragraph",
          "correct": true,
          "feedback": "Yes: that's skimming."
        },
        {
          "text": "The longest paragraph",
          "feedback": "Length doesn't show the main idea."
        },
        {
          "text": "Every word from the start",
          "feedback": "That's close reading, not skimming."
        },
        {
          "text": "Only the last line",
          "feedback": "That gives very little."
        }
      ]
    },
    {
      "id": "skimming-scanning.p-synonym",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Question: \"How much does entry cost?\" The text says \"Admission is free.\" What should you have scanned for?",
      "options": [
        {
          "text": "Words in capitals",
          "feedback": "Not a reliable clue here."
        },
        {
          "text": "Only the word cost",
          "feedback": "The text never uses cost."
        },
        {
          "text": "Price words and synonyms, like admission, free, fee or a number",
          "correct": true,
          "feedback": "Yes. Texts often use different words from the question."
        },
        {
          "text": "The first sentence only",
          "feedback": "The answer could be anywhere."
        }
      ]
    },
    {
      "id": "skimming-scanning.p-tap-time",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Scan the text: tap the time the boats sail.",
      "text": "More than 60 boats will sail past the old lighthouse at [9] p.m.",
      "explanation": "Scan for a time: 9 p.m.",
      "form": "tap"
    },
    {
      "id": "skimming-scanning.p-sort-skim-scan",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Skim or scan?",
      "columns": [
        "Skim",
        "Scan"
      ],
      "rows": [
        {
          "label": "Find the price of a ticket",
          "answer": [
            1
          ]
        },
        {
          "label": "Get the gist of a news story",
          "answer": [
            0
          ]
        },
        {
          "label": "Find a phone number",
          "answer": [
            1
          ]
        },
        {
          "label": "Decide what a leaflet is about",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Details = scan; general idea = skim.",
      "form": "table"
    },
    {
      "id": "skimming-scanning.p-fix-date",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "From the festival text: on which day of the week is the festival? Type one word.",
      "fields": [
        {
          "answers": [
            "Saturday"
          ],
          "format": "text"
        }
      ],
      "explanation": "Saturday 4 June.",
      "form": "fix"
    },
    {
      "id": "skimming-scanning.p-short-skim-scan",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain the difference between skimming and scanning. [2]",
      "modelAnswer": "Skimming is reading quickly to get the general idea of a text.\nScanning is searching quickly for one specific detail, such as a date, name or number.",
      "form": "short"
    },
    {
      "id": "skimming-scanning.p-write-guide",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write three tips (one sentence each) for a younger student on finding information quickly in a text. [3]",
      "modelAnswer": "Gives a skimming tip (e.g. read headings and first sentences).\nGives a scanning tip (e.g. look for numbers, names or key words and their synonyms).\nGives a tip about reading the found part carefully before answering.",
      "form": "writing"
    },
    {
      "id": "skimming-scanning.p-st-festival",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Read the notice.\n\"The Harbour Lights Festival returns on Saturday 4 June. More than 60 boats, strung with lanterns, will sail past the old lighthouse at 9 p.m. Entry is free, but visitors are asked to arrive early, as roads close at 7 p.m.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "skimming-scanning.p-st-festival-1",
          "question": "Tap the date of the festival's day.",
          "text": "The Harbour Lights Festival returns on Saturday [4] June.",
          "explanation": "Scan for a date: 4 June.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "skimming-scanning.p-st-festival-2",
          "question": "What is the notice mainly about?",
          "options": [
            {
              "text": "An evening boat festival with lanterns",
              "correct": true,
              "feedback": "Yes: the gist."
            },
            {
              "text": "A lighthouse for sale",
              "feedback": "Not mentioned."
            },
            {
              "text": "A sailing race",
              "feedback": "The boats sail past; it isn't a race."
            },
            {
              "text": "Road repairs",
              "feedback": "Road closures are a detail."
            }
          ]
        },
        {
          "kind": "written",
          "id": "skimming-scanning.p-st-festival-3",
          "question": "Why are visitors asked to arrive early?",
          "modelAnswer": "Because the roads close at 7 p.m.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
