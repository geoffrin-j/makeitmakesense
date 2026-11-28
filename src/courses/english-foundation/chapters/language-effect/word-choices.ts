import type { Topic } from "../../schema";

export const wordChoices: Topic = {
  id: "word-choices",
  title: "Writers' word choices",
  summary: "Why \"strode\" not \"walked\": zooming in on single words, their connotations and strength, and explaining exactly what each choice makes the reader see or feel.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["\"The headteacher walked into the hall.\" / \"The headteacher strode into the hall.\""],
      question: {
        kind: "mcq",
        id: "word-choices.hook",
        question: "What does \"strode\" tell you that \"walked\" doesn't?",
        options: [
          { text: "She moved with long, confident steps: she's in charge", correct: true, feedback: "Yes. One verb gives her confidence and authority." },
          { text: "Nothing: they mean the same", feedback: "Both mean moving on foot, but strode adds confidence and purpose." },
          { text: "She was in a hurry because she was late", feedback: "Strode suggests purpose and confidence more than lateness." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Word choice (diction)",
      statement: "Writers choose words for their connotations and strength, not just their meaning. Analysing a word choice means explaining what that particular word suggests and how it affects the reader.",
    },
    {
      type: "chat",
      messages: [
        "**Verbs** show how something is done: crept, staggered, marched, drifted. **Adjectives** colour descriptions: a *gloomy* room vs a *cosy* room. **Nouns** can carry judgement: a *crowd* vs a *mob*.",
        "To analyse: (1) quote the word, (2) say what it literally means, (3) say what it suggests (its connotations), (4) say the effect on the reader. This is the \"zoom in\" from Lesson 5.2.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "word-choices.trudged",
        question: "\"The refugees trudged along the dusty road.\" What does \"trudged\" suggest?",
        options: [
          { text: "They walked slowly and heavily, exhausted and weighed down", correct: true, feedback: "Yes. Trudged suggests weariness and hardship, making the reader feel sympathy." },
          { text: "They walked happily", feedback: "Trudged is heavy and tired, not happy." },
          { text: "They ran quickly", feedback: "Trudged is slow." },
          { text: "They were lost", feedback: "The word is about how they walked, not direction." },
        ],
      },
    },
    {
      type: "visual",
      visual: "pee-builder",
      caption: "Watch how the Explain part zooms in on single words like \"gripping\" and \"roared\".",
    },
    {
      type: "trap",
      messages: ["A student analyses \"The wind screamed through the trees\" by writing: \"The writer uses a good verb to describe the wind.\""],
      question: {
        kind: "mcq",
        id: "word-choices.good-verb",
        question: "What's missing?",
        options: [
          { text: "The quotation and what \"screamed\" suggests (a terrifying, human cry of pain or fear) and its effect", correct: true, feedback: "Yes. \"Good verb\" says nothing. Name the word, its connotations and the effect." },
          { text: "A longer quotation", feedback: "The issue is the lack of explanation." },
          { text: "Nothing", feedback: "It doesn't say what the word does." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Analyse: \"The tiny boat was tossed between the towering waves.\"",
      steps: [
        "Key words: tiny, tossed, towering.",
        "\"Tossed\" suggests the boat is thrown about helplessly, like a toy.",
        "Contrast: \"tiny\" boat vs \"towering\" waves makes the sea seem enormous and the boat powerless.",
        "Effect: the reader fears for anyone on board.",
      ],
      answer: "\"Tossed\" suggests the boat is thrown around helplessly like a toy, and the contrast between the \"tiny\" boat and \"towering\" waves emphasises how powerless it is, making the reader fear for those on board.",
    },
    {
      type: "explain-it",
      id: "word-choices.teach",
      prompt: "Teach it: explain the four steps for analysing a writer's word choice, using an example.",
      modelAnswer:
        "First quote the word, for example \"snarled\" in \"the man snarled at the waiter\". Then give its literal meaning: spoke angrily. Next say what it suggests: snarling is what a vicious dog does, so it makes him seem aggressive and animal-like. Finally, give the effect: the reader dislikes the man and feels sorry for the waiter.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "word-choices.exam-tap",
          question: "Tap the word that best shows the girl was afraid.",
          text: "Ana [crept] down the dark corridor towards the open door.",
          explanation: "Crept suggests moving slowly and quietly, trying not to be noticed: fear and caution.",
        },
        {
          format: "sort",
          kind: "grid",
          id: "word-choices.exam-sort",
          question: "Which feeling does each verb suggest?",
          columns: ["Confidence", "Tiredness", "Fear"],
          rows: [
            { label: "He marched in.", answer: [0] },
            { label: "He staggered in.", answer: [1] },
            { label: "He crept in.", answer: [2] },
          ],
          explanation: "Same action, different verbs, different impressions.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "word-choices.exam-write",
          question: "\"The market was swarming with tourists.\" Explain the effect of \"swarming\". [2]",
          modelAnswer: "Swarming is used for insects such as bees, suggesting a huge, moving, uncontrolled crowd.\nIt makes the market seem overcrowded and chaotic, and suggests the writer sees the tourists as a nuisance.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Diction", meaning: "A writer's choice of words." }],
      points: [
        "Analyse: quote → literal meaning → what it suggests → effect on the reader.",
        "Look closely at verbs (crept, strode), adjectives (gloomy, cosy) and nouns (crowd, mob).",
        "Contrasts between words (tiny/towering) can add effect.",
      ],
      mistakes: ["Don't write \"good word\" or \"descriptive\" without saying what it suggests."],
      examTips: ["Pick single, powerful words to analyse: one precise word analysed well beats a long quotation."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "word-choices.p-strode",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"She strode into the meeting.\" What does strode suggest?",
      "options": [
        {
          "text": "Lateness",
          "feedback": "Strode is about manner, not time."
        },
        {
          "text": "Confidence and purpose",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Tiredness",
          "feedback": "That would be trudged."
        },
        {
          "text": "Fear",
          "feedback": "That would be crept."
        }
      ]
    },
    {
      "id": "word-choices.p-tap-word",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that best shows the soldier was exhausted.",
      "text": "The soldier [staggered] back to camp after three days without sleep.",
      "explanation": "Staggered suggests nearly collapsing.",
      "form": "tap"
    },
    {
      "id": "word-choices.p-sort-verbs",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "What does each verb suggest?",
      "columns": [
        "Confidence",
        "Fear",
        "Exhaustion",
        "Anger"
      ],
      "rows": [
        {
          "label": "marched",
          "answer": [
            0
          ]
        },
        {
          "label": "crept",
          "answer": [
            1
          ]
        },
        {
          "label": "dragged himself",
          "answer": [
            2
          ]
        },
        {
          "label": "stormed",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Verbs carry feelings.",
      "form": "table"
    },
    {
      "id": "word-choices.p-short-analysis",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "\"The tiny boat was tossed between towering waves.\" Analyse the writer's word choice. [3]",
      "modelAnswer": "Tossed suggests the boat is thrown about helplessly, like a toy.\nThe contrast between tiny and towering emphasises how small and powerless the boat is.\nThis makes the sea seem enormous and dangerous, and the reader fears for those on board.",
      "form": "short"
    },
    {
      "id": "word-choices.p-write-analysis",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Text: \"The wolf slunk out of the shadows, its eyes glinting hungrily.\" Write a paragraph analysing how language makes the wolf threatening. [5]",
      "modelAnswer": "Analyses slunk (sly, secretive movement).\nAnalyses glinting (cold, sharp, catching light).\nAnalyses hungrily (danger: it wants to eat).\nNotes the setting (out of the shadows) adds menace.\nUses embedded quotations and explains the effect on the reader.",
      "form": "writing"
    },
    {
      "id": "word-choices.p-st-crowd",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Read the passage.\n\"The crowd surged forward. People shoved and elbowed, and a child's thin cry was swallowed by the roar.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "word-choices.p-st-crowd-1",
          "question": "Tap the word that shows the crowd moving with great force.",
          "text": "The crowd [surged] forward.",
          "explanation": "Surged suggests a powerful wave.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "word-choices.p-st-crowd-2",
          "question": "What does \"swallowed\" suggest about the child's cry?",
          "options": [
            {
              "text": "It was very loud",
              "feedback": "The opposite."
            },
            {
              "text": "It was completely drowned out and lost",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Someone ate it",
              "feedback": "Metaphorical."
            },
            {
              "text": "It was happy",
              "feedback": "A thin cry suggests distress."
            }
          ]
        },
        {
          "kind": "written",
          "id": "word-choices.p-st-crowd-3",
          "question": "Analyse how the writer makes the scene frightening.",
          "modelAnswer": "Surged and shoved suggest uncontrolled, violent movement.\nThe child's \"thin cry\" contrasts with the crowd's \"roar\", emphasising vulnerability.\nSwallowed suggests the child is lost and unheard, making the reader fear for their safety.",
          "marks": 3
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
