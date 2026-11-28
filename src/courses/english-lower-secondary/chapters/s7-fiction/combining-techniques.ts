import type { Topic } from "../../schema";

export const combiningTechniques: Topic = {
  id: "combining-techniques",
  title: "How writers combine techniques",
  summary: "Seeing how language, structure and sentence choices work together to create one overall effect (tension, sadness, humour), and writing about several techniques in one connected paragraph.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["\"The corridor stretched ahead. Silent. Somewhere, a door creaked. Then the lights died.\""],
      question: {
        kind: "mcq",
        id: "combining-techniques.hook",
        question: "How is tension created?",
        options: [
          { text: "Several techniques at once: a minor sentence, short sentences, an unseen sound and a sudden event", correct: true, feedback: "Yes. Writers layer techniques so they reinforce one overall effect." },
          { text: "Only the word silent", feedback: "That's one part of a bigger pattern." },
          { text: "By rhyming", feedback: "There's no rhyme." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Writers rarely rely on one device. In a tense scene you might find **short sentences** (pace), **sensory detail** (the creak), **personification** (the lights *died*) and **structure** (a quiet build-up, then a sudden event).",
        "The question to ask isn't just *what devices are there?* but *how do they work together to create the effect?*",
      ],
    },
    {
      type: "name-it",
      term: "Combined effect",
      statement: "A combined effect is the overall impression created when a writer uses several techniques together: language, sentence forms and structure reinforcing each other. A strong analysis names the overall effect first, then shows how each technique contributes to it.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "combining-techniques.effect",
        question: "\"The sun spilled gold across the fields, birds chattered in the hedgerows, and for the first time in months, Maya laughed.\" What is the combined effect?",
        options: [
          { text: "A joyful, hopeful mood after a hard time", correct: true, feedback: "Yes. Warm imagery, lively sounds and the delayed laugh all build happiness and relief." },
          { text: "Fear and danger", feedback: "Nothing threatening here." },
          { text: "Boredom", feedback: "The scene is lively." },
          { text: "Anger", feedback: "Laughing shows joy." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Writing about combined effects:** open with the overall effect (*The writer creates a sense of relief*), then explain two or three techniques with quotations, linking them with phrases like *this is reinforced by*, *as well as*, *combined with*.",
        "**Keep coming back to the effect:** every technique you mention should explain *how* it adds to it.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes: \"There is a simile. There is alliteration. There is a short sentence.\""],
      question: {
        kind: "mcq",
        id: "combining-techniques.list",
        question: "Why is this a weak answer?",
        options: [
          { text: "It lists devices without saying what effect they create or how they work together", correct: true, feedback: "Yes. This is called feature-spotting; it earns very little." },
          { text: "It names too few devices", feedback: "More devices wouldn't help without explanation." },
          { text: "It's too long", feedback: "It's too shallow." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write an analysis of: \"The waves rose higher. Higher. The tiny boat, a toy in the giant's hands, spun helplessly.\"",
      steps: [
        "Overall effect: danger and helplessness.",
        "Technique 1: repetition and the minor sentence \"Higher.\" build pace and fear.",
        "Technique 2: the metaphor of a toy in a giant's hands makes the boat seem small and powerless. Link the two.",
      ],
      answer: "The writer creates a sense of terrifying helplessness. The repetition of \"higher\" in a minor sentence makes the waves feel unstoppable, and this is reinforced by the metaphor of the boat as \"a toy in the giant's hands\", which shows how powerless the people aboard are against the sea.",
    },
    {
      type: "explain-it",
      id: "combining-techniques.teach",
      prompt: "Teach it: how should you write about a passage where a writer uses several techniques?",
      modelAnswer:
        "Start by naming the overall effect, such as tension or sadness. Then explain two or three techniques with short quotations, including language, sentence forms and structure, and show how each one adds to the effect. Link them with phrases like 'this is reinforced by', rather than listing devices one by one.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "combining-techniques.exam-sort",
          question: "Which type of technique is each?",
          columns: ["Language", "Sentence form", "Structure"],
          rows: [
            { label: "A metaphor comparing the storm to an army", answer: [0] },
            { label: "A one-word sentence: \"Gone.\"", answer: [1] },
            { label: "The scene shifts suddenly from calm to chaos", answer: [2] },
            { label: "Sibilance in \"silent, sinister shadows\"", answer: [0] },
          ],
          explanation: "Language = words and imagery; sentence form = how sentences are built; structure = order and shifts.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "combining-techniques.exam-tap",
          question: "Tap the linking phrase that connects two techniques in this analysis.",
          text: "The short sentences build tension, and this is [reinforced by] the dark imagery.",
          explanation: "Reinforced by shows how the techniques work together.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "combining-techniques.exam-short",
          question: "\"The house was silent. Dust lay thick on the piano. Her coat still hung by the door.\" How does the writer create a sense of loss? Refer to two techniques. [3]",
          modelAnswer: "Identifies the overall effect: loss or absence (someone has died or left).\nExplains one technique, e.g. short, plain statements create a quiet, empty mood.\nExplains a second, e.g. details like the dust and the coat suggest she is gone and time has passed.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Feature-spotting", meaning: "Listing devices without explaining their effect." }],
      points: [
        "Name the overall effect first.",
        "Explain 2–3 techniques: language, sentence forms, structure.",
        "Link them: this is reinforced by, combined with, as well as.",
        "Every technique must connect to the effect.",
      ],
      mistakes: ["Don't list devices: explain how they work together."],
      examTips: ["This skill is central to IGCSE language analysis questions."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "combining-techniques.p-combined",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Short sentences, dark imagery and a sudden noise in one paragraph combine mainly to create:",
      "options": [
        {
          "text": "humour",
          "feedback": "None of these features suggest humour."
        },
        {
          "text": "tension",
          "correct": true,
          "feedback": "Yes. They reinforce each other."
        },
        {
          "text": "calm",
          "feedback": "They do the opposite."
        },
        {
          "text": "romance",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "combining-techniques.p-feature-spot",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What is \"feature-spotting\"?",
      "options": [
        {
          "text": "Quoting the text",
          "feedback": "Quoting is fine; explaining is what's missing."
        },
        {
          "text": "Naming techniques without explaining their effect",
          "correct": true,
          "feedback": "Yes. It earns little credit."
        },
        {
          "text": "Writing a review",
          "feedback": "No."
        },
        {
          "text": "Finding the main theme",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "combining-techniques.p-fix-link",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Join with a linking phrase that shows reinforcement: \"The short sentences build tension. The dark imagery adds to it.\"",
      "fields": [
        {
          "answers": [
            "The short sentences build tension, and this is reinforced by the dark imagery.",
            "The short sentences build tension, which is reinforced by the dark imagery.",
            "The short sentences build tension, and the dark imagery reinforces it."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Link techniques rather than listing them.",
      "form": "fix"
    },
    {
      "id": "combining-techniques.p-short-analyse",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "\"The wind howled. Branches clawed at the window. She was alone.\" How does the writer create fear? Refer to two techniques. [3]",
      "modelAnswer": "Names the effect: fear or isolation.\nExplains one technique, e.g. personification (howled, clawed) makes nature seem violent.\nExplains another, e.g. the final short sentence emphasises her isolation.",
      "form": "short"
    },
    {
      "id": "combining-techniques.p-st-analysis",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the extract.\n\"The hospital corridor stretched forever. Fluorescent lights buzzed. Nobody spoke. Then a door opened, and a doctor walked towards them, slowly.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "combining-techniques.p-st-analysis-1",
          "question": "Which type of technique is each?",
          "columns": [
            "Language",
            "Sentence form",
            "Structure"
          ],
          "rows": [
            {
              "label": "\"stretched forever\"",
              "answer": [
                0
              ]
            },
            {
              "label": "\"Nobody spoke.\"",
              "answer": [
                1
              ]
            },
            {
              "label": "The quiet build-up before the doctor appears",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Three kinds of technique.",
          "marks": 3
        },
        {
          "kind": "tap",
          "id": "combining-techniques.p-st-analysis-2",
          "question": "Tap the word that delays the news and builds tension.",
          "text": "a doctor walked towards them, [slowly]",
          "explanation": "Slowly, placed at the end, stretches the moment.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "combining-techniques.p-st-analysis-3",
          "question": "How do the techniques work together to create tension? [2]",
          "modelAnswer": "The exaggeration and short sentences make the wait feel endless and silent.\nThe structure delays the doctor's arrival and the word slowly, so the reader shares the family's dread.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
