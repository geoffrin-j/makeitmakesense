import type { Topic } from "../../schema";

export const layoutPresentation: Topic = {
  id: "layout-presentation",
  title: "Layout and presentation",
  summary: "Presenting writing so it's easy to read: headings, subheadings and bullet points, fonts and emphasis, images and captions, slides for a talk, and neat, legible handwriting.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["A presentation slide has 150 words in small text, three fonts and a bright patterned background."],
      question: {
        kind: "mcq",
        id: "layout-presentation.hook",
        question: "What will the audience do?",
        options: [
          { text: "Struggle to read it and stop listening to the speaker", correct: true, feedback: "Yes. Layout should help the reader, not compete with the message." },
          { text: "Read every word carefully", feedback: "Few people can read that much while listening." },
          { text: "Be impressed by the effort", feedback: "Clutter usually confuses." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Organising features:** a clear **title**; **subheadings** to divide sections; **bullet points** or numbered lists for steps and key points; **white space** so the page breathes.",
        "**Emphasis:** **bold** for key terms, *italics* for titles of books and films. Use one or two clear fonts. Don't underline and capitalise everything.",
      ],
    },
    {
      type: "name-it",
      term: "Presentational features",
      statement: "Presentational features are the layout choices that make a text clear and easy to navigate: titles, subheadings, bullet points, fonts and emphasis, images with captions, and white space. Choose them to suit the form, purpose and audience.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "layout-presentation.slides",
        question: "Which is the best guideline for presentation slides?",
        options: [
          { text: "A few key words or one image per slide; say the detail aloud", correct: true, feedback: "Yes. Slides support the speaker; they don't replace them." },
          { text: "Put your whole speech on the slides", feedback: "The audience would read instead of listening." },
          { text: "Use as many colours and animations as possible", feedback: "That distracts." },
          { text: "Use very small text to fit more", feedback: "It must be readable from the back." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Images:** choose ones that add information or emotion, and give them **captions**. A chart can show numbers more clearly than a paragraph.",
        "**Handwriting:** in exams, examiners can only mark what they can read. Write clearly, cross out neatly with one line, and leave a line between paragraphs.",
      ],
    },
    {
      type: "trap",
      messages: ["In a formal report, a student puts every heading in a different colour and font \"to make it fun\"."],
      question: {
        kind: "mcq",
        id: "layout-presentation.report",
        question: "What's wrong?",
        options: [
          { text: "It doesn't suit the form: a report needs consistent, clear headings", correct: true, feedback: "Yes. Consistent formatting helps readers see the structure." },
          { text: "Reports can't have headings", feedback: "They should have headings." },
          { text: "Nothing", feedback: "Inconsistency makes it harder to read." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Improve the layout of this text for a school website: \"The book fair is on Tuesday and Wednesday from 3 to 5 in the library and you can buy books from £2 and there will be a reading competition and author visit on Wednesday.\"",
      steps: [
        "Add a title.",
        "Split the details into short points.",
        "Bold the key information (dates, times).",
      ],
      answer: "Book Fair This Week\n• **When:** Tuesday and Wednesday, 3–5 p.m.\n• **Where:** the library\n• Books from £2\n• Wednesday: reading competition and an author visit",
    },
    {
      type: "explain-it",
      id: "layout-presentation.teach",
      prompt: "Teach it: how can layout help a reader?",
      modelAnswer:
        "Layout helps readers find and follow information. A clear title and subheadings show the structure, bullet points break up key details, and bold text highlights important terms. White space, consistent fonts and images with captions make a page easier to read, and slides should use few words so the audience listens to the speaker.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "layout-presentation.exam-sort",
          question: "Which feature fits each job?",
          columns: ["Subheading", "Bullet points", "Caption"],
          rows: [
            { label: "Explaining what a photo shows", answer: [2] },
            { label: "Listing the steps for a fire drill", answer: [1] },
            { label: "Dividing a leaflet into sections", answer: [0] },
          ],
          explanation: "Each presentational feature has a job.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "layout-presentation.exam-tap",
          question: "Tap the book title that should be in italics.",
          text: "My favourite novel is [The Silent Lake] by an author from my city.",
          explanation: "Titles of books and films are written in italics (or underlined in handwriting).",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "layout-presentation.exam-short",
          question: "Give two tips for designing clear slides for a class talk. [2]",
          modelAnswer: "Use only a few key words or one image per slide.\nUse a large, clear font and simple colours so it can be read from the back.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Presentational features", meaning: "Layout choices that make a text clear: headings, bullets, fonts, images, white space." }],
      points: [
        "Title, subheadings, bullet points, white space.",
        "Bold for key terms; italics for book and film titles.",
        "Images with captions; charts for numbers.",
        "Slides: few words, big font, simple design.",
        "Legible handwriting; neat crossings-out.",
      ],
      mistakes: ["Don't clutter slides or mix lots of fonts."],
      examTips: ["In a leaflet task, headings and bullet points show you know the form."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "layout-presentation.p-italics",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How should the title of a novel be shown in typed work?",
      "options": [
        {
          "text": "All in lower case",
          "feedback": "No."
        },
        {
          "text": "In italics",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "In brackets",
          "feedback": "No."
        },
        {
          "text": "In speech marks only",
          "feedback": "Italics are usual for titles of whole works."
        }
      ]
    },
    {
      "id": "layout-presentation.p-slides",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A slide has 120 words. What is the best fix?",
      "options": [
        {
          "text": "Read it out word for word",
          "feedback": "The audience will switch off."
        },
        {
          "text": "Add more colours",
          "feedback": "That adds clutter."
        },
        {
          "text": "Cut it to a few key words or an image and say the detail aloud",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Make the font smaller",
          "feedback": "That makes it harder to read."
        }
      ]
    },
    {
      "id": "layout-presentation.p-tap-title",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the film title that should be in italics.",
      "text": "Last night we watched [The Long Road Home] at the cinema.",
      "explanation": "Titles of films are written in italics.",
      "form": "tap"
    },
    {
      "id": "layout-presentation.p-sort-features",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which feature does each job?",
      "columns": [
        "Title",
        "Subheading",
        "Caption"
      ],
      "rows": [
        {
          "label": "Names the whole leaflet",
          "answer": [
            0
          ]
        },
        {
          "label": "Divides it into sections",
          "answer": [
            1
          ]
        },
        {
          "label": "Explains a photo",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Presentational features.",
      "form": "table"
    },
    {
      "id": "layout-presentation.p-short-why",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why do leaflets use subheadings and bullet points? [2]",
      "modelAnswer": "Subheadings divide the information so readers can find what they need.\nBullet points break information into short, easy-to-read points.",
      "form": "short"
    },
    {
      "id": "layout-presentation.p-write-layout",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Lay out this information for a noticeboard with a title and bullet points: \"Chess club meets Mondays at lunch in Room 4, all levels welcome, bring a friend.\" [3]",
      "modelAnswer": "Adds a clear title.\nBreaks the information into bullet points.\nKeeps all the key details (when, where, who).",
      "form": "writing"
    },
    {
      "id": "layout-presentation.p-st-poster",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the description of a poster.\n\"White text on a pale yellow background. Six different fonts. No title. A tiny photo in one corner.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "layout-presentation.p-st-poster-1",
          "question": "Is each a problem?",
          "columns": [
            "Problem",
            "Not a problem"
          ],
          "rows": [
            {
              "label": "White text on pale yellow",
              "answer": [
                0
              ]
            },
            {
              "label": "Six different fonts",
              "answer": [
                0
              ]
            },
            {
              "label": "A photo",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Readability matters.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "layout-presentation.p-st-poster-2",
          "question": "Which change would help most?",
          "options": [
            {
              "text": "Remove all text",
              "feedback": "No."
            },
            {
              "text": "Shrink the photo",
              "feedback": "It's already tiny."
            },
            {
              "text": "Add more fonts",
              "feedback": "Worse."
            },
            {
              "text": "Add a clear, bold title",
              "correct": true,
              "feedback": "Yes. Readers need to know what it's about."
            }
          ]
        },
        {
          "kind": "written",
          "id": "layout-presentation.p-st-poster-3",
          "question": "Suggest one more improvement and explain it. [1]",
          "modelAnswer": "A specific improvement with a reason, e.g. use dark text on a light background so it's easy to read.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
