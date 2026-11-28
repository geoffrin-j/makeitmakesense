import type { Topic } from "../../schema";

export const dramaReadingAloud: Topic = {
  id: "drama-reading-aloud",
  title: "Drama and reading aloud",
  summary: "Bringing texts to life: reading prose and poetry aloud with expression (pace, pauses, emphasis, tone), performing scripts in role, and preparing a reading by marking up the text.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Two students read the same line of a ghost story: \"Then, very slowly, the handle began to turn.\" One reads it quickly and flatly; the other slows down and drops to a whisper on \"turn\"."],
      question: {
        kind: "mcq",
        id: "drama-reading-aloud.hook",
        question: "Which reading builds tension, and why?",
        options: [
          { text: "The second: the slower pace and whisper match the words and make listeners hold their breath", correct: true, feedback: "Yes. How you read can make or break the effect." },
          { text: "The first: faster is more exciting", feedback: "Here the words say slowly: the reading should too." },
          { text: "No difference", feedback: "Delivery changes the effect." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Tools of expression:** **pace** (slow for tension or sadness, faster for action); **pauses** (before a reveal, at commas and full stops); **emphasis** (stress key words); **volume**; **tone** (warm, cold, sarcastic); **voices** for different characters.",
        "**Poetry aloud:** follow the punctuation, not the line endings: with enjambment, carry on to the next line.",
      ],
    },
    {
      type: "name-it",
      term: "Expressive reading",
      statement: "Expressive reading uses pace, pauses, emphasis, volume and tone to bring out a text's meaning and mood. Performing a script adds staying in role, using body language and movement, and responding to other actors.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "drama-reading-aloud.enjamb",
        question: "\"The river ran / beneath the bridge and out to sea.\" How should you read the line break?",
        options: [
          { text: "Keep going: there's no punctuation, so don't stop at the end of the line", correct: true, feedback: "Yes. Follow the sense, not the layout." },
          { text: "Stop for a long pause at the end of every line", feedback: "That breaks up the meaning." },
          { text: "Shout the second line", feedback: "Nothing suggests shouting." },
          { text: "Skip it", feedback: "Read every line." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Mark up your text before reading:** underline words to stress, / for a short pause, // for a long pause, arrows for speeding up or slowing down.",
        "**Performing in role:** think about what your character wants in the scene; react to others even when you're not speaking; face the audience; project your voice.",
      ],
    },
    {
      type: "trap",
      messages: ["Performing a scene, a student only \"switches on\" when it's their line, and looks at the floor the rest of the time."],
      question: {
        kind: "mcq",
        id: "drama-reading-aloud.react",
        question: "What's missing?",
        options: [
          { text: "Staying in role and reacting: the character exists even when silent", correct: true, feedback: "Yes. Reactions make a scene believable." },
          { text: "Louder lines", feedback: "Volume isn't the issue." },
          { text: "Nothing", feedback: "The audience notices the drop." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Mark up for reading aloud: \"She opened the box. Inside, wrapped in old newspaper, was the ring she thought she'd lost forever.\"",
      steps: [
        "Pause after \"box.\" to build anticipation (//).",
        "Slow down through \"wrapped in old newspaper\".",
        "Stress \"ring\" and soften \"lost forever\" to show emotion.",
      ],
      answer: "She opened the box. // Inside, / wrapped in old newspaper, / (slow) was the RING / she thought she'd lost forever. (soft)",
    },
    {
      type: "explain-it",
      id: "drama-reading-aloud.teach",
      prompt: "Teach it: how can you prepare to read a passage aloud expressively?",
      modelAnswer:
        "Read the passage first to understand its meaning and mood. Mark it up: underline words to stress, mark short and long pauses, and note where to speed up or slow down. Choose a tone that suits the mood and different voices for characters. Then practise, following the punctuation, and keep your eyes up when you can.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "drama-reading-aloud.exam-sort",
          question: "Which pace suits each moment?",
          columns: ["Slow", "Fast"],
          rows: [
            { label: "A character says goodbye at a funeral", answer: [0] },
            { label: "A chase through a crowded market", answer: [1] },
            { label: "The moment before a ghost appears", answer: [0] },
          ],
          explanation: "Match the pace to the mood and action.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "drama-reading-aloud.exam-tap",
          question: "Tap the word you would stress to show the speaker's shock.",
          text: "\"You sold my [bike]?\" she gasped.",
          explanation: "Stressing bike shows what shocked her.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "drama-reading-aloud.exam-short",
          question: "Give two ways an actor can show a character's feelings when they have no lines in a scene. [2]",
          modelAnswer: "Through facial expression, e.g. frowning or smiling at what others say.\nThrough body language or movement, e.g. turning away, fidgeting or stepping closer.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Expressive reading", meaning: "Reading aloud with pace, pauses, emphasis, volume and tone that suit the text." }],
      points: [
        "Slow = tension or sadness; fast = action.",
        "Pause before reveals; stress key words.",
        "Poetry: follow punctuation, not line endings.",
        "Mark up: underline, / and //, arrows.",
        "In role: stay in character, react, project.",
      ],
      mistakes: ["Don't stop at every line ending in a poem.", "Don't switch off when you're not speaking."],
      examTips: ["Reading aloud well also shows you understand the text."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "drama-reading-aloud.p-pace",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How should you read a tense moment in a ghost story aloud?",
      "options": [
        {
          "text": "As fast as possible",
          "feedback": "That rushes the tension."
        },
        {
          "text": "In a flat voice",
          "feedback": "No expression."
        },
        {
          "text": "Slowly, with pauses and a quieter voice",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Loudly and cheerfully",
          "feedback": "Doesn't suit the mood."
        }
      ]
    },
    {
      "id": "drama-reading-aloud.p-sort-read",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "How would you read each line aloud?",
      "columns": [
        "Slow and quiet",
        "Fast and loud"
      ],
      "rows": [
        {
          "label": "\"Run! The bridge is collapsing!\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"She held her grandmother's hand for the last time.\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"The door creaked… open.\"",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Match delivery to mood.",
      "form": "table"
    },
    {
      "id": "drama-reading-aloud.p-fix-script",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite the stage direction in the present tense: \"(He whispered nervously.)\"",
      "fields": [
        {
          "answers": [
            "(He whispers nervously.)"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Stage directions use the present tense.",
      "form": "fix"
    },
    {
      "id": "drama-reading-aloud.p-short-silent",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three ways an actor can show a character's feelings while not speaking. [3]",
      "modelAnswer": "Facial expression, e.g. frowning or smiling.\nBody language or posture, e.g. turning away or slumping.\nMovement or reactions to others, e.g. stepping back or fidgeting.",
      "form": "short"
    },
    {
      "id": "drama-reading-aloud.p-st-reading",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Read the line to be read aloud.\n\"She lifted the lid… and there, at the bottom of the box, was the key.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "drama-reading-aloud.p-st-reading-1",
          "question": "Where should the longest pause go?",
          "options": [
            {
              "text": "At the very start",
              "feedback": "Not for suspense."
            },
            {
              "text": "At the ellipsis, after \"lid\"",
              "correct": true,
              "feedback": "Yes. It builds suspense before the reveal."
            },
            {
              "text": "Nowhere",
              "feedback": "A pause builds suspense."
            },
            {
              "text": "After \"She\"",
              "feedback": "That breaks the sense."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "drama-reading-aloud.p-st-reading-2",
          "question": "Tap the word you would stress most.",
          "text": "and there, at the bottom of the box, was the [key].",
          "explanation": "The key is the reveal.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "drama-reading-aloud.p-st-reading-3",
          "question": "Explain how you would vary your pace in this line and why. [2]",
          "modelAnswer": "Slow down before and after the ellipsis to build anticipation.\nThen deliver the reveal (\"was the key\") clearly, perhaps a little slower, for impact.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
