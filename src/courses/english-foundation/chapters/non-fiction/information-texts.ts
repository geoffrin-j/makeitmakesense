import type { Topic } from "../../schema";

export const informationTexts: Topic = {
  id: "information-texts",
  title: "Information and explanation texts",
  summary: "Leaflets, factsheets and explanations: their layout features (headings, bullet points, diagrams), their neutral tone, and how they make complex ideas clear.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["A leaflet called \"Staying Safe in a Heatwave\" has a bold title, headings, bullet points and a box saying KEY TIP."],
      question: {
        kind: "mcq",
        id: "information-texts.hook",
        question: "Why use all those layout features?",
        options: [
          { text: "So readers can find and understand the information quickly", correct: true, feedback: "Yes. Information texts are designed to be scanned and understood fast." },
          { text: "To make it look like a story", feedback: "Stories don't use bullet points and headings like this." },
          { text: "To persuade readers to buy something", feedback: "It's informing, not selling." },
          { text: "To fill the page", feedback: "Each feature has a job." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Information and explanation texts",
      statement: "Information texts tell readers facts about a topic; explanation texts explain how or why something happens. Both use a clear, neutral tone and organisational features to help readers find and follow information.",
    },
    {
      type: "chat",
      messages: [
        "**Organisational (presentational) features:** title, headings and subheadings, bullet points or numbered lists, bold key words, diagrams, captions, fact boxes, a glossary.",
        "**Language features:** present tense (Bees collect nectar), technical vocabulary (pollen, nectar) explained clearly, a neutral and impersonal tone, facts and figures.",
        "**Explanations** add cause-and-effect connectives: because, so, as a result, this causes, which means.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "information-texts.feature",
        question: "Why does an information text often put key words in bold?",
        options: [
          { text: "To draw the reader's eye to important terms", correct: true, feedback: "Yes. Bold helps readers notice and find key ideas." },
          { text: "To show they are opinions", feedback: "Bold doesn't mark opinions." },
          { text: "To show they are quotations", feedback: "Quotation marks do that." },
          { text: "For decoration", feedback: "It has a practical purpose." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A factsheet about volcanoes says: \"Volcanoes are absolutely terrifying and everyone should be scared of them!\""],
      question: {
        kind: "mcq",
        id: "information-texts.tone",
        question: "What's wrong for an information text?",
        options: [
          { text: "It gives opinions in an emotional tone instead of neutral facts", correct: true, feedback: "Yes. A factsheet should say something like \"Volcanic eruptions can destroy towns and endanger lives.\"" },
          { text: "It's too short", feedback: "The tone is the issue." },
          { text: "Volcanoes aren't dangerous", feedback: "They can be: the problem is the opinionated tone." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Text: \"Why do we sweat? When the body gets too hot, sweat glands release water onto the skin. As the sweat evaporates, it takes heat away, which cools us down.\" Identify the type and three features.",
      steps: [
        "Type: an explanation text (it explains why something happens).",
        "Feature 1: a question as a heading (Why do we sweat?).",
        "Feature 2: cause-and-effect connectives (When…, As…, which…). Feature 3: present tense and technical words (sweat glands, evaporates).",
      ],
      answer: "An explanation text: question heading, cause-and-effect connectives, present tense with technical vocabulary.",
    },
    {
      type: "explain-it",
      id: "information-texts.teach",
      prompt: "Teach it: describe three features of an information text and explain why each helps the reader.",
      modelAnswer:
        "Headings and subheadings divide the information into sections so readers can find what they need quickly. Bullet points break facts into short, clear chunks that are easy to scan. A neutral, factual tone in the present tense makes the information clear and trustworthy, without opinions getting in the way.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "information-texts.exam-sort",
          question: "What job does each feature do?",
          columns: ["Organises sections", "Highlights key terms", "Shows something visually", "Explains a hard word"],
          rows: [
            { label: "Subheadings", answer: [0] },
            { label: "Bold words", answer: [1] },
            { label: "A labelled diagram", answer: [2] },
            { label: "A glossary", answer: [3] },
          ],
          explanation: "Each presentational feature helps readers in a different way.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "information-texts.exam-tap",
          question: "This is meant to be a neutral factsheet. Tap the word that breaks the neutral tone.",
          text: "The Nile is about 6,650 km long and flows through eleven countries. It is a [gorgeous] river.",
          explanation: "Gorgeous is an opinion; the rest is factual.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "information-texts.exam-short",
          question: "Why do explanation texts often use connectives such as *because* and *as a result*? [2]",
          modelAnswer: "Explanation texts show how or why something happens, step by step.\nCause-and-effect connectives show the links between each cause and its result, making the process easy to follow.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Information text", meaning: "Gives facts about a topic." },
        { term: "Explanation text", meaning: "Explains how or why something happens." },
        { term: "Presentational features", meaning: "Headings, bullet points, bold, diagrams, captions, fact boxes." },
      ],
      points: [
        "Neutral, factual tone; usually present tense; technical words explained.",
        "Explanations use cause-and-effect connectives.",
        "Every layout feature helps the reader find or follow information.",
      ],
      mistakes: ["Don't use emotive opinions in an information text."],
      examTips: ["When asked about presentation, name the feature and say how it helps the reader."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "information-texts.p-tone",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What tone does an information text usually use?",
      "options": [
        {
          "text": "Neutral and factual",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Angry",
          "feedback": "No."
        },
        {
          "text": "Emotional",
          "feedback": "No."
        },
        {
          "text": "Comic",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "information-texts.p-feature",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why do information texts use subheadings?",
      "options": [
        {
          "text": "To divide information into sections that are easy to find",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "For decoration only",
          "feedback": "No."
        },
        {
          "text": "To add suspense",
          "feedback": "No."
        },
        {
          "text": "To persuade",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "information-texts.p-tap-cause",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the cause-and-effect connective.",
      "text": "Ice melts [because] the temperature rises above zero.",
      "explanation": "Because shows cause.",
      "form": "tap"
    },
    {
      "id": "information-texts.p-sort-type",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which text type?",
      "columns": [
        "Information",
        "Persuasive",
        "News report"
      ],
      "rows": [
        {
          "label": "A factsheet about owls",
          "answer": [
            0
          ]
        },
        {
          "label": "A charity appeal",
          "answer": [
            1
          ]
        },
        {
          "label": "An article about yesterday's flood",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Inform, persuade, report.",
      "form": "table"
    },
    {
      "id": "information-texts.p-fix-feature",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the name for the bold title at the top of a news story.",
      "fields": [
        {
          "answers": [
            "headline"
          ],
          "format": "text"
        }
      ],
      "explanation": "A headline.",
      "form": "fix"
    },
    {
      "id": "information-texts.p-short-features",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two features of an information text and say how each helps the reader. [2]",
      "modelAnswer": "Subheadings divide the text so readers can find information quickly.\nBullet points (or bold words, diagrams) break information into clear, easy-to-scan chunks.",
      "form": "short"
    },
    {
      "id": "information-texts.p-write-factsheet",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a short factsheet (heading, two subheadings, 4–5 facts) about an animal you know. [4]",
      "modelAnswer": "Includes a clear title/heading.\nUses at least two subheadings to organise information.\nGives 4–5 accurate, relevant facts.\nKeeps a neutral, factual tone in the present tense.",
      "form": "writing"
    },
    {
      "id": "information-texts.p-st-leaflet",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "Read the leaflet extract.\n\"HOW TO SAVE WATER\n• Turn off the tap while brushing your teeth.\n• Take shorter showers.\n• Fix dripping taps.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "information-texts.p-st-leaflet-1",
          "question": "What is the purpose?",
          "options": [
            {
              "text": "To entertain",
              "feedback": "No."
            },
            {
              "text": "To inform and advise readers how to save water",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "To tell a story",
              "feedback": "No."
            },
            {
              "text": "To report news",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "grid",
          "id": "information-texts.p-st-leaflet-2",
          "question": "Which feature is each?",
          "columns": [
            "Heading",
            "Bullet point"
          ],
          "rows": [
            {
              "label": "HOW TO SAVE WATER",
              "answer": [
                0
              ]
            },
            {
              "label": "• Take shorter showers.",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Presentational features.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "information-texts.p-st-leaflet-3",
          "question": "Why are bullet points useful here?",
          "modelAnswer": "They break the advice into short, separate steps.\nReaders can scan and remember them quickly.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
