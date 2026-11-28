import type { Topic } from "../../schema";

export const manipulatingStructure: Topic = {
  id: "manipulating-structure",
  title: "Manipulating structure",
  summary: "How skilled writers control a reader's experience through structure: dual timelines, frame narratives, parallel scenes, delayed revelation, repetition with variation, and how to analyse these choices at IGCSE level.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A story alternates between two timelines: a girl in 1950 hiding a letter, and her granddaughter in 2020 finding it. The chapters swap back and forth."],
      question: {
        kind: "mcq",
        id: "manipulating-structure.hook",
        question: "What does the alternating structure do?",
        options: [
          { text: "It builds suspense and dramatic irony: we learn the secret from both ends, and the timelines move towards each other", correct: true, feedback: "Yes. A dual timeline lets each strand comment on the other." },
          { text: "It confuses the story for no reason", feedback: "It's carefully controlled." },
          { text: "It's just two separate stories", feedback: "They're linked by the letter." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Frame narrative:** a story inside a story (an old man tells a stranger about his youth). The frame shapes how we read the inner story.",
        "**Parallel scenes:** two similar scenes placed far apart (a first meeting and a last farewell in the same place) invite comparison and show change.",
        "**Repetition with variation:** a phrase that returns slightly altered (*the door was open* → *the door was locked*) marks a shift.",
      ],
    },
    {
      type: "name-it",
      term: "Structural manipulation",
      statement: "Writers manipulate structure through dual timelines, frame narratives, parallel scenes, delayed revelation and repetition with variation. At IGCSE level, analyse how these choices control what the reader knows and when, and how they create suspense, irony or meaning.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "manipulating-structure.frame",
        question: "An elderly narrator begins: \"Let me tell you about the summer I nearly drowned.\" What structure is this?",
        options: [
          { text: "A frame narrative: an older voice introduces the inner story", correct: true, feedback: "Yes. We know the narrator survived, so the tension is about how, not whether." },
          { text: "In medias res", feedback: "It starts with the teller, not the action." },
          { text: "A dual timeline", feedback: "There's one past story told from a present frame." },
          { text: "Chronological from birth", feedback: "No." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Controlling knowledge:** structure decides what the reader knows and when. Revealing the ending first (*I knew, that morning, it would be our last*) swaps suspense about *what* for suspense about *how* and *why*.",
        "**Analysis focus:** *Why here? What does the reader know now that they didn't? How does this change our response?*",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes: \"The writer uses a flashback, which is a structural technique.\" and moves on."],
      question: {
        kind: "mcq",
        id: "manipulating-structure.name-only",
        question: "What's missing?",
        options: [
          { text: "Why the flashback is placed there and how it changes the reader's understanding or feelings", correct: true, feedback: "Yes. Name it, then explain its purpose and effect at that point." },
          { text: "Nothing", feedback: "Naming isn't analysing." },
          { text: "A definition of flashback", feedback: "Effect matters more than definition." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Analyse: a story opens with a man scattering ashes at a beach, flashes back through his friendship with the person, and ends at the same beach as he walks away, smiling.",
      steps: [
        "Opening reveals the loss first, so suspense becomes about the relationship, not the outcome.",
        "The flashback builds the friendship, deepening our sense of loss.",
        "The parallel ending at the beach, now with a smile, shows grief turning to gratitude.",
      ],
      answer: "By revealing the death first, the writer shifts our interest from what happens to what the friendship meant. The flashback deepens our sense of loss, and the return to the beach, now with a smile, creates a parallel that shows his grief has turned into gratitude.",
    },
    {
      type: "explain-it",
      id: "manipulating-structure.teach",
      prompt: "Teach it: how do structural choices control what a reader knows and feels?",
      modelAnswer:
        "Structure decides what the reader learns and when. A dual timeline or frame narrative can reveal outcomes early, creating dramatic irony or shifting suspense from what happens to how and why. Parallel scenes and repetition with variation invite comparison and show change. When analysing, explain why the writer places each element where they do and how it shapes the reader's response.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "manipulating-structure.exam-sort",
          question: "Which structure is described?",
          columns: ["Frame narrative", "Dual timeline", "Parallel scenes", "Repetition with variation"],
          rows: [
            { label: "Chapters alternate between 1940 and today.", answer: [1] },
            { label: "\"The garden was full of roses\" … later … \"The garden was full of weeds.\"", answer: [3] },
            { label: "A soldier tells his story to a nurse.", answer: [0] },
            { label: "The first and last chapters both take place at the same train station.", answer: [2] },
          ],
          explanation: "Recognise each structure.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "manipulating-structure.exam-tap",
          question: "Tap the phrase that reveals the ending early.",
          text: "[I didn't know it then, but I would never see him again.] The morning began like any other.",
          explanation: "Revealing the outcome shifts suspense to how and why.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "manipulating-structure.exam-short",
          question: "Why might a writer reveal a story's ending in the first line? [3]",
          modelAnswer: "It creates curiosity about how and why it happened, rather than what happens.\nIt can create dramatic irony, as readers watch characters move towards an outcome they don't know.\nIt can add sadness or tension to ordinary moments, because readers know what's coming.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Frame narrative", meaning: "A story told within another story." },
        { term: "Dual timeline", meaning: "Two linked timelines told alternately." },
        { term: "Parallel scenes", meaning: "Similar scenes placed apart to invite comparison." },
      ],
      points: [
        "Structure controls what the reader knows and when.",
        "Revealing the end early: suspense shifts to how and why.",
        "Repetition with variation marks change.",
        "Always explain why here and what it does.",
      ],
      mistakes: ["Don't just name a structural technique."],
      examTips: ["IGCSE structure answers reward explaining effects at specific points."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "manipulating-structure.p-frame",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a frame narrative?",
      "options": [
        {
          "text": "A very short story",
          "feedback": "No."
        },
        {
          "text": "A story with pictures",
          "feedback": "No."
        },
        {
          "text": "A story told within another story",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A poem",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "manipulating-structure.p-reveal",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why might a writer reveal the ending in the first line?",
      "options": [
        {
          "text": "To shorten the story",
          "feedback": "No."
        },
        {
          "text": "To bore the reader",
          "feedback": "No."
        },
        {
          "text": "To shift suspense from what happens to how and why",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "By accident",
          "feedback": "It's deliberate."
        }
      ]
    },
    {
      "id": "manipulating-structure.p-tap-variation",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the changed word that marks the shift.",
      "text": "Chapter 1: \"The door was open.\" Final chapter: \"The door was [locked].\"",
      "explanation": "Repetition with variation shows change.",
      "form": "tap"
    },
    {
      "id": "manipulating-structure.p-sort-structures",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which structure?",
      "columns": [
        "Frame narrative",
        "Dual timeline",
        "Parallel scenes"
      ],
      "rows": [
        {
          "label": "Chapters alternate between 1960 and today.",
          "answer": [
            1
          ]
        },
        {
          "label": "An old woman tells her granddaughter a story.",
          "answer": [
            0
          ]
        },
        {
          "label": "The first and last scenes happen at the same bus stop.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Structural choices.",
      "form": "table"
    },
    {
      "id": "manipulating-structure.p-fix-variation",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Create repetition with variation for the ending. Opening: \"The house was full of laughter.\" Change one word to show loss.",
      "fields": [
        {
          "answers": [
            "The house was full of silence.",
            "The house was full of dust.",
            "The house was full of shadows.",
            "The house was full of echoes.",
            "The house was full of boxes.",
            "The house was full of memories."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "The changed word marks the shift.",
      "form": "fix"
    },
    {
      "id": "manipulating-structure.p-short-frame",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "An old man tells a stranger about the summer he nearly drowned. How does the frame affect suspense? [2]",
      "modelAnswer": "We know he survived, so suspense shifts from whether to how.\nThe older voice adds reflection on what the event meant.",
      "form": "short"
    },
    {
      "id": "manipulating-structure.p-write-variation",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write an opening line and a closing line for a story that use repetition with variation. [3]",
      "modelAnswer": "Writes an opening line.\nThe closing line repeats it with a meaningful change.\nThe change shows a clear shift.",
      "form": "writing"
    },
    {
      "id": "manipulating-structure.p-st-dual",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Read the summary.\n\"Chapters alternate between Lina hiding a letter in 1950 and her granddaughter finding it in 2020.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "manipulating-structure.p-st-dual-1",
          "question": "What structure is this?",
          "options": [
            {
              "text": "A frame narrative",
              "feedback": "Not quite."
            },
            {
              "text": "A dual timeline",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Circular",
              "feedback": "No."
            },
            {
              "text": "Chronological",
              "feedback": "It alternates."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "manipulating-structure.p-st-dual-2",
          "question": "Tap the object that links the two timelines.",
          "text": "Lina hiding a [letter] in 1950",
          "explanation": "The letter connects them.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "manipulating-structure.p-st-dual-3",
          "question": "What effect does alternating create? [1]",
          "modelAnswer": "Suspense and dramatic irony as both strands move towards the secret.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
