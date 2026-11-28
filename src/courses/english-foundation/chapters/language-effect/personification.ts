import type { Topic } from "../../schema";

export const personification: Topic = {
  id: "personification",
  title: "Personification",
  summary: "Giving objects, nature and ideas human qualities: the wind howled, the house watched. How it creates mood and how to explain it.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["\"The wind howled and clawed at the windows.\""],
      question: {
        kind: "mcq",
        id: "personification.hook",
        question: "How does the wind seem?",
        options: [
          { text: "Like a wild, angry creature trying to get in", correct: true, feedback: "Yes. Howling and clawing are things living creatures do, so the wind seems alive and threatening." },
          { text: "Gentle and calm", feedback: "Howled and clawed suggest the opposite." },
          { text: "Exactly as wind normally is", feedback: "The verbs make it more than ordinary wind." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Personification",
      statement: "Personification gives human (or living) qualities, actions or feelings to something non-human, such as an object, the weather or an idea: the sun smiled; the old house groaned.",
    },
    {
      type: "chat",
      messages: [
        "Personification is usually in the **verb** or **adjective**: \"The trees **whispered**.\" \"The **angry** sea.\" \"Hunger **gnawed** at him.\"",
        "It sets **mood**: \"The sun smiled on the village\" feels warm and happy; \"The shadows crept towards us\" feels sinister.",
        "To explain it, ask: what human action or feeling is given, and what does that suggest about the thing and the mood?",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "personification.which",
        question: "Which sentence uses personification?",
        options: [
          { text: "The city never sleeps.", correct: true, feedback: "Yes. Sleeping is a human action, given to a city: it suggests it's busy day and night." },
          { text: "The city is very large.", feedback: "A plain description." },
          { text: "The city is like an anthill.", feedback: "That's a simile." },
          { text: "The city has two million people.", feedback: "A fact." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["\"The dog barked angrily at the postman.\""],
      question: {
        kind: "mcq",
        id: "personification.animal",
        question: "Is this personification?",
        options: [
          { text: "No: dogs really bark and can be angry", correct: true, feedback: "Yes. Personification gives human qualities to things that can't really have them, like objects, weather or ideas." },
          { text: "Yes: angrily is a human feeling", feedback: "Animals can show anger, so it's a literal description." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Explain the effect: \"The abandoned factory stared at us with broken eyes.\"",
      steps: [
        "Identify: personification (the factory stares; its windows are \"eyes\").",
        "What human quality? Watching, staring, being aware of us.",
        "Effect: the empty building seems alive and hostile, as if watching the visitors, which creates an eerie, uneasy mood. \"Broken\" suggests damage and decay.",
      ],
      answer: "Giving the factory \"broken eyes\" that \"stared\" makes it seem alive and watchful, creating an eerie, threatening mood, while \"broken\" hints at its decay.",
    },
    {
      type: "explain-it",
      id: "personification.teach",
      prompt: "Teach it: how does personification help create mood? Give two contrasting examples.",
      modelAnswer:
        "By giving something non-human a human action or feeling, personification makes it seem alive and shapes how we feel about it. \"The sun smiled on the beach\" creates a warm, cheerful mood because smiling is friendly, while \"the fog crept through the streets\" creates a sinister mood because creeping suggests someone sneaking up on you.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "personification.exam-tap",
          question: "Tap the word that personifies the old car.",
          text: "Dad's old car [coughed] twice and finally started.",
          explanation: "Coughing is a human action: the car seems tired and unwell.",
        },
        {
          format: "sort",
          kind: "grid",
          id: "personification.exam-sort",
          question: "Which technique is it?",
          columns: ["Personification", "Simile", "Metaphor"],
          rows: [
            { label: "The leaves danced in the breeze.", answer: [0] },
            { label: "The leaves were like confetti.", answer: [1] },
            { label: "The leaves were a golden carpet.", answer: [2] },
          ],
          explanation: "Dancing is a human action; like = simile; were a carpet = metaphor.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "personification.exam-write",
          question: "\"The thunder grumbled in the distance.\" Explain the effect of the personification. [2]",
          modelAnswer: "Grumbled gives the thunder a human action, like a bad-tempered person complaining.\nIt suggests a storm that is far away but threatening and getting closer, creating a tense, uneasy mood.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Personification", meaning: "Giving human qualities, actions or feelings to something non-human." }],
      points: [
        "Often in a verb (the trees whispered) or adjective (the angry sea).",
        "Sets mood: smiled = warm; crept, clawed = threatening.",
        "Explain: which human quality, what it suggests, what mood it creates.",
      ],
      mistakes: ["Don't call animals doing animal things personification."],
      examTips: ["In descriptive writing, one or two well-chosen personifications set the mood quickly."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "personification.p-person",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"The kettle sang on the stove.\" Which technique?",
      "options": [
        {
          "text": "Alliteration",
          "feedback": "No repeated first sounds."
        },
        {
          "text": "Statistic",
          "feedback": "No numbers."
        },
        {
          "text": "Simile",
          "feedback": "No like or as."
        },
        {
          "text": "Personification",
          "correct": true,
          "feedback": "Yes. Singing is a human action."
        }
      ]
    },
    {
      "id": "personification.p-tap-person",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that personifies the city.",
      "text": "At night the city [breathed] slowly under its blanket of lights.",
      "explanation": "Breathing is a human/living action.",
      "form": "tap"
    },
    {
      "id": "personification.p-fix-verb",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type a verb that personifies the sun as friendly: \"The sun ___ down on the picnic.\"",
      "fields": [
        {
          "answers": [
            "smiled",
            "beamed",
            "grinned"
          ],
          "format": "text"
        }
      ],
      "explanation": "Smiled/beamed gives the sun a friendly human action.",
      "form": "fix"
    },
    {
      "id": "personification.p-short-effect",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "\"The fog crept through the streets.\" Explain the effect of the personification. [2]",
      "modelAnswer": "Crept gives the fog a human action, like someone sneaking.\nIt makes the fog seem secretive and threatening, creating a sinister mood.",
      "form": "short"
    },
    {
      "id": "personification.p-st-house",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Read the passage.\n\"The old house groaned in the wind. Its shutters rattled, and the front door creaked open as if inviting us in.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "personification.p-st-house-1",
          "question": "Tap the word that personifies the house.",
          "text": "The old house [groaned] in the wind.",
          "explanation": "Groaning is a human sound.",
          "marks": 1
        },
        {
          "kind": "tap",
          "id": "personification.p-st-house-2",
          "question": "Tap the onomatopoeic word.",
          "text": "Its shutters [rattled]",
          "explanation": "Rattled imitates the sound.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "personification.p-st-house-3",
          "question": "Explain how the writer makes the house seem unsettling.",
          "modelAnswer": "Personification (groaned, inviting us in) makes the house seem alive and aware.\nSound words (rattled, creaked) build an eerie atmosphere, so it feels as if the house is luring them in.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
