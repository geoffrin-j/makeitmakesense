import type { Topic } from "../../schema";

export const presentations: Topic = {
  id: "presentations",
  title: "Presentations",
  summary: "Planning and delivering a clear talk: a hook, signposted structure, a strong ending, cue cards instead of a script, voice and body language, visual aids, and handling questions.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A student reads a five-minute talk word for word from a sheet of paper, without looking up."],
      question: {
        kind: "mcq",
        id: "presentations.hook",
        question: "What's the main problem?",
        options: [
          { text: "No eye contact or connection: the audience switches off", correct: true, feedback: "Yes. Cue cards with key words let you look up and talk to people." },
          { text: "Five minutes is too long", feedback: "Length is fine if it's engaging." },
          { text: "Talks shouldn't be planned", feedback: "Planning is vital; reading it word for word is the issue." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Structure:** a **hook** (a question, a surprising fact, a short story); a preview (*I'll talk about three things…*); main points with **signposts** (*Firstly… Moving on to… Finally…*); a conclusion that sums up and ends memorably.",
        "**Cue cards:** one card per section, key words only, numbered. They prompt you without trapping you.",
      ],
    },
    {
      type: "name-it",
      term: "Presentation",
      statement: "A presentation is a planned talk to an audience. It needs a hook, a clear structure with signposts, and a memorable ending, delivered from cue cards with good eye contact, clear voice, purposeful gestures and, where useful, simple visual aids.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "presentations.signpost",
        question: "Why do speakers use signposts like \"Moving on to my second point…\"?",
        options: [
          { text: "Listeners can't flick back like readers: signposts show where they are in the talk", correct: true, feedback: "Yes. Spoken structure has to be heard." },
          { text: "To make the talk longer", feedback: "They help, not pad." },
          { text: "Because it's a rule", feedback: "It's a technique that helps the audience." },
          { text: "To confuse the audience", feedback: "The opposite." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Delivery:** stand still and upright; look around the whole room; vary your pace and tone; pause before key points; speak a little slower than feels natural.",
        "**Questions at the end:** listen to the whole question, repeat or rephrase it if needed, answer briefly, and it's fine to say *That's a good question. I'm not sure, but I'll find out.*",
      ],
    },
    {
      type: "trap",
      messages: ["A talk ends: \"Um… so yeah, that's it, I think.\""],
      question: {
        kind: "mcq",
        id: "presentations.ending",
        question: "Why is this weak?",
        options: [
          { text: "It fizzles out: a strong ending sums up and leaves a final thought", correct: true, feedback: "Yes. \"So next time you see a bee, remember: our food depends on it. Thank you.\"" },
          { text: "It's too long", feedback: "It's too weak, not too long." },
          { text: "It's fine", feedback: "Endings are what audiences remember." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write a hook and a preview for a 3-minute talk on \"Why we should save water\".",
      steps: [
        "Hook: a surprising fact or question.",
        "Preview: tell the audience the structure.",
        "Keep it short and direct.",
      ],
      answer: "\"How many litres do you think a five-minute shower uses? Around forty. Today I'll explain where our water comes from, why it's running short, and three easy ways to save it.\"",
    },
    {
      type: "explain-it",
      id: "presentations.teach",
      prompt: "Teach it: give advice for planning and delivering a good presentation.",
      modelAnswer:
        "Plan a hook, a preview of your main points, signposted sections and a memorable ending. Use numbered cue cards with key words rather than a full script, so you can make eye contact. Speak clearly and a little slowly, pause before key points, use simple visual aids, and answer questions calmly and briefly.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "presentations.exam-sort",
          question: "Which part of a talk is each line?",
          columns: ["Hook", "Signpost", "Conclusion"],
          rows: [
            { label: "\"So, to sum up, small changes make a big difference.\"", answer: [2] },
            { label: "\"Imagine a city with no cars.\"", answer: [0] },
            { label: "\"Moving on to the cost…\"", answer: [1] },
          ],
          explanation: "Hooks grab, signposts guide, conclusions sum up.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "presentations.exam-tap",
          question: "Tap the signpost.",
          text: "[Finally], let's look at what you can do today.",
          explanation: "Finally tells the audience the last section is starting.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "presentations.exam-short",
          question: "Why are cue cards better than a full script for a talk? Give two reasons. [2]",
          modelAnswer: "Key words prompt your memory but let you look up and make eye contact with the audience.\nYou sound more natural and conversational than when reading a script aloud.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Signpost", meaning: "A phrase that shows the structure of a talk (Firstly, Moving on…)." },
        { term: "Cue card", meaning: "A small card with key words to prompt a speaker." },
      ],
      points: [
        "Hook → preview → signposted points → memorable ending.",
        "Cue cards: key words, numbered.",
        "Delivery: eye contact, steady pace, pauses, upright posture.",
        "Questions: listen, rephrase, answer briefly.",
      ],
      mistakes: ["Don't read a script word for word.", "Don't end with \"that's it\"."],
      examTips: ["The IGCSE speaking test begins with an individual talk: practise this structure."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "presentations.p-cue",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What should a cue card contain?",
      "options": [
        {
          "text": "Nothing",
          "feedback": "Then it's not useful."
        },
        {
          "text": "Your whole speech",
          "feedback": "Then you'd read it word for word."
        },
        {
          "text": "Key words to prompt you",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Drawings only",
          "feedback": "Key words are clearer."
        }
      ]
    },
    {
      "id": "presentations.p-questions",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An audience member asks a question you can't answer. What's best?",
      "options": [
        {
          "text": "Make something up",
          "feedback": "That damages trust."
        },
        {
          "text": "End the talk immediately",
          "feedback": "No need."
        },
        {
          "text": "Say honestly you're not sure and offer to find out",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Ignore them",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "presentations.p-tap-signpost",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the signpost.",
      "text": "[Moving on], let's look at the costs.",
      "explanation": "Moving on tells listeners a new section is starting.",
      "form": "tap"
    },
    {
      "id": "presentations.p-short-cue",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why are cue cards better than reading a script? [2]",
      "modelAnswer": "They let you look up and make eye contact with the audience.\nYou sound more natural and engaging than when reading word for word.",
      "form": "short"
    },
    {
      "id": "presentations.p-short-ending",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why a presentation needs a strong ending, and give two features of one. [3]",
      "modelAnswer": "Endings are what audiences remember, so a weak ending undoes a good talk.\nIt sums up the main points.\nIt leaves a final thought, question or call to action.",
      "form": "short"
    },
    {
      "id": "presentations.p-write-hook",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a hook and a preview (2–3 sentences) for a talk on your favourite hobby. [3]",
      "modelAnswer": "Opens with a hook (a question, surprising fact or short story).\nPreviews the main points of the talk.\nSpeaks directly to the audience.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
