import type { Topic } from "../../schema";

export const imagery: Topic = {
  id: "imagery",
  title: "Imagery",
  summary: "Creating pictures with words: simile, metaphor, extended metaphor, personification, pathetic fallacy and symbols, and explaining what an image suggests by unpacking the comparison.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["\"The city was a beast that never slept; its streets were veins pumping with traffic, and its towers breathed out smoke.\""],
      question: {
        kind: "mcq",
        id: "imagery.hook",
        question: "What is special about this image?",
        options: [
          { text: "One comparison (city = living beast) is developed through several details", correct: true, feedback: "Yes. That's an extended metaphor: veins and breathing keep the beast image going." },
          { text: "It's a simile", feedback: "There's no like or as: it says the city was a beast." },
          { text: "It's onomatopoeia", feedback: "No sound words here." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Simile:** compares using like or as (*her voice was like gravel*). **Metaphor:** says one thing *is* another (*her voice was gravel*); it's often stronger. **Extended metaphor:** a metaphor carried through several lines.",
        "**Personification:** human qualities for something non-human (*the wind howled its grief*). **Pathetic fallacy:** weather or setting that reflects a mood (a storm as a character rages).",
        "**Symbol:** an object that stands for an idea: a dove for peace, a locked door for a secret.",
      ],
    },
    {
      type: "name-it",
      term: "Imagery",
      statement: "Imagery is language that creates pictures in the reader's mind, especially through comparisons (simile, metaphor, personification) and symbols. To explain an image, unpack it: what is compared to what, which qualities are shared, and what that suggests.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "imagery.unpack",
        question: "\"Hope was a candle in the storm.\" What does the metaphor suggest?",
        options: [
          { text: "Hope is small and fragile, but it still gives light in a dangerous time", correct: true, feedback: "Yes. A candle is weak and could go out, but it glows in the dark." },
          { text: "Hope is dangerous", feedback: "The storm is the danger, not hope." },
          { text: "It was a power cut", feedback: "It's figurative, not literal." },
          { text: "Hope is strong and permanent", feedback: "A candle in a storm is the opposite of permanent." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Unpacking an image:** (1) What is being compared? Hope → a candle. (2) What do they share? Light, fragility. (3) What does that suggest? Hope survives but could be lost.",
        "**Pathetic fallacy** works on mood: grey drizzle at a funeral, bright sunshine as a character falls in love. Ask: does the setting match or contrast with the character's feelings?",
      ],
    },
    {
      type: "trap",
      messages: ["\"She ran as fast as she could.\" A student calls this a simile."],
      question: {
        kind: "mcq",
        id: "imagery.not-simile",
        question: "Is it?",
        options: [
          { text: "No: there's no comparison with something else, just a statement of speed", correct: true, feedback: "Yes. A simile compares two different things (ran like a hare)." },
          { text: "Yes: it uses as", feedback: "As alone isn't enough: it needs a comparison." },
          { text: "It's a metaphor", feedback: "It isn't figurative at all." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Explain the image: \"The classroom was a pressure cooker on exam morning.\"",
      steps: [
        "Compared: the classroom and a pressure cooker.",
        "Shared qualities: heat, trapped steam, building pressure, the risk of exploding.",
        "Effect: the students' stress is building and close to bursting, so the reader feels the tension.",
      ],
      answer: "The metaphor compares the classroom to a pressure cooker, suggesting tension that builds with no escape and might explode. It shows how stressed the students are before the exam.",
    },
    {
      type: "explain-it",
      id: "imagery.teach",
      prompt: "Teach it: how do you unpack a metaphor to explain its effect?",
      modelAnswer:
        "Identify the two things being compared, then think about what qualities they share, and explain what that suggests about the subject and how it makes the reader feel. For example, 'hope was a candle in the storm' compares hope to a small flame, suggesting it is fragile but still gives light in a dark, dangerous time.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "imagery.exam-sort",
          question: "Which kind of imagery?",
          columns: ["Simile", "Metaphor", "Personification", "Pathetic fallacy"],
          rows: [
            { label: "The moon was a silver coin.", answer: [1] },
            { label: "As he waited for the bad news, thunder grumbled overhead.", answer: [3] },
            { label: "The old car groaned up the hill.", answer: [2] },
            { label: "His hands were as cold as ice.", answer: [0] },
          ],
          explanation: "Is = metaphor; weather matching mood = pathetic fallacy; a car groaning = personification; as cold as = simile.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "imagery.exam-tap",
          question: "Tap the word that personifies the trees.",
          text: "The tall trees [whispered] secrets to one another in the breeze.",
          explanation: "Whispering is a human action.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "imagery.exam-short",
          question: "\"Her words were daggers.\" Explain what the metaphor suggests. [2]",
          modelAnswer: "It compares her words to sharp weapons.\nIt suggests they were deliberately hurtful and wounded the listener deeply.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Extended metaphor", meaning: "A metaphor developed over several lines." },
        { term: "Pathetic fallacy", meaning: "Weather or setting that reflects a mood or feelings." },
        { term: "Symbol", meaning: "An object that stands for an idea." },
      ],
      points: [
        "Simile (like/as), metaphor (is), personification (human qualities).",
        "Unpack: what's compared → shared qualities → what it suggests.",
        "Pathetic fallacy can match or contrast with a character's mood.",
      ],
      mistakes: ["Don't call every use of as a simile."],
      examTips: ["The best answers explore more than one connotation of the image."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "imagery.p-simile",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"The lake was as still as glass.\" Which device is this?",
      "options": [
        {
          "text": "Metaphor",
          "feedback": "A metaphor doesn't use like or as."
        },
        {
          "text": "Simile",
          "correct": true,
          "feedback": "Yes. It compares using as."
        },
        {
          "text": "Personification",
          "feedback": "The lake isn't given human qualities."
        },
        {
          "text": "Onomatopoeia",
          "feedback": "No sound words."
        }
      ]
    },
    {
      "id": "imagery.p-pathetic",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "As the hero leaves home for the last time, \"heavy grey clouds wept on the rooftops.\" This is an example of:",
      "options": [
        {
          "text": "alliteration",
          "feedback": "Not mainly."
        },
        {
          "text": "a fact",
          "feedback": "It's figurative."
        },
        {
          "text": "a simile",
          "feedback": "There's no like or as."
        },
        {
          "text": "pathetic fallacy",
          "correct": true,
          "feedback": "Yes. The weather mirrors his sadness."
        }
      ]
    },
    {
      "id": "imagery.p-extended",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"Her mind was a stormy sea: thoughts crashed, worries foamed, and she could not find the shore.\" What is this?",
      "options": [
        {
          "text": "A simile",
          "feedback": "No like or as."
        },
        {
          "text": "A rhetorical question",
          "feedback": "No question."
        },
        {
          "text": "An extended metaphor",
          "correct": true,
          "feedback": "Yes. The sea image is developed through several details."
        },
        {
          "text": "Onomatopoeia",
          "feedback": "Not the main device."
        }
      ]
    },
    {
      "id": "imagery.p-tap-personify",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two words that personify the city.",
      "text": "The tired city [yawned] as dawn broke, and its streets [stretched] awake.",
      "explanation": "Yawned and stretched are human actions.",
      "form": "tap"
    },
    {
      "id": "imagery.p-sort-imagery",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which kind of image?",
      "columns": [
        "Simile",
        "Metaphor",
        "Personification",
        "Symbol"
      ],
      "rows": [
        {
          "label": "A white dove released at the end of the war",
          "answer": [
            3
          ]
        },
        {
          "label": "The classroom was a zoo.",
          "answer": [
            1
          ]
        },
        {
          "label": "The leaves danced in the wind.",
          "answer": [
            2
          ]
        },
        {
          "label": "He ran like a cheetah.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Recognise each kind.",
      "form": "table"
    },
    {
      "id": "imagery.p-short-unpack",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "\"Fear was a cold hand on the back of his neck.\" Unpack the metaphor: what is compared, what do they share, and what does it suggest? [3]",
      "modelAnswer": "Fear is compared to a cold hand touching his neck.\nBoth are sudden, chilling and physical, making the skin creep.\nIt suggests his fear is intense and almost physical, as if something is grabbing him.",
      "form": "short"
    },
    {
      "id": "imagery.p-write-image",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write two sentences describing a busy market, using one simile and one metaphor. [3]",
      "modelAnswer": "Describes a busy market.\nUses a correct simile (like/as).\nUses a correct metaphor.",
      "form": "writing"
    },
    {
      "id": "imagery.p-st-imagery",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Read the extract.\n\"The factory was a beast. Its chimneys breathed black smoke, its machines roared, and every morning it swallowed the workers whole.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "imagery.p-st-imagery-1",
          "question": "Which device runs through the whole extract?",
          "options": [
            {
              "text": "A simile",
              "feedback": "No like or as."
            },
            {
              "text": "Alliteration",
              "feedback": "Not the main device."
            },
            {
              "text": "An extended metaphor",
              "correct": true,
              "feedback": "Yes. The factory as a beast."
            },
            {
              "text": "A list of facts",
              "feedback": "It's figurative."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "imagery.p-st-imagery-2",
          "question": "Tap the verb that makes the factory seem most dangerous to the workers.",
          "text": "every morning it [swallowed] the workers whole",
          "explanation": "Swallowed suggests it consumes them.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "imagery.p-st-imagery-3",
          "question": "What is the writer suggesting about the factory? [2]",
          "modelAnswer": "The factory is presented as a monster that dominates and consumes people.\nIt suggests the work is harsh and the workers are powerless or exploited.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
