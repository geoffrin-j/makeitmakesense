import type { Topic } from "../../schema";

export const similesMetaphors: Topic = {
  id: "similes-metaphors",
  title: "Similes and metaphors",
  summary: "Comparisons that create pictures: similes with like or as, metaphors that say one thing is another, and how to explain their effect rather than just name them.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"The classroom was noisy.\"\n(b) \"The classroom was a zoo.\""],
      question: {
        kind: "mcq",
        id: "similes-metaphors.hook",
        question: "What does (b) add?",
        options: [
          { text: "A picture: wild, chaotic, animals everywhere", correct: true, feedback: "Yes. Comparing the classroom to a zoo suggests noise, chaos and wild behaviour, all at once." },
          { text: "A fact about animals in the room", feedback: "There are no real animals: it's a comparison." },
          { text: "Nothing: it means the same", feedback: "It carries much more than \"noisy\"." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Simile and metaphor",
      statement: "A simile compares one thing to another using like or as (her voice was like honey). A metaphor says one thing is another (the classroom was a zoo). Both create images and suggest qualities.",
    },
    {
      type: "chat",
      messages: [
        "**Simile:** \"He ran **like** the wind.\" \"As cold **as** ice.\" The comparison is openly signalled.",
        "**Metaphor:** \"Time is a thief.\" \"She was a rock for her family.\" Stronger, because it says the thing *is* the other.",
        "To **explain the effect**, ask: what qualities does the comparison carry over? A rock is strong, steady and dependable, so \"she was a rock\" suggests she supported everyone.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "similes-metaphors.which",
        question: "\"The snow was a white blanket over the town.\" Which is it?",
        options: [
          { text: "A metaphor", correct: true, feedback: "Yes. It says the snow was a blanket, without like or as." },
          { text: "A simile", feedback: "There's no like or as." },
          { text: "Personification", feedback: "Nothing is given human qualities." },
          { text: "Alliteration", feedback: "That's about repeated sounds." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student writes: \"The writer uses a metaphor, 'a white blanket'. This creates a picture in the reader's mind.\""],
      question: {
        kind: "mcq",
        id: "similes-metaphors.vague",
        question: "How could the explanation be better?",
        options: [
          { text: "Say what the blanket suggests: the snow is thick, soft and covers everything, making the town seem quiet and peaceful", correct: true, feedback: "Yes. \"Creates a picture\" is true of every image. Explain which qualities are carried over and the effect." },
          { text: "Name a different technique", feedback: "Naming it is fine; the explanation needs to be specific." },
          { text: "Use a longer quotation", feedback: "The quotation's fine; the explanation needs depth." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Explain the effect: \"The old man's hands were as rough as tree bark.\"",
      steps: [
        "Identify: a simile (as … as).",
        "What qualities does tree bark have? Rough, cracked, hard, old, weathered.",
        "Effect: it suggests the man has worked hard outdoors for many years; his hands are tough and worn, which tells us about his life.",
      ],
      answer: "The simile compares his hands to tree bark, suggesting they are cracked and hardened by years of outdoor work, so we picture a tough, weathered man who has lived a hard life.",
    },
    {
      type: "explain-it",
      id: "similes-metaphors.teach",
      prompt: "Teach it: what's the difference between a simile and a metaphor, and how should you write about their effect?",
      modelAnswer:
        "A simile compares using like or as (\"as brave as a lion\"); a metaphor says one thing is another (\"he was a lion in battle\"). To write about their effect, say what qualities are carried over from the thing compared, such as a lion's courage and strength, and what that makes the reader think or feel, rather than just saying it creates an image.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "similes-metaphors.exam-sort",
          question: "Simile or metaphor?",
          columns: ["Simile", "Metaphor"],
          rows: [
            { label: "Her smile was sunshine.", answer: [1] },
            { label: "He was as quiet as a mouse.", answer: [0] },
            { label: "The road was a ribbon through the hills.", answer: [1] },
            { label: "The crowd moved like a wave.", answer: [0] },
          ],
          explanation: "Like or as = simile; saying it IS something = metaphor.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "similes-metaphors.exam-tap",
          question: "Tap the word that signals a simile.",
          text: "The lake was still, and the moon floated on it [like] a silver coin.",
          explanation: "Like signals a simile: the moon is compared to a silver coin.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "similes-metaphors.exam-write",
          question: "\"My brother is a volcano when he loses a game.\" Explain the effect of the metaphor. [2]",
          modelAnswer: "It compares the brother to a volcano, which builds up and then erupts violently.\nThis suggests his anger explodes suddenly and dramatically when he loses (and can be frightening).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Simile", meaning: "A comparison using like or as (as cold as ice)." },
        { term: "Metaphor", meaning: "Saying one thing is another (time is a thief)." },
        { term: "Imagery", meaning: "Language that creates pictures in the reader's mind." },
      ],
      points: [
        "Explain the effect: which qualities are carried over, and what the reader pictures or feels.",
        "Metaphors are often stronger than similes because they're more direct.",
      ],
      mistakes: ["Don't write \"it creates a picture\" or \"makes it interesting\" without saying what picture.", "Don't call something a simile without like or as."],
      examTips: ["Identify → quote → explain the qualities → effect on the reader."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "similes-metaphors.p-simile",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a simile?",
      "options": [
        {
          "text": "The baby's bed bounced.",
          "feedback": "Literal."
        },
        {
          "text": "The baby slept like a log.",
          "correct": true,
          "feedback": "Yes. Like signals a simile."
        },
        {
          "text": "The baby was a little angel.",
          "feedback": "Metaphor."
        },
        {
          "text": "The baby snored.",
          "feedback": "Literal."
        }
      ]
    },
    {
      "id": "similes-metaphors.p-effect",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"Her words were daggers.\" What is the effect of the metaphor?",
      "options": [
        {
          "text": "It suggests her words were sharp and deeply hurtful",
          "correct": true,
          "feedback": "Yes. Daggers carry the idea of wounding."
        },
        {
          "text": "It shows she spoke quietly",
          "feedback": "Daggers suggest harm, not volume."
        },
        {
          "text": "It creates a happy mood",
          "feedback": "The opposite."
        },
        {
          "text": "It shows she carried weapons",
          "feedback": "It's a metaphor, not literal."
        }
      ]
    },
    {
      "id": "similes-metaphors.p-tap-like",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that signals the simile.",
      "text": "The clouds drifted [like] cotton balls across the sky.",
      "explanation": "Like signals a simile.",
      "form": "tap"
    },
    {
      "id": "similes-metaphors.p-sort-tech",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which technique?",
      "columns": [
        "Simile",
        "Metaphor",
        "Personification"
      ],
      "rows": [
        {
          "label": "The moon was a silver coin.",
          "answer": [
            1
          ]
        },
        {
          "label": "The wind whispered secrets.",
          "answer": [
            2
          ]
        },
        {
          "label": "He was as fast as a cheetah.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Like/as = simile; is = metaphor; human action = personification.",
      "form": "table"
    },
    {
      "id": "similes-metaphors.p-fix-type",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "\"Life is a rollercoaster.\" Type the name of the technique.",
      "fields": [
        {
          "answers": [
            "metaphor"
          ],
          "format": "text"
        }
      ],
      "explanation": "It says life IS a rollercoaster.",
      "form": "fix"
    },
    {
      "id": "similes-metaphors.p-short-diff",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain the difference between a simile and a metaphor, with an example of each. [2]",
      "modelAnswer": "A simile compares using like or as, e.g. as brave as a lion.\nA metaphor says one thing is another, e.g. he was a lion in battle.",
      "form": "short"
    },
    {
      "id": "similes-metaphors.p-write-images",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write three sentences describing a thunderstorm: one with a simile, one with a metaphor and one with personification. [3]",
      "modelAnswer": "Includes a correct simile (like/as).\nIncludes a correct metaphor.\nIncludes a correct personification.",
      "form": "writing"
    },
    {
      "id": "similes-metaphors.p-st-market",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "Read the passage.\n\"The market was a beehive of activity. Voices buzzed like insects, and the sun beat down on the stalls.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "similes-metaphors.p-st-market-1",
          "question": "Which technique?",
          "columns": [
            "Simile",
            "Metaphor",
            "Personification"
          ],
          "rows": [
            {
              "label": "The market was a beehive",
              "answer": [
                1
              ]
            },
            {
              "label": "Voices buzzed like insects",
              "answer": [
                0
              ]
            },
            {
              "label": "the sun beat down",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Is / like / human action.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "similes-metaphors.p-st-market-2",
          "question": "What does \"beehive\" suggest about the market?",
          "options": [
            {
              "text": "It's dangerous",
              "feedback": "Busy, not dangerous."
            },
            {
              "text": "It sells honey",
              "feedback": "It's a metaphor."
            },
            {
              "text": "It's crowded, busy and full of noise",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It's empty",
              "feedback": "The opposite."
            }
          ]
        },
        {
          "kind": "written",
          "id": "similes-metaphors.p-st-market-3",
          "question": "Explain the effect of \"the sun beat down\".",
          "modelAnswer": "Beat gives the sun a forceful human action, suggesting harsh, intense heat pressing down.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
