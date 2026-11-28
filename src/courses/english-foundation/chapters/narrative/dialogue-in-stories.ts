import type { Topic } from "../../schema";

export const dialogueInStories: Topic = {
  id: "dialogue-in-stories",
  title: "Writing dialogue",
  summary: "Using dialogue to reveal character and move the story on, choosing reporting verbs and actions, keeping it short, and setting it out correctly.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"'Hello,' said Tom. 'Hello,' said Jo. 'How are you?' said Tom. 'Fine,' said Jo.\"\n(b) \"'You're late.' Jo didn't look up from her phone. 'Again.'\""],
      question: {
        kind: "mcq",
        id: "dialogue-in-stories.hook",
        question: "Which dialogue does more work?",
        options: [
          { text: "(b): it shows Jo is annoyed and there's tension, in very few words", correct: true, feedback: "Yes. Good dialogue reveals character and relationships; small talk wastes space." },
          { text: "(a): it's more polite", feedback: "Polite, but it tells us nothing about the characters." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Dialogue",
      statement: "Dialogue is characters' speech. In a story it should reveal character, show relationships, create tension or move the plot forward, and be correctly punctuated, with a new line for each speaker.",
    },
    {
      type: "chat",
      messages: [
        "**Make every line count.** Cut greetings and small talk unless they show something.",
        "**Show how it's said:** use precise reporting verbs sparingly (whispered, snapped, muttered) or, better, an **action**: \"'Fine.' She slammed the cupboard.\" The action shows the anger.",
        "**Let characters sound different:** a nervous child, a stern teacher and a chatty friend shouldn't speak the same way.",
        "**Layout** (Lesson 3.3): speech marks, punctuation inside, a new line for each new speaker.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "dialogue-in-stories.action",
        question: "Which line best shows the speaker is nervous?",
        options: [
          { text: "\"I'm fine.\" Mia twisted the strap of her bag round and round.", correct: true, feedback: "Yes. The action contradicts the words, showing her nerves." },
          { text: "\"I'm fine,\" said Mia nervously.", feedback: "It tells us; the action version shows it." },
          { text: "\"I'm fine,\" said Mia.", feedback: "No sign of nerves." },
          { text: "\"I'm very nervous,\" said Mia.", feedback: "People rarely announce feelings so plainly." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student's story is almost entirely dialogue: two pages of characters chatting, with no description or action."],
      question: {
        kind: "mcq",
        id: "dialogue-in-stories.too-much",
        question: "What's the problem?",
        options: [
          { text: "Too much dialogue: the story needs description and action too", correct: true, feedback: "Yes. Use dialogue for key moments, balanced with narration." },
          { text: "Dialogue is never allowed", feedback: "It's valuable in moderation." },
          { text: "Nothing", feedback: "Readers lose the scene and the pace." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Improve: \"'Can I borrow your bike?' said Sam. 'No,' said Leo. 'Why not?' said Sam. 'Because,' said Leo.\"",
      steps: [
        "Cut repeated \"said\": use actions instead.",
        "Show feeling through what they do.",
        "Add a hint of a deeper reason (tension).",
      ],
      answer: "\"Can I borrow your bike?\"\nLeo's hand tightened on the handlebars. \"No.\"\n\"Why not?\"\nHe looked away, at the scratch along the frame that hadn't been there yesterday. \"Because.\"",
    },
    {
      type: "explain-it",
      id: "dialogue-in-stories.teach",
      prompt: "Teach it: give three tips for writing effective dialogue in a story.",
      modelAnswer:
        "First, make every line do something: reveal character, build tension or move the plot, and cut small talk. Second, show how things are said with actions or a precise verb instead of adverbs, so \"She slammed the door\" shows anger. Third, use dialogue in moderation, balanced with description, and set it out correctly with a new line for each speaker.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "mcq",
          kind: "mcq",
          id: "dialogue-in-stories.exam-best",
          question: "Which line of dialogue best reveals character?",
          options: [
            { text: "\"I don't share,\" said Max, pulling the box closer.", correct: true, feedback: "Yes. Words and action show he's selfish." },
            { text: "\"Hello,\" said Max.", feedback: "Reveals nothing." },
            { text: "\"Nice weather,\" said Max.", feedback: "Small talk." },
            { text: "\"Yes,\" said Max.", feedback: "Tells us little." },
          ],
        },
        {
          format: "fix",
          kind: "typed",
          id: "dialogue-in-stories.exam-fix",
          question: "Punctuate correctly: stop said Ama it's dangerous",
          fields: [{ answers: ["\"Stop!\" said Ama. \"It's dangerous.\"", "'Stop!' said Ama. 'It's dangerous.'", "\"Stop,\" said Ama. \"It's dangerous.\"", "'Stop,' said Ama. 'It's dangerous.'", "\"Stop!\" said Ama. \"It's dangerous!\"", "'Stop!' said Ama. 'It's dangerous!'"], format: "sentence" }],
          explanation: "Two sentences of speech: \"Stop!\" said Ama. \"It's dangerous.\"",
          marks: 2,
        },
        {
          format: "writing",
          kind: "written",
          id: "dialogue-in-stories.exam-write",
          question: "Write a short exchange (4 lines) between two friends after one has broken the other's phone. Use actions to show feelings. [4]",
          modelAnswer: "Writes four lines of dialogue between two characters.\nUses actions to show feelings rather than only stating them.\nThe dialogue reveals tension or the characters' personalities.\nSets it out correctly: speech marks, punctuation and a new line for each speaker.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Dialogue", meaning: "Characters' speech in a story." }],
      points: [
        "Every line should reveal character, create tension or move the plot.",
        "Show feelings with actions; use precise reporting verbs sparingly.",
        "Characters should sound different.",
        "Balance dialogue with description and action.",
        "New speaker, new line; punctuation inside speech marks.",
      ],
      mistakes: ["Don't fill pages with small talk.", "Don't attach an adverb to every said."],
      examTips: ["A few sharp lines of dialogue at a key moment add energy to a narrative."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "dialogue-in-stories.p-show",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which line shows anger through action?",
      "options": [
        {
          "text": "\"I am angry,\" she said.",
          "feedback": "Tells."
        },
        {
          "text": "\"Fine,\" she said angrily.",
          "feedback": "Tells with an adverb."
        },
        {
          "text": "\"Fine,\" she said.",
          "feedback": "No anger shown."
        },
        {
          "text": "\"Fine.\" She slammed the cupboard shut.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "dialogue-in-stories.p-tap-action",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word showing how Leo really feels.",
      "text": "\"I'm not scared,\" said Leo, his voice [trembling].",
      "explanation": "Trembling contradicts his words.",
      "form": "tap"
    },
    {
      "id": "dialogue-in-stories.p-fix-dialogue",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Punctuate: where are you going asked Mum",
      "fields": [
        {
          "answers": [
            "\"Where are you going?\" asked Mum.",
            "'Where are you going?' asked Mum."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Speech marks, ? inside, lower-case asked.",
      "form": "fix"
    },
    {
      "id": "dialogue-in-stories.p-write-scene",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a short scene (6–8 lines) in which two friends argue about a secret. Use dialogue and actions to show their feelings, and end on a twist. [5]",
      "modelAnswer": "Uses dialogue that reveals character and conflict.\nUses actions to show feelings rather than only stating them.\nPunctuates and sets out dialogue correctly.\nBalances dialogue with brief narration.\nEnds with a twist that makes sense.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
