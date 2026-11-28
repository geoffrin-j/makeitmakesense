import type { Topic } from "../../schema";

export const annotating: Topic = {
  id: "annotating",
  title: "Annotating a text",
  summary: "Active reading with a pen: reading for the question, underlining key words and quotations, noting techniques and effects in the margin, and using annotations to plan an answer.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["One student has highlighted almost every line of a passage in yellow. Another has underlined six short phrases and written brief notes beside each."],
      question: {
        kind: "mcq",
        id: "annotating.hook",
        question: "Whose annotation will help more when writing an answer?",
        options: [
          { text: "The second: selective marks with notes on why they matter", correct: true, feedback: "Yes. Highlighting everything picks out nothing." },
          { text: "The first: more is better", feedback: "If everything is highlighted, nothing stands out." },
          { text: "Neither: annotation wastes time", feedback: "Good annotation saves time when writing." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Read the question first,** so you know what you're looking for (e.g. how the writer creates fear).",
        "**Underline short quotations** (a word or phrase), not whole sentences. In the margin, **label** the technique and jot the **effect**: *personification → sea seems angry, dangerous*.",
        "Use symbols to save time: ! for a strong moment, ? for something unclear, arrows to link ideas.",
      ],
    },
    {
      type: "name-it",
      term: "Annotation",
      statement: "Annotation is marking a text as you read: underlining short, relevant quotations and writing brief notes about techniques, effects, questions and links. Good annotation is selective and guided by the question, so it becomes a plan for your answer.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "annotating.note",
        question: "You underline \"the wind screamed\". Which margin note is most useful?",
        options: [
          { text: "personification: wind sounds terrified/violent → fear", correct: true, feedback: "Yes. Technique + effect, in a few words." },
          { text: "good", feedback: "Doesn't say why." },
          { text: "wind", feedback: "Just repeats the text." },
          { text: "I like this", feedback: "An opinion with no analysis." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Turn annotations into an answer:** number your best three annotations in the order you'll write about them. Each becomes a point: point → quotation → explanation.",
        "**On screen:** use highlighting and comments in the same selective way.",
      ],
    },
    {
      type: "trap",
      messages: ["A student annotates before reading the question, then finds most of their notes are about the setting when the question is about a character."],
      question: {
        kind: "mcq",
        id: "annotating.question-first",
        question: "What's the lesson?",
        options: [
          { text: "Read the question first so you annotate for its focus", correct: true, feedback: "Yes. Purpose decides what's worth marking." },
          { text: "Don't annotate", feedback: "Annotate, but with a focus." },
          { text: "Annotate everything", feedback: "That's slower and less useful." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Annotate for \"How does the writer show the boy is nervous?\": \"Sami wiped his palms on his trousers for the third time. The microphone looked enormous. His voice, when it came, was a whisper.\"",
      steps: [
        "Underline \"wiped his palms… third time\" → repeated action, sweaty hands = anxiety.",
        "Underline \"enormous\" → exaggeration: the task feels huge to him.",
        "Underline \"a whisper\" → he can barely speak: fear. Number them 1–3 to plan.",
      ],
      answer: "1. \"third time\": repeated wiping of sweaty palms shows anxiety. 2. \"enormous\": the microphone feels overwhelming. 3. \"a whisper\": fear has stolen his voice.",
    },
    {
      type: "explain-it",
      id: "annotating.teach",
      prompt: "Teach it: give four tips for annotating a text well.",
      modelAnswer:
        "Read the question first so you know what to look for. Underline short quotations rather than whole sentences. In the margin, label the technique and note its effect in a few words, using symbols to save time. Finally, number your best annotations to plan the order of your answer.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "annotating.exam-sort",
          question: "Useful annotation or not?",
          columns: ["Useful", "Not useful"],
          rows: [
            { label: "simile: compares the crowd to a wave → overwhelming", answer: [0] },
            { label: "Highlighting the whole paragraph", answer: [1] },
            { label: "? why does she lie here", answer: [0] },
            { label: "nice", answer: [1] },
          ],
          explanation: "Useful notes are short and specific: technique, effect or a question.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "annotating.exam-tap",
          question: "You are annotating for how the writer shows the house is frightening. Tap the best single word to underline.",
          text: "The house [crouched] at the end of the lane, its windows dark.",
          explanation: "Crouched personifies the house as an animal ready to pounce.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "annotating.exam-short",
          question: "Write a margin note (technique and effect) for: \"The city glittered like a jewellery box.\" [2]",
          modelAnswer: "Identifies the technique: a simile comparing the city to a jewellery box.\nGives the effect: the city seems beautiful, precious and sparkling.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Annotation", meaning: "Selective marks and notes made on a text while reading." }],
      points: [
        "Question first.",
        "Underline short quotations.",
        "Margin: technique → effect, in a few words.",
        "Number the best notes to plan your answer.",
      ],
      mistakes: ["Don't highlight everything.", "Don't write notes like \"good\" or \"nice\"."],
      examTips: ["Spend a few minutes annotating: it makes the writing faster and sharper."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "annotating.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What should you do before annotating a text?",
      "options": [
        {
          "text": "Read the question so you know what to look for",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Write the answer",
          "feedback": "Annotate first."
        },
        {
          "text": "Count the words",
          "feedback": "Not useful."
        },
        {
          "text": "Highlight everything",
          "feedback": "That's not selective."
        }
      ]
    },
    {
      "id": "annotating.p-tap-best",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Annotating for how the writer makes the market lively, tap the best single word to underline.",
      "text": "Stallholders [bellowed] their prices over the clatter of carts.",
      "explanation": "Bellowed shows loud, energetic noise.",
      "form": "tap"
    },
    {
      "id": "annotating.p-short-note",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Write a margin note (technique and effect) for: \"The crowd roared like a storm.\" [2]",
      "modelAnswer": "Simile comparing the crowd to a storm.\nEffect: the noise seems overwhelming and powerful.",
      "form": "short"
    },
    {
      "id": "annotating.p-st-annotate",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the extract.\n\"The derelict factory loomed over the estate. Broken windows stared like empty eyes, and the wind moaned through its ribs of rusted steel.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "annotating.p-st-annotate-1",
          "question": "Which technique?",
          "columns": [
            "Simile",
            "Personification",
            "Metaphor"
          ],
          "rows": [
            {
              "label": "\"stared like empty eyes\"",
              "answer": [
                0
              ]
            },
            {
              "label": "\"the wind moaned\"",
              "answer": [
                1
              ]
            },
            {
              "label": "\"ribs of rusted steel\"",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Annotate the technique.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "annotating.p-st-annotate-2",
          "question": "Which margin note is most useful for \"loomed\"?",
          "options": [
            {
              "text": "good word",
              "feedback": "Too vague."
            },
            {
              "text": "verb",
              "feedback": "Names the class but not the effect."
            },
            {
              "text": "factory",
              "feedback": "Just repeats the text."
            },
            {
              "text": "threatening, towering: building seems menacing",
              "correct": true,
              "feedback": "Yes. Effect in a few words."
            }
          ]
        },
        {
          "kind": "written",
          "id": "annotating.p-st-annotate-3",
          "question": "Using your annotations, explain how the writer makes the factory seem frightening. [2]",
          "modelAnswer": "Language makes the factory seem alive and threatening, e.g. loomed and stared like empty eyes.\nThe ribs metaphor and moaning wind suggest a dead or dying creature, creating an eerie mood.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
