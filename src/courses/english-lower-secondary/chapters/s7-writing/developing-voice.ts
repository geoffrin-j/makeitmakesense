import type { Topic } from "../../schema";

export const developingVoice: Topic = {
  id: "developing-voice",
  title: "Developing a voice",
  summary: "Creating a distinctive and consistent voice in your own writing: choosing a narrator or persona, matching vocabulary, sentence style and tone to them, and keeping the voice steady from start to finish.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A story told by a nervous eleven-year-old includes: \"I perceived that my apprehension was escalating considerably.\""],
      question: {
        kind: "mcq",
        id: "developing-voice.hook",
        question: "What's wrong?",
        options: [
          { text: "The vocabulary doesn't match the narrator: an eleven-year-old wouldn't think in those words", correct: true, feedback: "Yes. \"My stomach flipped. This was getting worse.\" sounds like them." },
          { text: "Nothing: long words are better", feedback: "Not if they break the voice." },
          { text: "It needs more adjectives", feedback: "The issue is voice." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Voice** is the personality readers hear in your writing. It comes from **vocabulary** (simple, technical, slangy, formal), **sentence style** (short and blunt, long and flowing), **tone** (humorous, bitter, warm) and **what the narrator notices**.",
        "**Persona:** sometimes a task asks you to write as someone else, such as a journalist, an old sailor or a lighthouse. Get inside their head: what do they care about? How do they speak?",
      ],
    },
    {
      type: "name-it",
      term: "Voice",
      statement: "Voice in your own writing is the distinctive personality behind the words, created through vocabulary, sentence style, tone and what's noticed. A strong voice suits the narrator or persona and stays consistent from start to finish.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "developing-voice.persona",
        question: "Which sentence best fits the voice of a grumpy old cat?",
        options: [
          { text: "Another morning, another bowl of that dreadful dry food. Humans have no taste.", correct: true, feedback: "Yes. Complaining tone, a sense of superiority: a clear persona." },
          { text: "I am a cat. I eat food.", feedback: "Flat: no personality." },
          { text: "Yay! Breakfast time! I love everyone!", feedback: "That's a cheerful voice, not grumpy." },
          { text: "The cat ate its breakfast.", feedback: "Third person, no voice." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Consistency:** if your narrator is sarcastic in paragraph one, they shouldn't sound like a textbook in paragraph four. Reread for slips.",
        "**Small touches build voice:** a favourite phrase the narrator repeats, the things they always notice (a chef notices smells), the way they address the reader.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writing as a pirate uses \"Arr!\" and \"me hearties\" in every sentence."],
      question: {
        kind: "mcq",
        id: "developing-voice.overdone",
        question: "Why might this weaken the voice?",
        options: [
          { text: "Overused clichés make a voice feel like a costume rather than a person", correct: true, feedback: "Yes. Use one or two telling touches, and focus on how the character thinks." },
          { text: "Pirates didn't exist", feedback: "They did; the problem is overuse." },
          { text: "It's the right amount", feedback: "Every sentence is too much." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Rewrite in the voice of an excited six-year-old at the seaside: \"The beach was pleasant and the water was cold.\"",
      steps: [
        "Simple vocabulary and an excited tone.",
        "Short sentences, exclamations, the things a child notices.",
        "Keep the facts: a beach, cold water.",
      ],
      answer: "The beach is the BEST. The sand gets everywhere, even in my sandwich! The sea is so cold my toes went blue, but I don't even care.",
    },
    {
      type: "explain-it",
      id: "developing-voice.teach",
      prompt: "Teach it: how do you create a strong, consistent voice?",
      modelAnswer:
        "Decide who is speaking and what they are like, then choose vocabulary, sentence style and tone to match them, such as simple words and exclamations for a young child. Show the voice through what they notice and how they address the reader, using a few telling touches rather than clichés. Then reread to check the voice stays the same throughout.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "developing-voice.exam-sort",
          question: "Which tone does each line have?",
          columns: ["Sarcastic", "Nostalgic", "Anxious"],
          rows: [
            { label: "Oh great, another rainy sports day. Brilliant.", answer: [0] },
            { label: "I still remember the smell of Grandma's kitchen on Sundays.", answer: [1] },
            { label: "What if they laugh? What if I forget the words?", answer: [2] },
          ],
          explanation: "Tone is a key part of voice.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "developing-voice.exam-tap",
          question: "Tap the word that breaks the casual, teenage voice.",
          text: "Honestly, the party was a total disaster, and my brother was [exceedingly] annoying.",
          explanation: "Exceedingly is too formal for this voice; really or so would fit.",
        },
        {
          format: "writing",
          kind: "written",
          id: "developing-voice.exam-write",
          question: "Write 4–5 sentences in the voice of an old lighthouse describing a storm. [4]",
          modelAnswer: "Writes in the first person as the lighthouse.\nCreates a distinctive personality (e.g. weary, proud, protective).\nChooses vocabulary and sentence style to match the persona.\nKeeps the voice consistent throughout.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Voice", meaning: "The distinctive personality behind the words." },
        { term: "Persona", meaning: "A character or identity the writer adopts." },
      ],
      points: [
        "Voice comes from vocabulary, sentence style, tone and what's noticed.",
        "Match the voice to the narrator or persona.",
        "A few telling touches beat clichés.",
        "Keep it consistent: reread for slips.",
      ],
      mistakes: ["Don't give a young narrator adult vocabulary.", "Don't overdo clichés."],
      examTips: ["A clear, consistent voice lifts narrative and descriptive writing marks."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "developing-voice.p-persona",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a persona?",
      "options": [
        {
          "text": "A paragraph plan",
          "feedback": "No."
        },
        {
          "text": "A spelling rule",
          "feedback": "No."
        },
        {
          "text": "A character or identity a writer adopts",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A type of punctuation",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "developing-voice.p-consistent",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A grumpy narrator suddenly says \"What a delightful, splendid morning!\" with no reason. What's the problem?",
      "options": [
        {
          "text": "It's in the wrong tense",
          "feedback": "No."
        },
        {
          "text": "The voice is inconsistent",
          "correct": true,
          "feedback": "Yes. Unless something changed their mood, it breaks the voice."
        },
        {
          "text": "It's too short",
          "feedback": "No."
        },
        {
          "text": "Nothing",
          "feedback": "Readers will notice the slip."
        }
      ]
    },
    {
      "id": "developing-voice.p-tap-break",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that breaks the young child's voice.",
      "text": "Mummy says I can have a puppy if I'm good, which is [indubitably] the best news ever!",
      "explanation": "Indubitably is far too formal for a young child.",
      "form": "tap"
    },
    {
      "id": "developing-voice.p-fix-voice",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite in a casual teenage voice: \"I am exceedingly fatigued.\"",
      "fields": [
        {
          "answers": [
            "I'm so tired.",
            "I'm really tired.",
            "I'm exhausted.",
            "I'm so tired!",
            "I'm really tired!",
            "I'm exhausted!",
            "I'm shattered.",
            "I'm shattered!"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Contractions and everyday words create a casual voice.",
      "form": "fix"
    },
    {
      "id": "developing-voice.p-short-voice",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Name two things that create a narrator's voice. [2]",
      "modelAnswer": "Vocabulary and sentence style.\nTone, or what the narrator notices.",
      "form": "short"
    },
    {
      "id": "developing-voice.p-write-persona",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write 5–6 sentences in the voice of an old school bag describing its last day of term. [5]",
      "modelAnswer": "Writes in the first person as the bag.\nCreates a distinctive personality (e.g. weary, proud, sentimental).\nUses vocabulary and sentence style that suit the persona.\nIncludes details the bag would notice.\nKeeps the voice consistent.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
