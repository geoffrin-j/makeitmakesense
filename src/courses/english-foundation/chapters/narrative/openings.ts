import type { Topic } from "../../schema";

export const openings: Topic = {
  id: "openings",
  title: "Openings that hook",
  summary: "Five ways to start a story that grabs the reader (action, dialogue, a question, a striking description, a surprising statement), and the openings to avoid.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"One day I woke up and had breakfast.\"\n(b) \"The day I found the key, the river turned red.\""],
      question: {
        kind: "mcq",
        id: "openings.hook",
        question: "Which makes you want to read on?",
        options: [
          { text: "(b)", correct: true, feedback: "Yes. It raises questions instantly: what key? Why red? A hook." },
          { text: "(a)", feedback: "It's an ordinary routine: nothing to wonder about." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Hook",
      statement: "A hook is an opening that grabs the reader's attention and makes them want to read on, usually by raising a question, creating intrigue or dropping them into action.",
    },
    {
      type: "chat",
      messages: [
        "**Action:** start mid-moment. \"I was halfway up the cliff when the rope snapped.\"",
        "**Dialogue:** \"'Don't open it,' Grandma whispered.\"",
        "**Question:** \"Have you ever heard a house breathe?\"",
        "**Striking description:** \"The city glittered like a spilled jewellery box, and somewhere in it, someone was lying.\"",
        "**Surprising statement:** \"Nobody believed me when I said the dog could talk.\"",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "openings.type",
        question: "\"Run!\" shouted Leo, as the ground began to shake. Which kind of opening?",
        options: [
          { text: "Dialogue and action", correct: true, feedback: "Yes. A command shouted in a moment of danger." },
          { text: "A question", feedback: "It's a command." },
          { text: "A calm description", feedback: "It's anything but calm." },
          { text: "A summary of the plot", feedback: "It drops us into a moment." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student starts: \"Hi, my name is Ella and I am going to tell you a story about the time I went to the beach.\""],
      question: {
        kind: "mcq",
        id: "openings.weak",
        question: "Why is this a weak opening?",
        options: [
          { text: "It announces the story instead of starting it, so there's no hook", correct: true, feedback: "Yes. Start inside the story: \"The wave came out of nowhere.\"" },
          { text: "Stories can't be about beaches", feedback: "The topic is fine." },
          { text: "It's too exciting", feedback: "The opposite." },
        ],
      },
      after: ["Also avoid \"One day…\", waking up in the morning, and \"it was all a dream\" endings: examiners see them constantly."],
    },
    {
      type: "worked",
      problem: "Improve the opening: \"One day I went into the forest with my friend.\"",
      steps: [
        "Choose a hook type: action or a striking detail.",
        "Start in the middle of a moment that raises a question.",
        "Hint at what's to come without explaining it.",
      ],
      answer: "We had been walking for an hour when Sam stopped, pointed at the ground and whispered, \"Those aren't our footprints.\"",
    },
    {
      type: "explain-it",
      id: "openings.teach",
      prompt: "Teach it: what makes a good story opening? Give two different examples.",
      modelAnswer:
        "A good opening hooks the reader by raising a question or creating intrigue, so they want to read on, instead of announcing the story or describing an ordinary routine. For example, an action opening drops you into a moment (\"The rope snapped.\"), and a surprising statement makes you curious (\"Nobody believed me when I said the dog could talk.\").",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "openings.exam-sort",
          question: "Which kind of opening?",
          columns: ["Action", "Dialogue", "Question", "Surprising statement"],
          rows: [
            { label: "\"Get down!\" yelled Mum.", answer: [1] },
            { label: "Have you ever kept a secret for ten years?", answer: [2] },
            { label: "The car skidded off the road.", answer: [0] },
            { label: "My grandfather was a famous thief.", answer: [3] },
          ],
          explanation: "Each type hooks in a different way.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "openings.exam-best",
          question: "Which is the strongest opening?",
          options: [
            { text: "The letter had no stamp, no name, and no reason to be on my pillow.", correct: true, feedback: "Yes. Mysterious and specific." },
            { text: "One day I got a letter.", feedback: "Flat." },
            { text: "This is a story about a letter.", feedback: "Announces instead of starting." },
            { text: "I woke up and brushed my teeth.", feedback: "Ordinary routine." },
          ],
        },
        {
          format: "writing",
          kind: "written",
          id: "openings.exam-write",
          question: "Write two different hooking opening sentences for a story called \"The Last Train\". [2]",
          modelAnswer: "A first hooking opening (e.g. action, dialogue or a striking description) that raises a question.\nA second opening using a different technique, also linked to the title.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Hook", meaning: "An opening that grabs attention and makes the reader want to read on." }],
      points: [
        "Hooks: action, dialogue, a question, a striking description, a surprising statement.",
        "Start inside the story, not before it.",
        "Raise a question in the reader's mind.",
      ],
      mistakes: ["Avoid \"One day…\", waking up, \"Hi, my name is…\", and \"it was all a dream\"."],
      examTips: ["Know how your story ends before you write the opening, so your hook can point towards it."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "openings.p-hook",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which opening hooks best?",
      "options": [
        {
          "text": "One day I woke up.",
          "feedback": "Flat."
        },
        {
          "text": "I like stories.",
          "feedback": "No hook."
        },
        {
          "text": "The phone rang at 3 a.m. Nobody ever called at 3 a.m.",
          "correct": true,
          "feedback": "Yes: intrigue."
        },
        {
          "text": "This is a story about me.",
          "feedback": "Announces."
        }
      ]
    },
    {
      "id": "openings.p-inmedias",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"I was halfway across the frozen lake when I heard the crack.\" Which opening technique?",
      "options": [
        {
          "text": "Dialogue",
          "feedback": "No."
        },
        {
          "text": "A question",
          "feedback": "No."
        },
        {
          "text": "Starting in the middle of the action",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A summary",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "openings.p-sort-opening",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which opening technique?",
      "columns": [
        "Dialogue",
        "Question",
        "Action"
      ],
      "rows": [
        {
          "label": "\"Don't look back,\" she whispered.",
          "answer": [
            0
          ]
        },
        {
          "label": "Have you ever been truly lost?",
          "answer": [
            1
          ]
        },
        {
          "label": "The car spun off the road.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Three hooks.",
      "form": "table"
    },
    {
      "id": "openings.p-fix-term",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the word for an opening that grabs the reader's attention.",
      "fields": [
        {
          "answers": [
            "hook"
          ],
          "format": "text"
        }
      ],
      "explanation": "A hook.",
      "form": "fix"
    },
    {
      "id": "openings.p-short-avoid",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Name two story openings to avoid and say why. [2]",
      "modelAnswer": "\"One day…\" or waking up in the morning: they're overused and flat.\n\"Hi, my name is…\": it announces the story instead of starting it, so there's no hook.",
      "form": "short"
    },
    {
      "id": "openings.p-write-opening",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a hooking opening (2–3 sentences) for a story called \"The Locked Room\". [3]",
      "modelAnswer": "Uses a recognisable hook (action, dialogue, question, striking description or surprising statement).\nRaises a question that makes the reader want to read on.\nLinks to the title.",
      "form": "writing"
    },
    {
      "id": "openings.p-st-opening",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the story opening.\n\"One day I went to school. It was a normal day. Then something weird happened.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "openings.p-st-opening-1",
          "question": "What's the main weakness?",
          "options": [
            {
              "text": "It's too exciting",
              "feedback": "No."
            },
            {
              "text": "It has dialogue",
              "feedback": "No dialogue."
            },
            {
              "text": "It starts with a flat, ordinary routine and no hook",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It's too long",
              "feedback": "It's short."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "openings.p-st-opening-2",
          "question": "Tap the word that makes it vague.",
          "text": "Then something [weird] happened.",
          "explanation": "Weird tells, but shows nothing.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "openings.p-st-opening-3",
          "question": "Rewrite the opening with a hook.",
          "modelAnswer": "Uses a hook technique (action, dialogue, striking detail).\nStarts inside the moment, raising a question.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
