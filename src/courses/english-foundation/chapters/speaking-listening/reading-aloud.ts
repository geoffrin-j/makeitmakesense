import type { Topic } from "../../schema";

export const readingAloud: Topic = {
  id: "reading-aloud",
  title: "Reading aloud",
  summary: "Reading a text aloud with confidence and expression: using punctuation as a guide, reading ahead, varying pace and tone, and bringing characters' voices to life.",
  minutes: 10,
  screens: [
    {
      type: "hook",
      messages: ["Read this in your head two ways: flat, then with feeling.\n\"Wait. Did you hear that? … Someone's at the door.\""],
      question: {
        kind: "mcq",
        id: "reading-aloud.hook",
        question: "What should guide how you read it?",
        options: [
          { text: "The punctuation: a stop after Wait, a question's rising tone, a pause at the ellipsis", correct: true, feedback: "Yes. Punctuation is a map for your voice." },
          { text: "Reading as fast as possible", feedback: "You'd lose the tension." },
          { text: "Reading every word in the same tone", feedback: "That flattens the meaning." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Expressive reading",
      statement: "Reading aloud expressively means using punctuation, meaning and mood to guide your pace, pauses, tone and volume, and reading slightly ahead so you can prepare for what's coming.",
    },
    {
      type: "chat",
      messages: [
        "**Punctuation map:** full stop = short pause; comma = tiny pause; question mark = rising tone; exclamation mark = more energy; ellipsis = trailing off or a suspenseful pause.",
        "**Read ahead:** let your eyes run a few words ahead of your voice so you see the question or the exclamation coming.",
        "**Match the mood:** slow and quiet for tension or sadness, quicker and brighter for excitement. **Characters:** change your voice slightly for different speakers.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "reading-aloud.ellipsis",
        question: "How should you read an ellipsis: \"I opened the box and…\"?",
        options: [
          { text: "Let your voice trail off with a pause, building suspense", correct: true, feedback: "Yes." },
          { text: "Speed up", feedback: "The ellipsis asks for a pause." },
          { text: "Shout", feedback: "Not unless the meaning demands it." },
          { text: "Ignore it", feedback: "It's an important signal." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student reads a sad poem quickly and cheerfully, because they want to sound confident."],
      question: {
        kind: "mcq",
        id: "reading-aloud.mood",
        question: "What's the problem?",
        options: [
          { text: "The tone doesn't match the text's mood", correct: true, feedback: "Yes. Confidence means controlling your voice to suit the text, not reading everything brightly." },
          { text: "They should read even faster", feedback: "No." },
          { text: "Nothing", feedback: "The mismatch confuses listeners." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Plan how to read aloud: \"The house was silent. Too silent. Then, from upstairs, a single footstep.\"",
      steps: [
        "\"The house was silent.\": slow, quiet, steady.",
        "\"Too silent.\": a pause before, then stress \"Too\".",
        "\"Then, from upstairs,\": slow down, build. \"a single footstep.\": almost a whisper, then a pause after.",
      ],
      answer: "Slow and quiet → stress \"Too\" after a pause → slow build → whisper the last phrase and let the silence hang.",
    },
    {
      type: "explain-it",
      id: "reading-aloud.teach",
      prompt: "Teach it: give three tips for reading a story aloud with expression.",
      modelAnswer:
        "Use the punctuation as a guide: pause at full stops, raise your tone for questions and let your voice trail off at an ellipsis. Read slightly ahead so you're ready for questions, exclamations and changes of speaker. Match your pace and tone to the mood, slow and quiet for tension or sadness, and change your voice a little for different characters.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "reading-aloud.exam-sort",
          question: "How should your voice respond?",
          columns: ["Rising tone", "Pause or trail off", "More energy"],
          rows: [
            { label: "a question mark", answer: [0] },
            { label: "an ellipsis", answer: [1] },
            { label: "an exclamation mark", answer: [2] },
          ],
          explanation: "Punctuation is a map for your voice.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "reading-aloud.exam-tap",
          question: "Tap the word you would stress most when reading this aloud.",
          text: "I told you [never] to open that door.",
          explanation: "Never carries the warning: stressing it shows the speaker's anger or fear.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "reading-aloud.exam-short",
          question: "Why is it useful to read slightly ahead when reading aloud? [2]",
          modelAnswer: "You can see punctuation, questions or changes of speaker before you reach them.\nSo you can prepare the right tone and pace instead of being caught out.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Expressive reading", meaning: "Reading aloud with pace, pauses, tone and volume that suit the meaning." }],
      points: [
        "Full stop: pause. Question mark: rising tone. Exclamation: energy. Ellipsis: trail off or pause.",
        "Read ahead.",
        "Match the mood; vary voices for characters.",
        "Stress key words.",
      ],
      mistakes: ["Don't read everything in the same tone.", "Don't rush."],
      examTips: ["Practise by reading a paragraph aloud daily: fluency makes reading exams easier too."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "reading-aloud.p-question",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How should your voice respond to a question mark?",
      "options": [
        {
          "text": "Shouting",
          "feedback": "No."
        },
        {
          "text": "Ignore it",
          "feedback": "No."
        },
        {
          "text": "Falling flat",
          "feedback": "No."
        },
        {
          "text": "A rising tone",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "reading-aloud.p-tap-stress",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word you'd stress to show alarm.",
      "text": "Don't [touch] that wire!",
      "explanation": "Touch carries the warning.",
      "form": "tap"
    },
    {
      "id": "reading-aloud.p-sort-voice",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which reading suits each line?",
      "columns": [
        "Slow and quiet",
        "Fast and energetic"
      ],
      "rows": [
        {
          "label": "The old house was silent…",
          "answer": [
            0
          ]
        },
        {
          "label": "\"Run! It's coming!\"",
          "answer": [
            1
          ]
        },
        {
          "label": "She closed her eyes and said goodbye.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Match the mood.",
      "form": "table"
    },
  ],
  // practice-bank:end
};
