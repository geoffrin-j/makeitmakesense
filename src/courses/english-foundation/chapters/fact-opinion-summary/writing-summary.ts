import type { Topic } from "../../schema";

export const writingSummary: Topic = {
  id: "writing-summary",
  title: "Writing a summary",
  summary: "Picking out the key points for a given focus, cutting examples and repetition, using your own words, and staying within a word limit.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A friend asks what a two-hour film was about. You talk for forty minutes, scene by scene."],
      question: {
        kind: "mcq",
        id: "writing-summary.hook",
        question: "What went wrong?",
        options: [
          { text: "That's a retelling, not a summary: a summary gives only the key points, briefly", correct: true, feedback: "Yes. A summary keeps what matters and cuts the rest." },
          { text: "Nothing: more detail is always better", feedback: "Your friend wanted the gist, not the whole film again." },
          { text: "You should have used quotations", feedback: "A summary uses your own words, not quotations." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Summary",
      statement: "A summary is a short version of a text that gives only the key points relevant to a focus, in your own words, without examples, repetition or your own opinions.",
    },
    {
      type: "chat",
      messages: [
        "**Step 1: Read the focus.** \"Summarise the benefits of…\" means only benefits: skip everything else.",
        "**Step 2: Find the key points.** Underline each separate point that fits the focus. Skip examples, quotations, figures that just illustrate, and repetition.",
        "**Step 3: Write in your own words**, in clear sentences, joining points with connectives. Group similar points. Keep to the word limit, and don't add your opinion.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "writing-summary.cut",
        question: "Summarising the benefits of walking to school, which sentence would you leave out?",
        options: [
          { text: "My friend Ali walks with his grandmother every morning.", correct: true, feedback: "Yes. It's an example (and not a benefit). Summaries skip examples." },
          { text: "Walking improves fitness.", feedback: "That's a key benefit." },
          { text: "It reduces traffic near the school.", feedback: "Another key benefit." },
          { text: "Students arrive more alert.", feedback: "Another key benefit." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student's summary: \"The writer says that bees are 'vital to farming' and 'pollinate about a third of the crops we eat'. I think we should protect them.\""],
      question: {
        kind: "mcq",
        id: "writing-summary.copy",
        question: "What two things are wrong?",
        options: [
          { text: "It copies quotations instead of using own words, and adds an opinion", correct: true, feedback: "Yes. Rewrite: \"Bees are essential to farming because they pollinate around a third of our food crops.\" No \"I think\"." },
          { text: "It's too short and too formal", feedback: "The issues are copying and adding an opinion." },
          { text: "It mentions bees", feedback: "Bees are the topic." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Text: \"Libraries offer much more than books. They provide free internet, which helps people apply for jobs. Many run homework clubs, where students get help after school. Some, like the one on Park Street, even lend out tools and musical instruments. For lonely older people, the library can be a vital place to meet others.\" Summarise what libraries offer (about 40 words).",
      steps: [
        "Focus: what libraries offer.",
        "Key points: free internet (for job applications); homework help; lending tools and instruments; a social place for older people.",
        "Cut: \"like the one on Park Street\" (an example).",
        "Write in own words and combine.",
      ],
      answer: "As well as books, libraries offer free internet access that helps people find work and homework support for students after school. Some lend equipment such as tools and instruments, and they give lonely older people a place to socialise.",
    },
    {
      type: "explain-it",
      id: "writing-summary.teach",
      prompt: "Teach it: what should you include and leave out when writing a summary?",
      modelAnswer:
        "Include only the key points that match the focus of the question, written in your own words and joined into clear sentences. Leave out examples, quotations, repeated points, minor details and your own opinions, and keep within the word limit.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "writing-summary.exam-sort",
          question: "Summarising the dangers of sunbathing: keep or cut?",
          columns: ["Keep", "Cut"],
          rows: [
            { label: "Too much sun can cause skin cancer.", answer: [0] },
            { label: "My cousin went to Spain last summer.", answer: [1] },
            { label: "Sunburn damages the skin.", answer: [0] },
            { label: "Sunburn, in other words, harms your skin.", answer: [1] },
          ],
          explanation: "Keep key dangers; cut examples and repeated points.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "writing-summary.exam-best",
          question: "Text: \"The festival was a huge success. Over 10,000 people came, local businesses made record sales, and the town was in the national news.\" Which is the best summary?",
          options: [
            { text: "The festival succeeded: it drew big crowds, boosted local trade and gave the town national attention.", correct: true, feedback: "Yes. All key points, own words, concise." },
            { text: "Over 10,000 people came.", feedback: "Only one point." },
            { text: "The festival was a huge success and I'd love to go next year.", feedback: "Adds an opinion and misses the points." },
            { text: "\"The festival was a huge success.\"", feedback: "A quotation, and only one point." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "writing-summary.exam-write",
          question: "Text: \"Recycling saves energy because making things from recycled materials uses less power. It also reduces landfill, and it conserves raw materials like trees and metal ore.\" Summarise the benefits of recycling in your own words (no more than 25 words). [3]",
          modelAnswer: "Recycling uses less energy than making things from new materials.\nIt means less waste goes into landfill.\nIt saves natural resources such as wood and metal.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Summary", meaning: "A short version giving only the key points for a focus, in your own words." }],
      points: [
        "1 Read the focus. 2 Underline key points. 3 Write in your own words, grouping and linking points.",
        "Cut: examples, quotations, repetition, minor details, your opinions.",
        "Keep to the word limit.",
      ],
      mistakes: ["Don't copy whole phrases from the text.", "Don't include points outside the focus.", "Don't add \"I think\"."],
      examTips: ["IGCSE Paper 1 has a summary of 120 words or fewer: practise counting and trimming now."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "writing-summary.p-cut",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Summarising the benefits of exercise, which would you cut?",
      "options": [
        {
          "text": "It improves mood.",
          "feedback": "A key benefit."
        },
        {
          "text": "My uncle runs every Sunday in the park.",
          "correct": true,
          "feedback": "Yes: an example, and not a benefit."
        },
        {
          "text": "It helps sleep.",
          "feedback": "A key benefit."
        },
        {
          "text": "Exercise strengthens the heart.",
          "feedback": "A key benefit."
        }
      ]
    },
    {
      "id": "writing-summary.p-own-words",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why should a summary be in your own words?",
      "options": [
        {
          "text": "To add your opinions",
          "feedback": "Summaries don't include opinions."
        },
        {
          "text": "It shows you understand the text rather than just copying it",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Quotations aren't allowed in English",
          "feedback": "They are elsewhere; summaries rephrase."
        },
        {
          "text": "Own words are always shorter",
          "feedback": "Not always; the point is understanding."
        }
      ]
    },
    {
      "id": "writing-summary.p-sort-keep",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Summarising how to stay safe in the sun: keep or cut?",
      "columns": [
        "Keep",
        "Cut"
      ],
      "rows": [
        {
          "label": "Wear a hat.",
          "answer": [
            0
          ]
        },
        {
          "label": "My sister got sunburnt in Greece.",
          "answer": [
            1
          ]
        },
        {
          "label": "Drink plenty of water.",
          "answer": [
            0
          ]
        },
        {
          "label": "Use sun cream.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Keep advice; cut anecdotes.",
      "form": "table"
    },
    {
      "id": "writing-summary.p-fix-synonym",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Summarising \"The hall was absolutely packed with people\", type one word for packed in your own words.",
      "fields": [
        {
          "answers": [
            "full",
            "crowded",
            "busy"
          ],
          "format": "text"
        }
      ],
      "explanation": "Packed → full / crowded.",
      "form": "fix"
    },
    {
      "id": "writing-summary.p-short-steps",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Describe two steps in writing a good summary. [2]",
      "modelAnswer": "Read the focus and underline only the key points relevant to it.\nWrite those points in your own words, cutting examples, repetition and opinions (within the word limit).",
      "form": "short"
    },
    {
      "id": "writing-summary.p-write-summary",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Summarise in no more than 30 words: \"Cycling is good for your health because it strengthens your legs and heart. It is also cheap, and it doesn't pollute the air like cars do.\" [3]",
      "modelAnswer": "Includes the health benefit (legs and heart).\nIncludes that it's cheap.\nIncludes that it doesn't pollute, in own words within 30 words.",
      "form": "writing"
    },
    {
      "id": "writing-summary.p-write-summary-2",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Summarise the benefits of school gardens in no more than 40 words: \"School gardens teach students where food comes from. They encourage healthy eating, as students are more likely to try vegetables they have grown. Gardening also reduces stress, and working in teams builds friendships. One school in Accra even sells its produce to fund trips.\" [5]",
      "modelAnswer": "Includes learning where food comes from.\nIncludes healthier eating (trying vegetables they grow).\nIncludes reduced stress.\nIncludes teamwork and friendship.\nUses own words, leaves out the Accra example, and stays within 40 words.",
      "form": "writing"
    },
    {
      "id": "writing-summary.p-st-summary",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "Read the text.\n\"Public libraries are changing. Alongside books, many now offer free computer classes for older people, which help them stay in touch with family. Some run coding clubs for teenagers. In my town, the library even has a 3D printer! Libraries are also quiet, safe places to study.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "writing-summary.p-st-summary-1",
          "question": "Summarising how libraries are changing: keep or cut?",
          "columns": [
            "Keep",
            "Cut"
          ],
          "rows": [
            {
              "label": "Computer classes for older people",
              "answer": [
                0
              ]
            },
            {
              "label": "Coding clubs for teenagers",
              "answer": [
                0
              ]
            },
            {
              "label": "In my town, the library has a 3D printer!",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Keep general points; cut personal examples.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "writing-summary.p-st-summary-2",
          "question": "Which would NOT belong in an objective summary?",
          "options": [
            {
              "text": "Libraries offer computer classes.",
              "feedback": "A key point."
            },
            {
              "text": "They run coding clubs.",
              "feedback": "A key point."
            },
            {
              "text": "\"I think libraries are amazing.\"",
              "correct": true,
              "feedback": "Yes: an opinion."
            },
            {
              "text": "They are safe places to study.",
              "feedback": "A key point."
            }
          ]
        },
        {
          "kind": "written",
          "id": "writing-summary.p-st-summary-3",
          "question": "Write a summary of how libraries are changing in no more than 30 words.",
          "modelAnswer": "Mentions computer classes for older people (staying in touch).\nMentions coding clubs for teenagers.\nMentions libraries as safe study spaces, in own words, without the 3D-printer example, within 30 words.",
          "marks": 3
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
