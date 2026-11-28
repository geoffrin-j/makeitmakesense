import type { Topic } from "../../schema";

export const manipulatingSentences: Topic = {
  id: "manipulating-sentences",
  title: "Manipulating sentences for effect",
  summary: "Taking full control of sentences: front-loading and end-weighting, inversion (Never had she seen…), the passive to shift focus, antithesis, tricolon and the periodic sentence that holds back its main clause.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"She had never seen such a storm.\"\n(b) \"Never had she seen such a storm.\""],
      question: {
        kind: "mcq",
        id: "manipulating-sentences.hook",
        question: "What does (b) do differently?",
        options: [
          { text: "It inverts the word order, putting \"Never\" first for dramatic emphasis", correct: true, feedback: "Yes. Inversion makes a sentence feel weighty and formal." },
          { text: "It changes the meaning", feedback: "The meaning is the same." },
          { text: "It's a mistake", feedback: "It's deliberate and correct." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Inversion:** a negative or limiting word moves to the front and the verb comes before the subject: *Rarely have we seen…*, *Not once did he look back.*",
        "**Periodic sentence:** holds back the main clause to the very end: *After years of training, after two injuries and a hundred defeats, she finally won.* It builds suspense.",
        "**Passive to shift focus:** *The bridge was destroyed* puts the bridge first and can hide who did it.",
      ],
    },
    {
      type: "name-it",
      term: "Sentence manipulation",
      statement: "Writers manipulate sentences to control emphasis: inversion for drama, periodic sentences that delay the main clause for suspense, the passive voice to shift focus, antithesis (balanced opposites) and tricolon (three parallel parts) for rhythm and memorability.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "manipulating-sentences.antithesis",
        question: "\"It was not a defeat; it was a lesson.\" What is this?",
        options: [
          { text: "Antithesis: balanced opposites that reframe an idea", correct: true, feedback: "Yes. The contrast makes the reframing memorable." },
          { text: "Tricolon", feedback: "That has three parts." },
          { text: "Inversion", feedback: "The word order is normal." },
          { text: "A fragment", feedback: "It's two full clauses." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Tricolon:** three parallel parts, often building in length or force: *We will learn, we will grow, and we will never forget.*",
        "**Use with judgement:** one inversion or periodic sentence in a paragraph is striking; a whole page sounds pompous.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes a diary entry entirely in inverted sentences: \"Never had I eaten such toast. Rarely had the bus been so late.\""],
      question: {
        kind: "mcq",
        id: "manipulating-sentences.overuse",
        question: "What's the problem?",
        options: [
          { text: "Inversion suits weighty moments; overused on trivial ones it sounds pompous or comic", correct: true, feedback: "Yes. Match the technique to the moment." },
          { text: "Inversion is incorrect grammar", feedback: "It's correct, just overused." },
          { text: "Nothing", feedback: "The effect becomes ridiculous." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Rewrite as a periodic sentence that holds back the main point: \"The village finally had clean water after three dry summers and two failed wells.\"",
      steps: [
        "Move the background details to the front.",
        "Build them up in a list.",
        "End with the main clause.",
      ],
      answer: "After three dry summers, two failed wells and countless prayers, the village finally had clean water.",
    },
    {
      type: "explain-it",
      id: "manipulating-sentences.teach",
      prompt: "Teach it: name three ways to manipulate a sentence for effect and explain each.",
      modelAnswer:
        "Inversion moves a negative word to the front, as in 'Never had she seen such a storm', for dramatic emphasis. A periodic sentence holds the main clause back until the end, building suspense. Antithesis balances opposites, as in 'not a defeat but a lesson', to make an idea memorable. The passive voice and tricolon can also shift focus and create rhythm.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "manipulating-sentences.exam-sort",
          question: "Which technique?",
          columns: ["Inversion", "Antithesis", "Tricolon", "Passive"],
          rows: [
            { label: "\"Seldom has a team played so well.\"", answer: [0] },
            { label: "\"The window was smashed overnight.\"", answer: [3] },
            { label: "\"It is not what you earn but what you give that counts.\"", answer: [1] },
            { label: "\"Faster, stronger, braver.\"", answer: [2] },
          ],
          explanation: "Recognise each manipulation.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "manipulating-sentences.exam-fix",
          question: "Rewrite with inversion, starting with *Never*: \"I have never felt so alone.\"",
          fields: [{ answers: ["Never have I felt so alone."], format: "sentence" }],
          explanation: "Never + have + I.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "manipulating-sentences.exam-tap",
          question: "Tap the main clause that the periodic sentence holds back.",
          text: "After the storm, after the flood and after the long, cold night, [the sun rose].",
          explanation: "The main clause comes last, after the build-up.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Inversion", meaning: "Reversing normal word order for emphasis (Never had she…)." },
        { term: "Periodic sentence", meaning: "A sentence that delays its main clause to the end." },
        { term: "Antithesis", meaning: "Balanced opposites (not a defeat; a lesson)." },
        { term: "Tricolon", meaning: "Three parallel parts for rhythm." },
      ],
      points: [
        "Passive: shifts focus, can hide who did it.",
        "End-weighting: put the key idea last.",
        "Use manipulation for weighty moments, sparingly.",
      ],
      mistakes: ["Don't use inversion on trivial moments (unless for comedy)."],
      examTips: ["One controlled periodic sentence can lift a descriptive piece."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "manipulating-sentences.p-inversion",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which sentence uses inversion?",
      "options": [
        {
          "text": "Never had she felt so alone.",
          "correct": true,
          "feedback": "Yes. Never + had + she."
        },
        {
          "text": "Alone, she felt.",
          "feedback": "Not this kind of inversion."
        },
        {
          "text": "She had never felt so alone.",
          "feedback": "Normal order."
        },
        {
          "text": "She felt alone.",
          "feedback": "Simple."
        }
      ]
    },
    {
      "id": "manipulating-sentences.p-periodic",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is a periodic sentence?",
      "options": [
        {
          "text": "A question",
          "feedback": "No."
        },
        {
          "text": "A very short sentence",
          "feedback": "No."
        },
        {
          "text": "A sentence that holds back its main clause until the end",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A list",
          "feedback": "Not necessarily."
        }
      ]
    },
    {
      "id": "manipulating-sentences.p-antithesis",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence uses antithesis?",
      "options": [
        {
          "text": "\"It was not a failure; it was a beginning.\"",
          "correct": true,
          "feedback": "Yes. Balanced opposites."
        },
        {
          "text": "\"We ran, we jumped, we won.\"",
          "feedback": "That's tricolon."
        },
        {
          "text": "\"Never had I seen such rain.\"",
          "feedback": "Inversion."
        },
        {
          "text": "\"The ball was kicked.\"",
          "feedback": "Passive."
        }
      ]
    },
    {
      "id": "manipulating-sentences.p-tap-main",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the main clause held back by the periodic sentence.",
      "text": "After months of training, two injuries and a hundred early mornings, [she crossed the line].",
      "explanation": "The main clause comes last.",
      "form": "tap"
    },
    {
      "id": "manipulating-sentences.p-sort-ms",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which technique?",
      "columns": [
        "Inversion",
        "Tricolon",
        "Passive"
      ],
      "rows": [
        {
          "label": "\"Rarely has a team played so well.\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"The window was smashed.\"",
          "answer": [
            2
          ]
        },
        {
          "label": "\"Faster, higher, stronger.\"",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Recognise the manipulation.",
      "form": "table"
    },
    {
      "id": "manipulating-sentences.p-fix-invert",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Rewrite with inversion starting with *Never*: \"I have never seen such a crowd.\"",
      "fields": [
        {
          "answers": [
            "Never have I seen such a crowd."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Never + have + I.",
      "form": "fix"
    },
    {
      "id": "manipulating-sentences.p-write-periodic",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a periodic sentence about finishing a long journey. [3]",
      "modelAnswer": "Builds up background details first.\nHolds the main clause until the end.\nThe sentence is grammatically correct.",
      "form": "writing"
    },
    {
      "id": "manipulating-sentences.p-st-analyse",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Read the extract.\n\"Never had the village seen such rain. After three days of storms, after the bridge had gone and the fields had drowned, the river finally fell. It was not an ending; it was a beginning.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "manipulating-sentences.p-st-analyse-1",
          "question": "Which technique?",
          "columns": [
            "Inversion",
            "Periodic sentence",
            "Antithesis"
          ],
          "rows": [
            {
              "label": "Never had the village seen such rain.",
              "answer": [
                0
              ]
            },
            {
              "label": "After three days of storms… the river finally fell.",
              "answer": [
                1
              ]
            },
            {
              "label": "It was not an ending; it was a beginning.",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Three manipulations.",
          "marks": 3
        },
        {
          "kind": "tap",
          "id": "manipulating-sentences.p-st-analyse-2",
          "question": "Tap the main clause held back in the periodic sentence.",
          "text": "after the bridge had gone and the fields had drowned, [the river finally fell].",
          "explanation": "It comes last.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "manipulating-sentences.p-st-analyse-3",
          "question": "Explain the effect of the final antithesis. [1]",
          "modelAnswer": "It reframes the disaster as a hopeful new start, ending the extract on optimism.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
