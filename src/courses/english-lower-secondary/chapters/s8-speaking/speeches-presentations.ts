import type { Topic } from "../../schema";

export const speechesPresentations: Topic = {
  id: "speeches-presentations",
  title: "Presentations and persuasive speeches",
  summary: "Planning a persuasive presentation for a specific audience: a compelling hook, anticipating objections, combining appeals, using visuals well, delivering with confidence, and handling challenging questions.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Two students pitch the same idea to the school council: a recycling scheme. One lists facts. The other opens with a photo of the school bins overflowing, then answers the council's likely question: \"Who will run it?\""],
      question: {
        kind: "mcq",
        id: "speeches-presentations.hook",
        question: "Why is the second pitch stronger?",
        options: [
          { text: "It engages emotionally and anticipates the audience's objection before they raise it", correct: true, feedback: "Yes. Persuasive speakers think like their audience." },
          { text: "It has a picture, so it's automatically better", feedback: "The picture helps because it's relevant, but answering objections matters more." },
          { text: "Facts never persuade", feedback: "Facts help; combined with other appeals, they work better." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Know the audience:** what do they care about (cost, safety, reputation, fun)? What will they object to? Shape your points to their concerns.",
        "**Anticipate objections:** *You might be wondering who will run this…* Answering objections before they're raised builds trust.",
        "**Combine appeals:** emotion (a story or image), logic (evidence, costs, benefits), trust (your experience, fairness).",
      ],
    },
    {
      type: "name-it",
      term: "Persuasive presentation",
      statement: "A persuasive presentation is shaped for a specific audience: it hooks them, combines emotional, logical and trust appeals, anticipates and answers their objections, uses visuals that support (not replace) the speaker, ends with a clear call to action, and handles questions calmly.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "speeches-presentations.objection",
        question: "Pitching a new club to teachers, which objection should you prepare for most?",
        options: [
          { text: "Who will supervise it and when it will run", correct: true, feedback: "Yes. Teachers will think about time and responsibility." },
          { text: "What colour the posters will be", feedback: "Unlikely to be their main concern." },
          { text: "Whether students like clubs", feedback: "Not their main worry." },
          { text: "What the club's name rhymes with", feedback: "No." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Visuals:** one idea per slide; a striking image or a single number can be more persuasive than text. Talk to the audience, not the screen.",
        "**Challenging questions:** thank the questioner, restate the question, answer briefly with evidence, and if you don't know, say so and offer to find out. Stay calm and polite.",
      ],
    },
    {
      type: "trap",
      messages: ["Asked a tough question about cost, a speaker says: \"That's not important,\" and moves on."],
      question: {
        kind: "mcq",
        id: "speeches-presentations.dismiss",
        question: "What's the likely effect?",
        options: [
          { text: "The audience loses trust: dismissing a concern suggests the speaker has no answer", correct: true, feedback: "Yes. Address the concern, even briefly." },
          { text: "The audience is impressed", feedback: "Dismissal usually backfires." },
          { text: "No effect", feedback: "It damages credibility." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write the objection-handling section of a pitch to parents for a school trip abroad.",
      steps: [
        "Name the likely objections: cost and safety.",
        "Answer each with evidence or a plan.",
        "Return to the benefit.",
      ],
      answer: "\"You may be worried about cost and safety. We've arranged a payment plan over six months, and students will be supervised by five teachers, one for every eight students. These measures mean your child can gain an unforgettable experience, safely and affordably.\"",
    },
    {
      type: "explain-it",
      id: "speeches-presentations.teach",
      prompt: "Teach it: how do you prepare a persuasive presentation for a specific audience?",
      modelAnswer:
        "Start by thinking about what the audience cares about and what they might object to. Plan a hook, combine appeals to emotion, logic and trust, and answer likely objections before they are raised. Use simple visuals that support you rather than replace you, end with a clear call to action, and prepare to handle questions calmly by restating them and answering briefly with evidence.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "speeches-presentations.exam-sort",
          question: "Which appeal is each line?",
          columns: ["Emotion", "Logic", "Trust"],
          rows: [
            { label: "\"The scheme would save the school £800 a year.\"", answer: [1] },
            { label: "\"Imagine our playground clean and green again.\"", answer: [0] },
            { label: "\"I've run the eco club for two years.\"", answer: [2] },
          ],
          explanation: "Combine all three.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "speeches-presentations.exam-tap",
          question: "Tap the phrase that anticipates an objection.",
          text: "[You might be wondering] how we'll pay for this. Here's our plan.",
          explanation: "It raises the audience's concern before they do.",
        },
        {
          format: "writing",
          kind: "written",
          id: "speeches-presentations.exam-write",
          question: "Write the opening of a persuasive presentation (4–5 sentences) to your head teacher, proposing a longer lunch break. Include a hook and answer one likely objection. [5]",
          modelAnswer: "Opens with an engaging hook.\nStates the proposal clearly.\nUses at least one appeal (emotion, logic or trust) suited to a head teacher.\nAnticipates a likely objection (e.g. lost lesson time) and answers it.\nUses a respectful, formal register throughout.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Anticipating objections", meaning: "Raising and answering the audience's likely concerns before they do." }],
      points: [
        "Know what the audience cares about and will object to.",
        "Combine emotion, logic and trust.",
        "Visuals support, never replace, the speaker.",
        "Questions: thank, restate, answer briefly; admit what you don't know.",
      ],
      mistakes: ["Don't dismiss a tough question."],
      examTips: ["Persuasion is about the audience's concerns, not just your enthusiasm."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "speeches-presentations.p-objection",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why anticipate objections in a persuasive presentation?",
      "options": [
        {
          "text": "Answering concerns before they're raised builds trust",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To make the talk longer",
          "feedback": "No."
        },
        {
          "text": "To confuse the audience",
          "feedback": "No."
        },
        {
          "text": "Because objections are rude",
          "feedback": "They're natural."
        }
      ]
    },
    {
      "id": "speeches-presentations.p-tap-anticipate",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase that anticipates an objection.",
      "text": "[You may be wondering] who will pay for this.",
      "explanation": "It raises the audience's concern first.",
      "form": "tap"
    },
    {
      "id": "speeches-presentations.p-sort-appeals",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which appeal?",
      "columns": [
        "Emotion",
        "Logic",
        "Trust"
      ],
      "rows": [
        {
          "label": "\"It would save £500 a year.\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"I've volunteered at the shelter for three years.\"",
          "answer": [
            2
          ]
        },
        {
          "label": "\"Picture a puppy shivering in the cold.\"",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Combine all three.",
      "form": "table"
    },
    {
      "id": "speeches-presentations.p-fix-polite",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make the reply to a tough question polite: \"That's not important.\"",
      "fields": [
        {
          "answers": [
            "That's a good question.",
            "Thank you for the question.",
            "That's a fair question.",
            "Thank you, that's a good question.",
            "That's an important question."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Acknowledge the question before answering.",
      "form": "fix"
    },
    {
      "id": "speeches-presentations.p-short-questions",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe three steps for handling a challenging question after a presentation. [3]",
      "modelAnswer": "Thank the questioner and restate or clarify the question.\nAnswer briefly, with evidence where possible.\nIf you don't know, say so honestly and offer to find out.",
      "form": "short"
    },
    {
      "id": "speeches-presentations.p-write-objection",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write the section of a pitch (3–4 sentences) where you answer parents' worries about the cost of a school trip. [4]",
      "modelAnswer": "Names the likely objection (cost).\nAnswers it with a practical plan or evidence.\nUses a reassuring, respectful tone.\nReturns to the benefit.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
