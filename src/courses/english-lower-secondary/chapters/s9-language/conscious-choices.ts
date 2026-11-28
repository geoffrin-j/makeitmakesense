import type { Topic } from "../../schema";

export const consciousChoices: Topic = {
  id: "conscious-choices",
  title: "Conscious language choices in your writing",
  summary: "Writing like a reader: choosing each important word for its connotations, controlling tone through vocabulary, building semantic fields in your own descriptions, and being able to explain why you chose what you did.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A writer describing a market changes \"walked\" to \"wove\", \"loud\" to \"clamouring\", and \"the stalls\" to \"the stalls, heavy with mangoes\"."],
      question: {
        kind: "mcq",
        id: "conscious-choices.hook",
        question: "What is the writer doing?",
        options: [
          { text: "Choosing each key word deliberately for the picture and mood it creates", correct: true, feedback: "Yes. Conscious choices turn ordinary writing into crafted writing." },
          { text: "Adding random long words", feedback: "Each change has a purpose." },
          { text: "Making it shorter", feedback: "It's more precise, not shorter." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Choose for connotation:** *wove* suggests skill and a crowd to move through; *clamouring* suggests noise and demand. Ask of every key word: what does it suggest?",
        "**Build a semantic field on purpose:** to make a forest threatening, gather words from the field of a predator: *the trees crouched, branches clawed, shadows stalked*.",
        "**Control tone:** a humorous piece might use exaggeration and bathos; a tense one plain, sharp verbs.",
      ],
    },
    {
      type: "name-it",
      term: "Conscious language choices",
      statement: "Making conscious language choices means selecting key words for their connotations, building deliberate patterns such as semantic fields, controlling tone through vocabulary, and being able to explain the effect you intended, just as you would analyse a published writer.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "conscious-choices.field",
        question: "To make a hospital waiting room feel tense, which set of words builds the best semantic field?",
        options: [
          { text: "ticking, waiting, countdown, seconds", correct: true, feedback: "Yes. A field of time builds the strain of waiting." },
          { text: "sunny, cheerful, bright, happy", feedback: "That builds the opposite mood." },
          { text: "big, nice, good, fine", feedback: "Vague words create no field." },
          { text: "cake, party, balloons, games", feedback: "Wrong mood." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Revise with questions:** Which three words in this paragraph matter most? Are they the best possible choices? Do they work together?",
        "**Explain your choices:** reflective commentaries ask *why did you choose this word?* A good answer names the connotation and the intended effect.",
      ],
    },
    {
      type: "trap",
      messages: ["A student's tense ghost story includes: \"The ghost was super scary and kind of floaty.\""],
      question: {
        kind: "mcq",
        id: "conscious-choices.tone",
        question: "What's the problem?",
        options: [
          { text: "Casual, vague words (super, kind of) undercut the tense tone", correct: true, feedback: "Yes. Vocabulary must match the intended mood." },
          { text: "Ghosts can't be described", feedback: "They can, carefully." },
          { text: "It's too formal", feedback: "It's too casual." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Improve and explain: \"The sea was rough and the boat moved a lot.\"",
      steps: [
        "Choose verbs with violent connotations for the sea: heaved, hurled.",
        "Choose a verb for the boat that shows helplessness: was tossed, pitched.",
        "Explain the intended effect.",
      ],
      answer: "\"The sea heaved and hurled itself at the hull, and the little boat pitched like a cork.\" Heaved and hurled make the sea seem deliberately violent; \"like a cork\" shows the boat's helplessness, so the reader feels the danger.",
    },
    {
      type: "explain-it",
      id: "conscious-choices.teach",
      prompt: "Teach it: how can you make your language choices more deliberate?",
      modelAnswer:
        "Decide the effect you want, then choose each key word for its connotations rather than its first meaning. Build patterns, such as a semantic field of war or illness, so images work together. Make sure your vocabulary matches the tone, and when revising, identify the most important words and test whether they are the best choices. You should be able to explain why you chose them.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "conscious-choices.exam-sort",
          question: "Which mood does each verb help create?",
          columns: ["Threatening", "Peaceful"],
          rows: [
            { label: "the shadows stalked", answer: [0] },
            { label: "the river drifted", answer: [1] },
            { label: "the wind snarled", answer: [0] },
            { label: "the leaves whispered softly", answer: [1] },
          ],
          explanation: "Verbs carry mood.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "conscious-choices.exam-fix",
          question: "Replace *went* with a verb that suggests nervousness: \"She went into the dark room.\"",
          fields: [{ answers: ["She crept into the dark room.", "She edged into the dark room.", "She tiptoed into the dark room.", "She inched into the dark room.", "She stepped cautiously into the dark room.", "She slipped into the dark room.", "She stole into the dark room."], format: "sentence" }],
          explanation: "A precise verb carries the feeling.",
        },
        {
          format: "writing",
          kind: "written",
          id: "conscious-choices.exam-write",
          question: "Write 3–4 sentences describing an abandoned fairground, using a deliberate semantic field. Then name the field in one sentence. [4]",
          modelAnswer: "Describes the abandoned fairground vividly.\nUses several words from one clear semantic field (e.g. death, sleep, ghosts).\nThe field creates a consistent mood.\nCorrectly names the semantic field and its intended effect.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Conscious choice", meaning: "A word chosen deliberately for its connotations and effect." }],
      points: [
        "Choose key words for connotation.",
        "Build semantic fields on purpose.",
        "Match vocabulary to tone.",
        "Be able to explain every important choice.",
      ],
      mistakes: ["Don't let casual words undercut a serious mood."],
      examTips: ["Examiners notice when vocabulary is chosen for effect, not just for length."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "conscious-choices.p-verb",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which verb best creates a threatening forest?",
      "options": [
        {
          "text": "The trees were there.",
          "feedback": "Flat."
        },
        {
          "text": "The trees loomed.",
          "correct": true,
          "feedback": "Yes. Loomed suggests a menacing height."
        },
        {
          "text": "The trees swayed gently.",
          "feedback": "Peaceful."
        },
        {
          "text": "The trees grew.",
          "feedback": "Neutral."
        }
      ]
    },
    {
      "id": "conscious-choices.p-clash",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In a piece aiming at quiet grief, which word clashes?",
      "options": [
        {
          "text": "empty",
          "feedback": "Fits."
        },
        {
          "text": "hushed",
          "feedback": "Fits."
        },
        {
          "text": "faded",
          "feedback": "Fits."
        },
        {
          "text": "hilarious",
          "correct": true,
          "feedback": "Yes. It breaks the mood."
        }
      ]
    },
    {
      "id": "conscious-choices.p-tap-clash",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that clashes with the calm mood.",
      "text": "Mist lay softly on the lake, and the reeds [shrieked] in the breeze.",
      "explanation": "Shrieked breaks the calm.",
      "form": "tap"
    },
    {
      "id": "conscious-choices.p-sort-mood",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which mood does each choice support?",
      "columns": [
        "Dread",
        "Joy"
      ],
      "rows": [
        {
          "label": "shadows crept",
          "answer": [
            0
          ]
        },
        {
          "label": "laughter spilled",
          "answer": [
            1
          ]
        },
        {
          "label": "the door groaned",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Words carry mood.",
      "form": "table"
    },
    {
      "id": "conscious-choices.p-fix-precise",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Replace *walked quietly* with one verb: \"She walked quietly past the sleeping dog.\"",
      "fields": [
        {
          "answers": [
            "She crept past the sleeping dog.",
            "She tiptoed past the sleeping dog.",
            "She sneaked past the sleeping dog.",
            "She snuck past the sleeping dog.",
            "She stole past the sleeping dog.",
            "She slipped past the sleeping dog.",
            "She edged past the sleeping dog."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One precise verb.",
      "form": "fix"
    },
    {
      "id": "conscious-choices.p-short-explain",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "\"The sea hurled itself at the harbour wall.\" Explain the writer's choice of *hurled* and how it creates mood. [3]",
      "modelAnswer": "Hurled suggests violent, deliberate throwing.\nIt personifies the sea as aggressive and angry.\nThis creates a mood of danger and power.",
      "form": "short"
    },
    {
      "id": "conscious-choices.p-write-effect",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Describe a deserted school corridor at night (4–5 sentences) for an uneasy effect, then explain two word choices. [5]",
      "modelAnswer": "Creates a clear uneasy mood.\nUses precise, deliberate vocabulary.\nUses imagery or a semantic field consistently.\nExplains one word choice and its effect.\nExplains a second word choice and its effect.",
      "form": "writing"
    },
    {
      "id": "conscious-choices.p-st-draft",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Read the draft.\n\"The haunted house was super creepy and kind of scary, and the door made a noise.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "conscious-choices.p-st-draft-1",
          "question": "Tap the two phrases that weaken the tense mood.",
          "text": "The haunted house was [super creepy] and [kind of scary]",
          "explanation": "Casual, vague phrases undercut tension.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "conscious-choices.p-st-draft-2",
          "question": "Which revision is strongest?",
          "options": [
            {
              "text": "\"The door was really scary.\"",
              "feedback": "Vague."
            },
            {
              "text": "\"The door was a door.\"",
              "feedback": "No effect."
            },
            {
              "text": "\"The door groaned open, and the darkness behind it waited.\"",
              "correct": true,
              "feedback": "Yes. Precise verbs and personification."
            },
            {
              "text": "\"The door was super creepy.\"",
              "feedback": "Still casual."
            }
          ]
        },
        {
          "kind": "written",
          "id": "conscious-choices.p-st-draft-3",
          "question": "Explain why your chosen revision is more effective. [2]",
          "modelAnswer": "Precise verbs (groaned, waited) create sound and threat.\nPersonifying the darkness makes it feel alive and menacing, building tension.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
