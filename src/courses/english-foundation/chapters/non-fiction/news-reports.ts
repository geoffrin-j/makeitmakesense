import type { Topic } from "../../schema";

export const newsReports: Topic = {
  id: "news-reports",
  title: "News reports and articles",
  summary: "Headlines, the 5 Ws in the opening, quotations from witnesses, and the difference between a report that informs and an article or column that argues a view.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Headline: \"HERO TEEN SAVES DROWNING DOG\"\nFirst sentence: \"A 15-year-old student rescued a dog from the frozen river in Westbrook on Saturday morning after it fell through thin ice.\""],
      question: {
        kind: "mcq",
        id: "news-reports.hook",
        question: "What does the first sentence give you?",
        options: [
          { text: "Who, what, where, when and why: the key facts at once", correct: true, feedback: "Yes. News reports pack the 5 Ws into the opening so readers get the story immediately." },
          { text: "The writer's opinion of the teen", feedback: "It's factual; the headline does the dramatising." },
          { text: "A description of the weather", feedback: "Thin ice is mentioned, but as a cause." },
          { text: "A quotation", feedback: "No quotation yet." },
        ],
      },
    },
    {
      type: "name-it",
      term: "News report",
      statement: "A news report informs readers about a recent event. It has a headline, an opening that answers the 5 Ws (who, what, where, when, why), then details in order of importance, quotations from people involved, and a mostly neutral tone.",
    },
    {
      type: "chat",
      messages: [
        "**Headlines** grab attention in few words, often using puns, alliteration or dramatic verbs (SAVES, SLAMS, SHOCK).",
        "**Structure:** the most important facts first, then more detail, background and **quotations** from witnesses or experts (\"'I just jumped in,' said the student.\"). This is sometimes called an inverted pyramid.",
        "**Articles and columns** differ: a feature article explores a topic in depth; an opinion column argues a viewpoint, using persuasive techniques.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "news-reports.quote",
        question: "Why do news reports include quotations from witnesses?",
        options: [
          { text: "To add first-hand evidence and a human voice", correct: true, feedback: "Yes. Quotations make the report credible and vivid." },
          { text: "To give the reporter's opinion", feedback: "Quotations give other people's words." },
          { text: "To make the report longer", feedback: "They have a purpose." },
          { text: "Because headlines must have quotes", feedback: "Quotations usually appear in the body." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Two headlines about the same event: \"Council Approves New Car Park\" and \"Council Bulldozes Beloved Park for Cars\"."],
      question: {
        kind: "mcq",
        id: "news-reports.bias",
        question: "What does the second headline show?",
        options: [
          { text: "Bias: emotive words (bulldozes, beloved) reveal the writer's disapproval", correct: true, feedback: "Yes. Even news can lean one way through word choice." },
          { text: "Different facts", feedback: "Same event; different words." },
          { text: "A neutral report", feedback: "Bulldozes and beloved are emotive." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write the opening sentence of a report: a school in Nairobi won a national robotics competition on Friday with a robot that sorts recycling.",
      steps: [
        "Who: a school in Nairobi (name it if known). What: won a national robotics competition.",
        "When: on Friday. Why/how: with a robot that sorts recycling.",
        "Put the most important fact first, in one clear sentence.",
      ],
      answer: "Students from a Nairobi secondary school won a national robotics competition on Friday with a robot that sorts recycling.",
    },
    {
      type: "explain-it",
      id: "news-reports.teach",
      prompt: "Teach it: what's the difference between a news report and an opinion column?",
      modelAnswer:
        "A news report aims to inform: it gives the facts of a recent event (the 5 Ws) in a mostly neutral tone, with the key facts first and quotations from people involved. An opinion column aims to persuade: the writer argues their own view about an issue, using techniques such as rhetorical questions and emotive language.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "news-reports.exam-sort",
          question: "Which of the 5 Ws does each part answer? \"Firefighters rescued two hikers from Table Mountain on Sunday after fog trapped them.\"",
          columns: ["Who", "What", "Where", "When", "Why"],
          rows: [
            { label: "Firefighters", answer: [0] },
            { label: "rescued two hikers", answer: [1] },
            { label: "from Table Mountain", answer: [2] },
            { label: "on Sunday", answer: [3] },
            { label: "after fog trapped them", answer: [4] },
          ],
          explanation: "A strong news opening answers all five.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "news-reports.exam-tap",
          question: "Tap the emotive word that shows bias in this headline.",
          text: "Council [Wrecks] Town Square With Ugly Statue",
          explanation: "Wrecks is emotive (and ugly is an opinion): the writer disapproves.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "news-reports.exam-order",
          question: "In a news report, what usually comes first?",
          options: [
            { text: "The most important facts", correct: true, feedback: "Yes. Readers get the key information immediately." },
            { text: "Background history", feedback: "That usually comes later." },
            { text: "The reporter's opinion", feedback: "Reports aim to be neutral." },
            { text: "A long quotation", feedback: "Quotations usually follow the opening." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Headline", meaning: "The title of a news story, written to grab attention." },
        { term: "5 Ws", meaning: "Who, what, where, when, why: the facts in a report's opening." },
      ],
      points: [
        "Report: headline → 5 Ws opening → details in order of importance → quotations.",
        "Mostly neutral tone, past tense, third person.",
        "Opinion columns argue a view; feature articles explore a topic.",
        "Headlines and word choice can reveal bias.",
      ],
      mistakes: ["Don't put opinions in a news report's own voice: use quotations for views."],
      examTips: ["For an article task, check whether it should inform (report) or argue (column)."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "news-reports.p-5w",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What should the first sentence of a news report include?",
      "options": [
        {
          "text": "A joke",
          "feedback": "No."
        },
        {
          "text": "A long quotation",
          "feedback": "Later."
        },
        {
          "text": "Who, what, where, when (and why)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The reporter's opinion",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "news-reports.p-bias",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"Mayor's Disastrous Plan Ruins Town Centre\" shows:",
      "options": [
        {
          "text": "A statistic",
          "feedback": "No."
        },
        {
          "text": "Bias through emotive words",
          "correct": true,
          "feedback": "Yes. Disastrous and ruins reveal disapproval."
        },
        {
          "text": "A rhetorical question",
          "feedback": "No."
        },
        {
          "text": "Neutral reporting",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "news-reports.p-tap-quote",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the first word of the witness's quotation.",
      "text": "Firefighters arrived quickly. \"[It] was terrifying,\" said one neighbour.",
      "explanation": "Quotations give first-hand evidence.",
      "form": "tap"
    },
    {
      "id": "news-reports.p-sort-5w",
      "kind": "grid",
      "marks": 5,
      "level": "difficult",
      "question": "Which W? \"Volunteers cleaned Lagos Beach on Saturday to protect turtles.\"",
      "columns": [
        "Who",
        "What",
        "Where",
        "When",
        "Why"
      ],
      "rows": [
        {
          "label": "Volunteers",
          "answer": [
            0
          ]
        },
        {
          "label": "cleaned",
          "answer": [
            1
          ]
        },
        {
          "label": "Lagos Beach",
          "answer": [
            2
          ]
        },
        {
          "label": "on Saturday",
          "answer": [
            3
          ]
        },
        {
          "label": "to protect turtles",
          "answer": [
            4
          ]
        }
      ],
      "explanation": "All five in one sentence.",
      "form": "table"
    },
    {
      "id": "news-reports.p-fix-tense",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "News reports about past events are usually written in which tense? Type one word.",
      "fields": [
        {
          "answers": [
            "past"
          ],
          "format": "text"
        }
      ],
      "explanation": "The past tense.",
      "form": "fix"
    },
    {
      "id": "news-reports.p-short-report-column",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain three differences between a news report and an opinion column. [3]",
      "modelAnswer": "A report aims to inform; a column aims to persuade or argue a view.\nA report uses a mostly neutral tone; a column uses opinions and emotive language.\nA report gives the 5 Ws and quotations from others; a column gives the writer's own argument.",
      "form": "short"
    },
    {
      "id": "news-reports.p-write-opening",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a headline and the first sentence of a news report about a school winning a football cup. [3]",
      "modelAnswer": "Writes an attention-grabbing headline.\nThe first sentence answers who, what and where.\nIt also includes when (and ideally how or why).",
      "form": "writing"
    },
    {
      "id": "news-reports.p-st-report",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "Read the report.\n\"FLOOD HEROES SAVE VILLAGE\nResidents of Riverbend worked through Tuesday night to build a wall of sandbags after heavy rain swelled the river. 'We never stopped,' said shop owner Ama Mensah. The water fell by morning.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "news-reports.p-st-report-1",
          "question": "Which W does each part answer?",
          "columns": [
            "Who",
            "Where",
            "When",
            "Why"
          ],
          "rows": [
            {
              "label": "Residents",
              "answer": [
                0
              ]
            },
            {
              "label": "Riverbend",
              "answer": [
                1
              ]
            },
            {
              "label": "Tuesday night",
              "answer": [
                2
              ]
            },
            {
              "label": "heavy rain swelled the river",
              "answer": [
                3
              ]
            }
          ],
          "explanation": "The 5 Ws.",
          "marks": 4
        },
        {
          "kind": "tap",
          "id": "news-reports.p-st-report-2",
          "question": "Tap the word in the headline that makes the residents sound admirable.",
          "text": "FLOOD [HEROES] SAVE VILLAGE",
          "explanation": "Heroes praises them.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "news-reports.p-st-report-3",
          "question": "Why does the report include a quotation from Ama Mensah?",
          "modelAnswer": "It adds a first-hand voice that makes the report more vivid and believable.\nIt shows the residents' determination in their own words.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
