import type { Topic } from "../../schema";

export const sentencesForEffect: Topic = {
  id: "sentences-for-effect",
  title: "Sentence types for effect",
  summary: "Beyond naming sentence types: using sentence length and structure deliberately (the short punch after long build-up, lists that pile up, repetition and parallel structure, questions that show a character's mind) and writing about their effect.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["\"She ran past the market stalls, past the shouting traders, past the bus that was just pulling away, past the last houses of the town, until the road gave out and there was nowhere left to run. Silence.\""],
      question: {
        kind: "mcq",
        id: "sentences-for-effect.hook",
        question: "What does the sentence structure do?",
        options: [
          { text: "The long, repeating sentence builds breathless pace; the one-word sentence stops it dead", correct: true, feedback: "Yes. Length and repetition mirror the run; the minor sentence is the sudden stop." },
          { text: "Nothing: it's just long", feedback: "The length is doing a job." },
          { text: "It's a mistake: it should be split", feedback: "It's deliberate." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Contrast in length:** a long sentence followed by a very short one creates a punch. **Cumulative sentences** pile up clauses or lists to build pace, panic or abundance.",
        "**Parallel structure** repeats a grammatical pattern: *We came. We saw. We conquered.* It creates rhythm and makes ideas memorable.",
        "**Questions in narrative** show a character's confusion; **fragments** show shock or broken thoughts.",
      ],
    },
    {
      type: "name-it",
      term: "Syntax for effect",
      statement: "Syntax is the arrangement of words and sentences. Writers control syntax for effect: sentence length and contrast, cumulative lists, parallel structure and repetition, questions and fragments. In analysis, explain how the structure matches or creates the meaning and mood.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "sentences-for-effect.parallel",
        question: "\"We will build it together, we will run it together, and we will own it together.\" What is the effect?",
        options: [
          { text: "The parallel structure and repetition of \"together\" create a powerful, unifying rhythm", correct: true, feedback: "Yes. Ideal for a speech." },
          { text: "It's repetitive by mistake", feedback: "It's deliberate rhetoric." },
          { text: "It creates tension and fear", feedback: "It's hopeful and unifying." },
          { text: "No effect", feedback: "Repetition always has some effect." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Writing about syntax:** don't just say *a short sentence*. Say what it does: *The short sentence \"Silence.\" stops the breathless rhythm abruptly, mirroring the moment she has nowhere left to go.*",
        "**Use it in your writing:** plan where the punch goes; keep minor sentences rare so they keep their power.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes: \"The writer uses short sentences to make it more exciting.\""],
      question: {
        kind: "mcq",
        id: "sentences-for-effect.vague",
        question: "How can this be improved?",
        options: [
          { text: "Quote the sentence and explain the specific effect at that point (tension, shock, finality)", correct: true, feedback: "Yes. \"Exciting\" is too general: say exactly what the structure does." },
          { text: "Count the sentences", feedback: "Counting isn't analysis." },
          { text: "It's fine", feedback: "It's too vague to score well." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Analyse: \"He checked the door. Locked. He checked the window. Locked. He checked his phone. No signal.\"",
      steps: [
        "Pattern: a repeated structure (action, then a minor sentence).",
        "Effect: each escape route is shut down in turn, building a sense of being trapped.",
        "The final variation (\"No signal.\") completes the pattern of hopelessness.",
      ],
      answer: "The repeated pattern of an action followed by a one-word minor sentence (\"Locked.\") shuts each escape down in turn, building claustrophobia. The final \"No signal.\" completes his isolation, so the reader feels his panic rising.",
    },
    {
      type: "explain-it",
      id: "sentences-for-effect.teach",
      prompt: "Teach it: how can a writer use sentence structure for effect? Give two techniques.",
      modelAnswer:
        "A writer can contrast sentence lengths, for example following a long, flowing sentence with a very short one to create a sudden punch or shock. They can also use parallel structure and repetition, as in 'We came. We saw. We conquered.', to create rhythm and make ideas memorable. When analysing, explain how the structure matches the meaning or mood at that moment.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "sentences-for-effect.exam-sort",
          question: "Which technique?",
          columns: ["Cumulative list", "Parallel structure", "Fragment"],
          rows: [
            { label: "Rain. Mud. Exhaustion.", answer: [2] },
            { label: "Easy to learn, easy to play, easy to love.", answer: [1] },
            { label: "The table groaned with rice, stews, breads, fruits, pastries and sweets.", answer: [0] },
          ],
          explanation: "Recognise each structure.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "sentences-for-effect.exam-tap",
          question: "Tap the sentence that creates a sudden punch.",
          text: "For weeks she had trained every morning before dawn, through rain and cold and doubt. [She won.]",
          explanation: "The very short sentence after a long one delivers the outcome with force.",
        },
        {
          format: "writing",
          kind: "written",
          id: "sentences-for-effect.exam-write",
          question: "Write 3–4 sentences about waiting for exam results that end with a very short sentence for effect. [3]",
          modelAnswer: "Uses longer sentences to build the tension of waiting.\nEnds with a very short sentence that delivers a punch.\nThe structure clearly matches the mood.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Syntax", meaning: "The arrangement of words and sentences." },
        { term: "Parallel structure", meaning: "Repeating a grammatical pattern for rhythm (easy to learn, easy to play)." },
        { term: "Cumulative sentence", meaning: "A sentence that piles up clauses or items to build effect." },
      ],
      points: [
        "Long build-up + short punch.",
        "Lists pile up pace or abundance.",
        "Parallel structure: rhythm, memorability.",
        "Fragments and questions: shock, confusion.",
        "Explain the effect at that point, not \"it's exciting\".",
      ],
      mistakes: ["Don't overuse fragments: they lose their impact."],
      examTips: ["Varied syntax for effect is one of the clearest signs of a high-level writer."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "sentences-for-effect.p-parallel",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Easy to set up, easy to use, easy to love.\" What technique is this?",
      "options": [
        {
          "text": "Alliteration",
          "feedback": "Not mainly."
        },
        {
          "text": "A complex sentence",
          "feedback": "No subordinate clause."
        },
        {
          "text": "A fragment",
          "feedback": "It's more than a fragment: it's a pattern."
        },
        {
          "text": "Parallel structure",
          "correct": true,
          "feedback": "Yes. A repeated grammatical pattern."
        }
      ]
    },
    {
      "id": "sentences-for-effect.p-cumulative",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"She packed her passport, her mother's letter, three oranges, a torn map and every hope she had.\" What does the list do?",
      "options": [
        {
          "text": "It builds up to a final emotional item, showing what the journey means to her",
          "correct": true,
          "feedback": "Yes. The list moves from objects to feelings."
        },
        {
          "text": "It's a mistake",
          "feedback": "It's deliberate."
        },
        {
          "text": "It slows the story with no purpose",
          "feedback": "It builds meaning."
        },
        {
          "text": "It shows she is untidy",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "sentences-for-effect.p-tap-short",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the short sentence that creates a punch.",
      "text": "We searched the beach, the dunes and the rock pools for hours. [Nothing.]",
      "explanation": "The one-word sentence ends the search abruptly.",
      "form": "tap"
    },
    {
      "id": "sentences-for-effect.p-short-why",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why might a writer follow a long sentence with a one-word sentence? [2]",
      "modelAnswer": "The contrast creates a sudden punch or shock.\nIt emphasises the single word and stops the rhythm abruptly.",
      "form": "short"
    },
    {
      "id": "sentences-for-effect.p-short-analyse",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "\"He checked the door. Locked. The window. Locked. His phone. No signal.\" Analyse the effect of the sentence structure. [3]",
      "modelAnswer": "A repeated pattern of short statements and fragments.\nEach escape route is shut down in turn, building a sense of being trapped.\nThe final fragment completes his isolation and increases the reader's tension.",
      "form": "short"
    },
    {
      "id": "sentences-for-effect.p-write-structure",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a paragraph (5–6 sentences) about a race that uses a cumulative sentence, parallel structure and a very short sentence for effect. [5]",
      "modelAnswer": "Uses a cumulative sentence that builds pace.\nUses parallel structure for rhythm.\nUses a very short sentence for a punch.\nThe structures match the action and mood.\nThe paragraph is accurate and controlled.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
