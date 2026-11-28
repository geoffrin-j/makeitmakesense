import type { Topic } from "../../schema";

export const standardEnglish: Topic = {
  id: "standard-english",
  title: "Standard and non-standard English",
  summary: "What Standard English is, common non-standard forms (we was, I done, them books, double negatives, should of), and when non-standard English is the right choice, such as in dialogue and dialect.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A character in a story says: \"We was only messing about, we never done nothing.\" In a job application, someone writes the same."],
      question: {
        kind: "mcq",
        id: "standard-english.hook",
        question: "Is it wrong in both?",
        options: [
          { text: "It suits a character's voice in dialogue, but a job application needs Standard English", correct: true, feedback: "Yes. Non-standard English isn't 'bad'; it just doesn't suit formal writing." },
          { text: "It's wrong everywhere", feedback: "In dialogue it can make a character realistic." },
          { text: "It's fine everywhere", feedback: "Formal writing needs Standard English." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Standard English** is the form of English used in most formal writing, news and education, understood worldwide. It's about grammar and vocabulary, not accent: you can speak Standard English in any accent.",
        "**Non-standard forms** are common in speech and local dialects. Each has a Standard version: *we was* → *we were*; *I done it* → *I did it*; *them books* → *those books*; *I never did nothing* → *I didn't do anything*; *should of* → *should have*.",
      ],
    },
    {
      type: "name-it",
      term: "Standard English",
      statement: "Standard English is the widely accepted form of English grammar and vocabulary used in formal writing and speech. Non-standard English (dialect forms, slang) is common in informal talk and can be used deliberately in writing, for example to give a character a realistic voice.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "standard-english.which",
        question: "Which sentence is in Standard English?",
        options: [
          { text: "She doesn't know anyone here.", correct: true, feedback: "Yes. Doesn't agrees with she, and there's no double negative." },
          { text: "She don't know nobody here.", feedback: "She doesn't, and don't + nobody is a double negative." },
          { text: "She don't know anyone here.", feedback: "She needs doesn't." },
          { text: "She doesn't know nobody here.", feedback: "Doesn't + nobody is a double negative." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Agreement:** the verb must match its subject: *the list of names was long* (the list was), *each of the players has a shirt*. **Past forms:** *I saw* (not *I seen*), *she went* (not *she gone*).",
        "**Should have, could have, would have** sound like *should of* when spoken, but *of* is never correct after these verbs.",
      ],
    },
    {
      type: "trap",
      messages: ["\"Me and Sam went to the cinema.\""],
      question: {
        kind: "mcq",
        id: "standard-english.me-and",
        question: "In Standard English, what should it be?",
        options: [
          { text: "Sam and I went to the cinema.", correct: true, feedback: "Yes. Test it: \"I went\", not \"me went\". It's polite to put the other person first." },
          { text: "Sam and me went to the cinema.", feedback: "Still me as the subject: \"me went\" isn't Standard." },
          { text: "Myself and Sam went to the cinema.", feedback: "Myself isn't used as a subject." },
          { text: "It's already correct", feedback: "Common in speech, but not Standard English in writing." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Rewrite in Standard English: \"We was going to go but it were raining and we didn't have no umbrella, so we should of stayed home.\"",
      steps: [
        "we was → we were; it were → it was.",
        "didn't have no → didn't have an (double negative).",
        "should of → should have.",
      ],
      answer: "We were going to go, but it was raining and we didn't have an umbrella, so we should have stayed at home.",
    },
    {
      type: "explain-it",
      id: "standard-english.teach",
      prompt: "Teach it: what is Standard English, and when might a writer choose non-standard English on purpose?",
      modelAnswer:
        "Standard English is the widely accepted grammar and vocabulary used in formal writing and speech, such as reports, letters and essays. It is about grammar, not accent. A writer might choose non-standard English deliberately in dialogue or a first-person narrative to give a character a realistic voice, show where they come from, or create an informal tone.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "standard-english.exam-sort",
          question: "Standard or non-standard?",
          columns: ["Standard", "Non-standard"],
          rows: [
            { label: "I should have known.", answer: [0] },
            { label: "Give me them pens.", answer: [1] },
            { label: "They were late.", answer: [0] },
            { label: "I ain't got any.", answer: [1] },
          ],
          explanation: "Them pens → those pens; ain't got → haven't got.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "standard-english.exam-fix",
          question: "Rewrite in Standard English: \"I seen him yesterday.\"",
          fields: [{ answers: ["I saw him yesterday."], format: "sentence" }],
          explanation: "The past simple of see is saw.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "standard-english.exam-tap",
          question: "Tap the two non-standard words.",
          text: "We [was] tired, so we [should of] left earlier.",
          explanation: "We were; should have.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Standard English", meaning: "Widely accepted grammar and vocabulary for formal use." },
        { term: "Dialect", meaning: "A regional or social variety of a language, with its own grammar and words." },
      ],
      points: [
        "we was → we were; I done → I did; I seen → I saw; them books → those books.",
        "No double negatives: didn't do anything, not didn't do nothing.",
        "should/could/would have, never of.",
        "Sam and I went (subject); with Sam and me (object).",
        "Non-standard English can be right in dialogue.",
      ],
      mistakes: ["Don't confuse Standard English with accent."],
      examTips: ["Directed writing tasks expect Standard English unless the task asks for a character's voice."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "standard-english.p-were",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is Standard English?",
      "options": [
        {
          "text": "Us was late.",
          "feedback": "No."
        },
        {
          "text": "We is late.",
          "feedback": "No."
        },
        {
          "text": "We was late.",
          "feedback": "We takes were."
        },
        {
          "text": "We were late.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "standard-english.p-tap-nonstandard",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two non-standard forms.",
      "text": "I [seen] the film, but I didn't like [none] of it.",
      "explanation": "I saw; I didn't like any of it (no double negative).",
      "form": "tap"
    },
    {
      "id": "standard-english.p-fix-should",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Rewrite in Standard English: \"You should of told me.\"",
      "fields": [
        {
          "answers": [
            "You should have told me."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Should have, never should of.",
      "form": "fix"
    },
    {
      "id": "standard-english.p-short-dialect",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When might a writer use non-standard English on purpose? Give two examples. [2]",
      "modelAnswer": "In dialogue, to give a character a realistic voice or show where they come from.\nIn a first-person narrative or informal piece, to create a chatty, personal tone.",
      "form": "short"
    },
    {
      "id": "standard-english.p-st-dialogue",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the dialogue from a story.\n\"We was gonna go,\" said Jay, \"but it were raining.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "standard-english.p-st-dialogue-1",
          "question": "Why might the writer use non-standard English here?",
          "options": [
            {
              "text": "To give Jay a realistic voice",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Because the writer made a mistake",
              "feedback": "It's deliberate in dialogue."
            },
            {
              "text": "To make it formal",
              "feedback": "It's informal."
            },
            {
              "text": "Because it's a report",
              "feedback": "It's a story."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "standard-english.p-st-dialogue-2",
          "question": "Tap the two non-standard verbs.",
          "text": "\"We [was] gonna go,\" said Jay, \"but it [were] raining.\"",
          "explanation": "We were; it was.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "standard-english.p-st-dialogue-3",
          "question": "Rewrite Jay's words in Standard English. [1]",
          "modelAnswer": "\"We were going to go, but it was raining.\"",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
