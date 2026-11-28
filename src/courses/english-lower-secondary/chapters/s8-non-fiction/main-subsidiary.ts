import type { Topic } from "../../schema";

export const mainSubsidiary: Topic = {
  id: "main-subsidiary",
  title: "Main and subsidiary points",
  summary: "Telling main points from supporting ones: claims vs examples, evidence, anecdotes and statistics; spotting topic sentences; and why the difference matters for summaries and for building your own arguments.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["\"Exercise improves mood. After a run, my sister always comes home smiling. Studies link regular activity with lower stress.\""],
      question: {
        kind: "mcq",
        id: "main-subsidiary.hook",
        question: "Which sentence is the main point?",
        options: [
          { text: "Exercise improves mood.", correct: true, feedback: "Yes. The other two support it: an anecdote and evidence." },
          { text: "After a run, my sister always comes home smiling.", feedback: "That's an anecdote supporting the point." },
          { text: "Studies link regular activity with lower stress.", feedback: "That's evidence supporting the point." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Main points** are the key ideas or claims: the things the writer wants you to remember. **Subsidiary points** support them: examples, explanations, evidence, statistics, anecdotes and quotations.",
        "**Clues:** main points are often in topic sentences and are general; subsidiary points are specific (*for example*, numbers, names, stories).",
      ],
    },
    {
      type: "name-it",
      term: "Main and subsidiary points",
      statement: "A main point is a key idea or claim; a subsidiary point develops or supports it with an example, evidence, explanation or anecdote. Summaries keep main points and drop most subsidiary ones; arguments need both.",
    },
    {
      type: "visual",
      visual: "main-points",
      caption: "Pick a paragraph and reveal which sentences are main points and which are support or off the point.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "main-subsidiary.which",
        question: "\"For instance, one town planted 1,000 trees and saw summer temperatures fall.\" What is this sentence?",
        options: [
          { text: "A subsidiary point: a specific example", correct: true, feedback: "Yes. For instance and the specific figure show it's supporting evidence." },
          { text: "The main point", feedback: "It's too specific to be the main claim." },
          { text: "A conclusion", feedback: "It's an example." },
          { text: "Irrelevant", feedback: "It supports a point about trees cooling towns." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**In summaries:** keep main points; leave out examples and anecdotes unless the question asks for them.",
        "**In your own arguments:** every main point needs subsidiary support. A main point with no evidence is just an assertion.",
      ],
    },
    {
      type: "trap",
      messages: ["A summary of an article about libraries includes: \"One library in Lagos has 40 beanbags.\""],
      question: {
        kind: "mcq",
        id: "main-subsidiary.summary",
        question: "Should it be there?",
        options: [
          { text: "No: it's a specific detail; the main point (libraries offer comfortable spaces) is what to keep", correct: true, feedback: "Yes. Summaries keep the general point, not the example." },
          { text: "Yes: all facts belong in a summary", feedback: "Summaries are selective." },
          { text: "Yes, because it has a number", feedback: "Numbers don't make it a main point." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Find the main points: \"Cycling to school has clear benefits. Riders arrive more alert; one teacher noticed her cycling students concentrate better. It's also cheaper: a bike costs less than a year of bus fares. Finally, fewer cars mean cleaner air outside schools.\"",
      steps: [
        "Overall claim: cycling to school has benefits.",
        "Main points: alertness, cost, cleaner air.",
        "Subsidiary: the teacher's observation, the bus-fare comparison.",
      ],
      answer: "Main points: cycling makes students more alert, it's cheaper, and it reduces pollution near schools. The teacher's observation and the bus-fare comparison are supporting details.",
    },
    {
      type: "explain-it",
      id: "main-subsidiary.teach",
      prompt: "Teach it: how can you tell a main point from a subsidiary point, and why does it matter?",
      modelAnswer:
        "A main point is a general key idea or claim, often in a topic sentence. A subsidiary point is more specific and supports it, such as an example, statistic, anecdote, quotation or explanation, often signalled by for example or a number. It matters because summaries should keep the main points and drop most of the detail, while your own arguments need both: claims backed by support.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "main-subsidiary.exam-sort",
          question: "Main point or subsidiary point?",
          columns: ["Main", "Subsidiary"],
          rows: [
            { label: "Social media can harm sleep.", answer: [0] },
            { label: "In one survey, 60% of teens said they used phones after midnight.", answer: [1] },
            { label: "It can also affect self-esteem.", answer: [0] },
            { label: "My friend deleted an app after feeling left out.", answer: [1] },
          ],
          explanation: "General claims are main; specific support is subsidiary.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "main-subsidiary.exam-tap",
          question: "Tap the phrase that signals a subsidiary point.",
          text: "Recycling saves energy. [For example], recycled aluminium needs far less power to produce.",
          explanation: "For example introduces supporting evidence.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "main-subsidiary.exam-short",
          question: "\"Zoos help conservation. Several species, such as the Arabian oryx, were saved from extinction through breeding programmes.\" Identify the main point and the subsidiary point. [2]",
          modelAnswer: "Main point: zoos help conservation.\nSubsidiary point: the example of species like the Arabian oryx saved through breeding programmes.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Main point", meaning: "A key idea or claim." },
        { term: "Subsidiary point", meaning: "A detail that supports a main point (example, evidence, anecdote)." },
      ],
      points: [
        "Main = general, often a topic sentence.",
        "Subsidiary = specific: for example, numbers, names, stories.",
        "Summaries: keep main points.",
        "Arguments: support every main point.",
      ],
      mistakes: ["Don't fill a summary with examples."],
      examTips: ["Underline the main point of each paragraph before summarising."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "main-subsidiary.p-main",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which sentence is most likely a main point?",
      "options": [
        {
          "text": "My uncle planted a tree in 1990.",
          "feedback": "An anecdote."
        },
        {
          "text": "Trees make cities healthier.",
          "correct": true,
          "feedback": "Yes. A general claim."
        },
        {
          "text": "For example, one oak shades a whole street.",
          "feedback": "That's an example."
        },
        {
          "text": "In one survey, 70% agreed.",
          "feedback": "Evidence."
        }
      ]
    },
    {
      "id": "main-subsidiary.p-summary",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In a summary, what should you usually leave out?",
      "options": [
        {
          "text": "Examples and anecdotes",
          "correct": true,
          "feedback": "Yes. Keep the main points."
        },
        {
          "text": "Key claims",
          "feedback": "Keep them."
        },
        {
          "text": "Main points",
          "feedback": "Keep them."
        },
        {
          "text": "The focus of the question",
          "feedback": "That guides the whole summary."
        }
      ]
    },
    {
      "id": "main-subsidiary.p-tap-example",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the phrase that signals a subsidiary point.",
      "text": "Bees are vital. [For instance], they pollinate many crops.",
      "explanation": "For instance introduces support.",
      "form": "tap"
    },
    {
      "id": "main-subsidiary.p-sort-ms",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Main or subsidiary?",
      "columns": [
        "Main",
        "Subsidiary"
      ],
      "rows": [
        {
          "label": "Reading improves vocabulary.",
          "answer": [
            0
          ]
        },
        {
          "label": "One study found readers knew more words.",
          "answer": [
            1
          ]
        },
        {
          "label": "My sister reads every night.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "General claims are main.",
      "form": "table"
    },
    {
      "id": "main-subsidiary.p-short-identify",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "\"Libraries are vital. They offer free books, quiet study space and internet access. One library in my town runs coding clubs every Saturday.\" Identify the main point, a subsidiary point, and which detail you'd cut from a summary. [3]",
      "modelAnswer": "Main point: libraries are vital.\nSubsidiary point: they offer free books, study space and internet access.\nCut: the specific coding club example (an anecdote).",
      "form": "short"
    },
    {
      "id": "main-subsidiary.p-st-para",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "Read the paragraph.\n\"Walking to school has real benefits. It improves fitness. For example, pupils who walk are often more active at break. It also saves money.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "main-subsidiary.p-st-para-1",
          "question": "Main or subsidiary?",
          "columns": [
            "Main",
            "Subsidiary"
          ],
          "rows": [
            {
              "label": "It improves fitness.",
              "answer": [
                0
              ]
            },
            {
              "label": "For example, pupils who walk are often more active at break.",
              "answer": [
                1
              ]
            },
            {
              "label": "It also saves money.",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Main points vs support.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "main-subsidiary.p-st-para-2",
          "question": "What is the overall claim?",
          "options": [
            {
              "text": "Money matters",
              "feedback": "That's one point."
            },
            {
              "text": "Walking to school has real benefits",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Schools are far away",
              "feedback": "Not stated."
            },
            {
              "text": "Pupils are active at break",
              "feedback": "That's an example."
            }
          ]
        },
        {
          "kind": "written",
          "id": "main-subsidiary.p-st-para-3",
          "question": "Which sentence would you leave out of a summary? [1]",
          "modelAnswer": "The example about pupils being more active at break.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
