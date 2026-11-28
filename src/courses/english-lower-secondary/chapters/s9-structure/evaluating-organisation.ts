import type { Topic } from "../../schema";

export const evaluatingOrganisation: Topic = {
  id: "evaluating-organisation",
  title: "Evaluating organisation",
  summary: "Judging how well a text is organised for its purpose: does the order build an argument, are paragraphs coherent, are transitions smooth, does the ending land? Evaluating published texts and your own drafts with reasons.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A persuasive article puts its strongest evidence in the second paragraph, then spends four paragraphs on minor points, and ends with a weak, apologetic sentence."],
      question: {
        kind: "mcq",
        id: "evaluating-organisation.hook",
        question: "How effective is its organisation?",
        options: [
          { text: "Weak: it peaks too early and fades, so the reader's final impression is the weakest", correct: true, feedback: "Yes. Evaluation judges how well the order serves the purpose." },
          { text: "Strong: the best point comes early", feedback: "Early is fine, but the ending undermines it." },
          { text: "Order doesn't matter", feedback: "Order shapes persuasion." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Questions for evaluation:** Does the opening engage and orient the reader? Does the order suit the purpose (building to a climax, logical steps, problem → solution)? Is each paragraph focused? Are links smooth? Is there a counter-argument where needed? Does the ending land?",
        "**Evaluate means judge:** say *how effective* with reasons, not just *what* the structure is.",
      ],
    },
    {
      type: "name-it",
      term: "Evaluating organisation",
      statement: "Evaluating organisation means judging how well a text's structure serves its purpose and audience: the effectiveness of its opening, sequence, paragraphing, cohesion and ending. Use evaluative language (effectively, less successfully, because) and support judgements with references to the text.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "evaluating-organisation.evaluative",
        question: "Which sentence evaluates rather than describes?",
        options: [
          { text: "Ending with the personal story is effective because it leaves the reader with an emotional image after the statistics.", correct: true, feedback: "Yes. A judgement with a reason." },
          { text: "The article has six paragraphs.", feedback: "Description." },
          { text: "The last paragraph is a story.", feedback: "Description." },
          { text: "The writer uses paragraphs.", feedback: "Description." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Evaluative vocabulary:** *effectively, powerfully, convincingly, less successfully, undermines, abruptly, coherently, logically*.",
        "**Evaluate your own drafts:** read once only for structure. Highlight each paragraph's main point in the margin: does the sequence make sense? Would moving one paragraph strengthen the piece?",
      ],
    },
    {
      type: "trap",
      messages: ["Asked to evaluate a leaflet's organisation, a student summarises what each section says."],
      question: {
        kind: "mcq",
        id: "evaluating-organisation.summary",
        question: "What's missing?",
        options: [
          { text: "Judgement: how well the organisation helps the reader, and why", correct: true, feedback: "Yes. Summary is not evaluation." },
          { text: "More detail about content", feedback: "That's more summary." },
          { text: "Nothing", feedback: "No judgement has been made." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Evaluate: a leaflet on fire safety starts with a dramatic photo of a burning house, gives escape steps as a numbered list, then a box with emergency numbers.",
      steps: [
        "Opening: effective: the photo grabs attention and shows why it matters.",
        "Sequence: logical: numbered steps are easy to follow in a crisis.",
        "Ending: very effective: the emergency box is easy to find when needed.",
      ],
      answer: "The leaflet is organised effectively for its purpose: the dramatic opening photo makes the danger real, the numbered steps are easy to follow under stress, and placing emergency numbers in a separate box at the end means they can be found instantly.",
    },
    {
      type: "explain-it",
      id: "evaluating-organisation.teach",
      prompt: "Teach it: how do you evaluate the organisation of a text?",
      modelAnswer:
        "Judge how well the structure serves the text's purpose and audience. Consider whether the opening engages, whether the order is logical or builds effectively, whether paragraphs are focused and linked, and whether the ending leaves the right impression. Use evaluative language with reasons and references to the text, rather than simply describing or summarising the sections.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "evaluating-organisation.exam-sort",
          question: "Description or evaluation?",
          columns: ["Description", "Evaluation"],
          rows: [
            { label: "The report has four headings.", answer: [0] },
            { label: "The headings help readers find information quickly, which suits a busy audience.", answer: [1] },
            { label: "The speech ends abruptly, which undermines its call to action.", answer: [1] },
            { label: "The speech has a conclusion.", answer: [0] },
          ],
          explanation: "Evaluation judges with reasons.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "evaluating-organisation.exam-tap",
          question: "Tap the evaluative word.",
          text: "The article ends [powerfully] with a question addressed to the reader.",
          explanation: "Powerfully makes a judgement.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "evaluating-organisation.exam-short",
          question: "An argument essay puts its counter-argument in the final paragraph and doesn't answer it. Evaluate this choice. [2]",
          modelAnswer: "It is a weak choice because the reader's final impression is of the opposing view.\nThe counter-argument should come earlier and be answered, so the writer's view ends strongest.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Evaluate", meaning: "Judge how effective something is, with reasons." }],
      points: [
        "Check: opening, sequence, paragraph focus, links, ending.",
        "Judge against purpose and audience.",
        "Evaluative words: effectively, convincingly, undermines, abruptly.",
        "Evaluate your own drafts for structure separately.",
      ],
      mistakes: ["Don't summarise when asked to evaluate."],
      examTips: ["Evaluation questions want a clear judgement backed by the text."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "evaluating-organisation.p-evaluate",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which sentence evaluates organisation?",
      "options": [
        {
          "text": "\"Ending with the personal story is effective because it leaves an emotional image.\"",
          "correct": true,
          "feedback": "Yes. A judgement with a reason."
        },
        {
          "text": "\"It has a title.\"",
          "feedback": "Description."
        },
        {
          "text": "\"The last paragraph is a story.\"",
          "feedback": "Description."
        },
        {
          "text": "\"The article has five paragraphs.\"",
          "feedback": "Description."
        }
      ]
    },
    {
      "id": "evaluating-organisation.p-counter",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An argument places its unanswered counter-argument in the final paragraph. How effective is this?",
      "options": [
        {
          "text": "Weak: the reader's final impression is the opposing view",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "No effect",
          "feedback": "Endings matter."
        },
        {
          "text": "Strong: it ends fairly",
          "feedback": "Fair, but it undermines the argument."
        },
        {
          "text": "It's required",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "evaluating-organisation.p-tap-word",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the evaluative word.",
      "text": "The leaflet's numbered steps are [effective] because readers can follow them in a crisis.",
      "explanation": "Effective makes a judgement.",
      "form": "tap"
    },
    {
      "id": "evaluating-organisation.p-sort-ev",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Description or evaluation?",
      "columns": [
        "Description",
        "Evaluation"
      ],
      "rows": [
        {
          "label": "The report uses headings.",
          "answer": [
            0
          ]
        },
        {
          "label": "The headings help busy readers find key information quickly.",
          "answer": [
            1
          ]
        },
        {
          "label": "The abrupt ending weakens the call to action.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Evaluation judges with reasons.",
      "form": "table"
    },
    {
      "id": "evaluating-organisation.p-fix-judge",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Add a judgement with *effectively*: \"The article opens with a question.\"",
      "fields": [
        {
          "answers": [
            "The article effectively opens with a question.",
            "The article opens effectively with a question."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Effectively turns description into evaluation.",
      "form": "fix"
    },
    {
      "id": "evaluating-organisation.p-short-ev",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Evaluate a leaflet that hides its emergency phone number in small print at the bottom. [2]",
      "modelAnswer": "It is poorly organised for its purpose.\nIn an emergency, readers need the number instantly, so it should be prominent.",
      "form": "short"
    },
    {
      "id": "evaluating-organisation.p-write-evaluation",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Evaluate the organisation of a text you know well (a speech, article or story) in 4–5 sentences. [5]",
      "modelAnswer": "Identifies the text and its purpose.\nEvaluates the opening with a reason.\nEvaluates the sequence or paragraphing with a reason.\nEvaluates the ending with a reason.\nUses evaluative language throughout.",
      "form": "writing"
    },
    {
      "id": "evaluating-organisation.p-st-leaflet",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the description.\n\"A fire-safety leaflet opens with a dramatic photo, gives escape steps as a numbered list, and ends with a bold box of emergency numbers.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "evaluating-organisation.p-st-leaflet-1",
          "question": "How effective is each part?",
          "columns": [
            "Effective",
            "Ineffective"
          ],
          "rows": [
            {
              "label": "Dramatic opening photo",
              "answer": [
                0
              ]
            },
            {
              "label": "Numbered escape steps",
              "answer": [
                0
              ]
            },
            {
              "label": "Bold emergency box",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "All three serve the purpose.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "evaluating-organisation.p-st-leaflet-2",
          "question": "Which phrase evaluates rather than describes?",
          "options": [
            {
              "text": "\"It is a leaflet.\"",
              "feedback": "Description."
            },
            {
              "text": "\"There are six steps.\"",
              "feedback": "Description."
            },
            {
              "text": "\"The numbered steps are easy to follow under stress.\"",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "\"It has a photo.\"",
              "feedback": "Description."
            }
          ]
        },
        {
          "kind": "written",
          "id": "evaluating-organisation.p-st-leaflet-3",
          "question": "Write one evaluative sentence about the ending. [1]",
          "modelAnswer": "E.g. \"Placing the emergency numbers in a bold box makes them instantly findable when they're needed.\"",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
