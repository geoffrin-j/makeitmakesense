import type { Topic } from "../../schema";

export const givingTalk: Topic = {
  id: "giving-talk",
  title: "Giving a talk",
  summary: "Planning and delivering a short talk: a clear structure, notes not a script, speaking clearly with pace and pauses, eye contact, and handling nerves.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Two students give the same talk. One reads a full script with their head down. The other glances at a few key words on a card and looks at the audience."],
      question: {
        kind: "mcq",
        id: "giving-talk.hook",
        question: "Who will the audience listen to more closely?",
        options: [
          { text: "The one using key-word notes and looking at the audience", correct: true, feedback: "Yes. Eye contact and a natural voice connect with listeners; reading aloud from a script usually doesn't." },
          { text: "The one reading the script", feedback: "Reading word for word tends to sound flat and loses the audience." },
          { text: "No difference", feedback: "Delivery makes a big difference." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Presentation skills",
      statement: "A good talk has a clear structure (opening, main points, ending), is delivered from brief notes, and uses a clear voice, varied pace and pauses, eye contact and suitable body language.",
    },
    {
      type: "chat",
      messages: [
        "**Structure:** open with a hook (a question, story or surprising fact) and say what you'll cover; give 2–3 main points with examples; end with a summary or memorable final line.",
        "**Notes:** a few key words per point on a card, not full sentences, so you speak naturally.",
        "**Voice:** speak clearly and a little slower than feels normal; vary your tone; pause before key points. **Body:** stand still, look around the whole audience, use natural gestures.",
        "**Nerves:** practise aloud, breathe slowly before starting, and remember the audience wants you to do well.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "giving-talk.pause",
        question: "Why pause just before an important point?",
        options: [
          { text: "It builds attention and gives the point more impact", correct: true, feedback: "Yes. A short silence makes listeners lean in." },
          { text: "To remember what to say", feedback: "Notes help with that; the pause is for effect." },
          { text: "Pauses are always a mistake", feedback: "Deliberate pauses are powerful." },
          { text: "To finish early", feedback: "No." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student speaks very fast to \"get it over with\"."],
      question: {
        kind: "mcq",
        id: "giving-talk.fast",
        question: "What's the effect?",
        options: [
          { text: "The audience struggles to follow, and the key points are lost", correct: true, feedback: "Yes. Slow down and pause, especially on key ideas." },
          { text: "It sounds more confident", feedback: "Rushing usually sounds nervous." },
          { text: "Nothing", feedback: "Pace affects understanding." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Plan a two-minute talk: \"An object that matters to me.\"",
      steps: [
        "Hook: hold up or describe the object and ask a question (\"What would you save in a fire?\").",
        "Main points: where it came from; why it matters (a memory or person); what it says about you.",
        "Ending: a memorable line linking back to the hook.",
        "Notes card: hook question / grandma's gift, 2015 / the market day / patience / \"I'd save it first\".",
      ],
      answer: "Hook question → 3 points (origin, memory, meaning) → circular ending. Key words only on the card.",
    },
    {
      type: "explain-it",
      id: "giving-talk.teach",
      prompt: "Teach it: give four tips for delivering a talk well.",
      modelAnswer:
        "Use brief key-word notes instead of reading a script, so you sound natural. Speak clearly and a little slower than usual, pausing before key points. Make eye contact around the whole audience and use natural gestures. Practise aloud beforehand and breathe slowly to manage nerves.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "giving-talk.exam-sort",
          question: "Good practice or poor practice in a talk?",
          columns: ["Good", "Poor"],
          rows: [
            { label: "Reading every word from a script", answer: [1] },
            { label: "Looking around the whole audience", answer: [0] },
            { label: "Pausing before a key point", answer: [0] },
            { label: "Speaking as fast as possible", answer: [1] },
          ],
          explanation: "Natural delivery, eye contact and pauses help; scripts and rushing don't.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "giving-talk.exam-opening",
          question: "Which is the strongest way to open a talk about saving water?",
          options: [
            { text: "\"Imagine turning on your tap tomorrow… and nothing comes out.\"", correct: true, feedback: "Yes. It hooks the audience with a vivid scenario." },
            { text: "\"Hello. My talk is about water.\"", feedback: "Announces the topic flatly." },
            { text: "\"Um, so, yeah, water.\"", feedback: "No hook or structure." },
            { text: "\"I didn't prepare much.\"", feedback: "Undermines confidence." },
          ],
        },
        {
          format: "writing",
          kind: "written",
          id: "giving-talk.exam-write",
          question: "Write the opening (3–4 sentences) of a talk to your class about a hobby you love, including a hook. [3]",
          modelAnswer: "Opens with a hook (question, surprising fact, short story or vivid image).\nIntroduces the hobby and what the talk will cover.\nUses a lively, direct tone suitable for speaking to classmates.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Key-word notes", meaning: "Brief prompts on a card, not a full script." }],
      points: [
        "Structure: hook → 2–3 points with examples → memorable ending.",
        "Voice: clear, slightly slow, varied tone, pauses.",
        "Body: eye contact around the room, still stance, natural gestures.",
        "Practise aloud; breathe slowly to manage nerves.",
      ],
      mistakes: ["Don't read a script word for word.", "Don't rush."],
      examTips: ["The IGCSE Speaking and Listening Test starts with an individual talk: these skills build towards it."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "giving-talk.p-notes",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What should you use for a talk?",
      "options": [
        {
          "text": "Nothing at all",
          "feedback": "Notes help."
        },
        {
          "text": "Your phone screen",
          "feedback": "Distracting."
        },
        {
          "text": "Key-word notes on a card",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A full script to read word for word",
          "feedback": "Sounds flat."
        }
      ]
    },
    {
      "id": "giving-talk.p-pace",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why speak slightly slower than feels natural in a talk?",
      "options": [
        {
          "text": "Nerves make us rush, and listeners need time to follow",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's a rule",
          "feedback": "It's for clarity."
        },
        {
          "text": "To make it longer",
          "feedback": "No."
        },
        {
          "text": "To sound bored",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "giving-talk.p-sort-good",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good or poor practice?",
      "columns": [
        "Good",
        "Poor"
      ],
      "rows": [
        {
          "label": "Eye contact around the room",
          "answer": [
            0
          ]
        },
        {
          "label": "Reading every word",
          "answer": [
            1
          ]
        },
        {
          "label": "Pausing before key points",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Delivery.",
      "form": "table"
    },
    {
      "id": "giving-talk.p-fix-term",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for an opening that grabs the audience's attention.",
      "fields": [
        {
          "answers": [
            "hook"
          ],
          "format": "text"
        }
      ],
      "explanation": "A hook.",
      "form": "fix"
    },
    {
      "id": "giving-talk.p-short-tips",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two tips for delivering a talk confidently. [2]",
      "modelAnswer": "Use brief key-word notes rather than reading a script.\nSpeak clearly and slightly slowly, with eye contact (or practise aloud beforehand).",
      "form": "short"
    },
    {
      "id": "giving-talk.p-write-opening",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write the opening (3 sentences) of a talk about your favourite food, with a hook. [3]",
      "modelAnswer": "Opens with a hook.\nIntroduces the topic and what the talk will cover.\nUses a lively, direct spoken tone.",
      "form": "writing"
    },
    {
      "id": "giving-talk.p-write-plan",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Plan a two-minute talk on \"A person who inspires me\": write a hook, three key-word notes for the main points, and a memorable ending. [5]",
      "modelAnswer": "Writes an engaging hook.\nGives three clear main points as brief key-word notes.\nThe points are in a logical order.\nWrites a memorable ending (e.g. linking back to the hook).\nThe plan suits a spoken talk of about two minutes.",
      "form": "writing"
    },
    {
      "id": "giving-talk.p-st-talk",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the talk opening.\n\"Um, so, my talk is about dogs. Dogs are animals. They are nice.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "giving-talk.p-st-talk-1",
          "question": "What's the main weakness?",
          "options": [
            {
              "text": "It's too exciting",
              "feedback": "No."
            },
            {
              "text": "No hook and vague content",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It has a hook",
              "feedback": "No."
            },
            {
              "text": "It's too long",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "giving-talk.p-st-talk-2",
          "question": "Tap the filler word to cut.",
          "text": "[Um], so, my talk is about dogs.",
          "explanation": "Fillers sound unprepared.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "giving-talk.p-st-talk-3",
          "question": "Rewrite the opening with a hook.",
          "modelAnswer": "Begins with a hook (question, fact or story).\nStates the topic clearly with lively, precise language.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
