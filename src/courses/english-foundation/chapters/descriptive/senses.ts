import type { Topic } from "../../schema";

export const senses: Topic = {
  id: "senses",
  title: "Using the senses",
  summary: "Going beyond sight: sound, smell, touch and taste make description vivid and immersive, especially when they all build one mood.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["\"The bakery had cakes in the window.\" / \"The bakery breathed out warm cinnamon, and the bell over the door gave a cheerful clang.\""],
      question: {
        kind: "mcq",
        id: "senses.hook",
        question: "What does the second version use that the first doesn't?",
        options: [
          { text: "Smell, touch (warmth) and sound, not just sight", correct: true, feedback: "Yes. More senses put the reader inside the scene." },
          { text: "More cakes", feedback: "It's about senses, not quantity." },
          { text: "A rhyme", feedback: "No rhyme." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Sensory description",
      statement: "Sensory description appeals to the five senses (sight, sound, smell, touch and taste) so the reader experiences a place or moment as if they were there.",
    },
    {
      type: "chat",
      messages: [
        "**Sight:** colours, light, movement. **Sound:** onomatopoeia, quiet and loud. **Smell:** often the most powerful for memory: smoke, rain on dust, frying onions.",
        "**Touch:** textures and temperature (rough, damp, icy, sticky). **Taste:** salt on the air, metallic fear in the mouth.",
        "Choose sensory details that **match one mood**: for a calm beach, soft sounds and warm sand; for a storm, harsh sounds and stinging rain.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "senses.which",
        question: "\"The air tasted of salt and diesel.\" Which sense?",
        options: [
          { text: "Taste", correct: true, feedback: "Yes. An unusual sense, which makes it memorable." },
          { text: "Sight", feedback: "Nothing is seen." },
          { text: "Touch", feedback: "Not touch." },
          { text: "Sound", feedback: "Not sound." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student lists: \"I could see trees. I could hear birds. I could smell flowers. I could feel the wind.\""],
      question: {
        kind: "mcq",
        id: "senses.list",
        question: "What's the problem?",
        options: [
          { text: "It's a repetitive checklist (\"I could…\") with vague details", correct: true, feedback: "Yes. Weave the senses in with precise details: \"Wind combed through the pines while finches squabbled overhead.\"" },
          { text: "It uses too many senses", feedback: "The senses are fine; the delivery is flat." },
          { text: "Nothing", feedback: "It reads like a list, not a description." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Describe a school canteen at lunchtime using at least three senses, without \"I could see/hear/smell\".",
      steps: [
        "Sound: the roar of voices, scraping chairs.",
        "Smell: chips, gravy, something burnt.",
        "Touch: sticky tables, steam on the windows (sight + touch).",
      ],
      answer: "A roar of voices hit me at the door, punctured by the screech of chairs. The air was thick with chips and gravy and something faintly burnt, and every table I touched was sticky.",
    },
    {
      type: "explain-it",
      id: "senses.teach",
      prompt: "Teach it: why should descriptive writing use more than sight? How should you include the senses?",
      modelAnswer:
        "Using sound, smell, touch and taste as well as sight makes the reader feel they are actually in the place, so the description is more vivid and immersive. The senses should be woven naturally into sentences with precise details (not a list starting \"I could hear\"), and chosen to build one consistent mood.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "senses.exam-sort",
          question: "Which sense does each detail appeal to?",
          columns: ["Sound", "Smell", "Touch", "Taste"],
          rows: [
            { label: "the hiss of the kettle", answer: [0] },
            { label: "the sharp scent of pine", answer: [1] },
            { label: "the rough bark under my palm", answer: [2] },
            { label: "the sour tang of lemon", answer: [3] },
          ],
          explanation: "Precise sensory details.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "senses.exam-tap",
          question: "Tap the word that appeals to touch.",
          text: "The [icy] railing stung my fingers as the ferry pulled away.",
          explanation: "Icy (and stung) describe how it feels.",
        },
        {
          format: "writing",
          kind: "written",
          id: "senses.exam-write",
          question: "Describe a rainy street in 3 sentences, using at least three senses and one mood. [3]",
          modelAnswer: "Uses at least three different senses.\nWeaves them in with precise details (not a list of \"I could…\").\nThe details build one clear mood.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Sensory language", meaning: "Words that appeal to sight, sound, smell, touch or taste." }],
      points: [
        "Use more than sight: smell and touch are especially vivid.",
        "Weave senses into sentences; avoid \"I could see/hear\".",
        "Choose details that all build one mood.",
      ],
      mistakes: ["Don't list the senses one by one."],
      examTips: ["One unexpected sense (taste, texture) makes a description stand out."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "senses.p-smell",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which detail appeals to smell?",
      "options": [
        {
          "text": "a bright red door",
          "feedback": "Sight."
        },
        {
          "text": "a distant drumbeat",
          "feedback": "Sound."
        },
        {
          "text": "the sharp tang of burning wood",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a rough stone wall",
          "feedback": "Touch."
        }
      ]
    },
    {
      "id": "senses.p-list",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What's wrong with \"I could see trees. I could hear birds. I could smell flowers.\"?",
      "options": [
        {
          "text": "It's a repetitive list of vague details",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Nothing",
          "feedback": "It's flat."
        },
        {
          "text": "It uses too many senses",
          "feedback": "No."
        },
        {
          "text": "It's in the past tense",
          "feedback": "Fine."
        }
      ]
    },
    {
      "id": "senses.p-tap-sound",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that appeals to sound.",
      "text": "Gulls [shrieked] above the grey harbour.",
      "explanation": "Shrieked is a sound.",
      "form": "tap"
    },
    {
      "id": "senses.p-sort-sense",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Which sense?",
      "columns": [
        "Sight",
        "Sound",
        "Touch",
        "Taste"
      ],
      "rows": [
        {
          "label": "golden light",
          "answer": [
            0
          ]
        },
        {
          "label": "the clatter of pans",
          "answer": [
            1
          ]
        },
        {
          "label": "damp sand",
          "answer": [
            2
          ]
        },
        {
          "label": "salty air on my lips",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Sensory details.",
      "form": "table"
    },
    {
      "id": "senses.p-fix-sense",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "\"The sticky table\" appeals to which sense? Type one word.",
      "fields": [
        {
          "answers": [
            "touch"
          ],
          "format": "text"
        }
      ],
      "explanation": "Touch.",
      "form": "fix"
    },
    {
      "id": "senses.p-short-mood",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why should sensory details in a description build one mood? [2]",
      "modelAnswer": "Details that all point to one mood create a strong, consistent atmosphere.\nMixed details (cheerful sounds in a frightening scene) confuse the reader and weaken the effect.",
      "form": "short"
    },
    {
      "id": "senses.p-write-senses",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Describe a busy kitchen in 4 sentences using at least four senses, woven into the sentences. [4]",
      "modelAnswer": "Uses at least four different senses.\nWeaves them in with precise details (no \"I could…\" list).\nBuilds one clear mood.\nUses varied sentences.",
      "form": "writing"
    },
    {
      "id": "senses.p-st-forest",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the description.\n\"Pine needles crunched underfoot. Resin scented the cold air, and somewhere a woodpecker drummed.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "senses.p-st-forest-1",
          "question": "Which sense?",
          "columns": [
            "Sound",
            "Smell",
            "Touch"
          ],
          "rows": [
            {
              "label": "needles crunched",
              "answer": [
                0
              ]
            },
            {
              "label": "resin scented the air",
              "answer": [
                1
              ]
            },
            {
              "label": "cold air",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Senses.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "senses.p-st-forest-2",
          "question": "What mood is created?",
          "options": [
            {
              "text": "Angry",
              "feedback": "No."
            },
            {
              "text": "Calm and natural",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Comic",
              "feedback": "No."
            },
            {
              "text": "Frantic",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "written",
          "id": "senses.p-st-forest-3",
          "question": "Why is this better than \"I could hear a woodpecker\"?",
          "modelAnswer": "It weaves the sense into a vivid sentence (drummed) instead of a flat \"I could hear\" list.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
