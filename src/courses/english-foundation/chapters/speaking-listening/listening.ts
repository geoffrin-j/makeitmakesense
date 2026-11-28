import type { Topic } from "../../schema";

export const listening: Topic = {
  id: "listening",
  title: "Listening carefully",
  summary: "Active listening: focusing on main points, noticing tone and attitude, taking quick notes, and showing you've understood by summarising and asking good questions.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["After a five-minute talk on climate change, a teacher asks: \"What were the speaker's three main points?\" Half the class can't remember any."],
      question: {
        kind: "mcq",
        id: "listening.hook",
        question: "What would have helped most?",
        options: [
          { text: "Listening actively for main points and jotting a few key words", correct: true, feedback: "Yes. Active listening means focusing on structure and noting what matters." },
          { text: "Trying to remember every word", feedback: "Impossible, and it hides the main points." },
          { text: "Looking out of the window", feedback: "Definitely not." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Active listening",
      statement: "Active listening means concentrating on what a speaker says and how they say it: identifying main points, noticing tone and attitude, making brief notes, and responding with summaries and questions.",
    },
    {
      type: "chat",
      messages: [
        "**Listen for signposts:** \"Firstly…\", \"The main reason is…\", \"Finally…\". They flag the main points.",
        "**Notice how it's said:** tone (enthusiastic, angry, doubtful), emphasis and pauses reveal the speaker's attitude.",
        "**Quick notes:** key words and arrows, not sentences.",
        "**Show understanding:** summarise (\"So your main point is…\") and ask questions that build on what was said.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "listening.signpost",
        question: "A speaker says, \"But the most important reason is this…\" What should you do?",
        options: [
          { text: "Pay close attention and note it: it's flagged as a key point", correct: true, feedback: "Yes. Signposts tell you what matters." },
          { text: "Stop listening: it's nearly over", feedback: "This is the moment to focus." },
          { text: "Write down every word that follows", feedback: "Note the key idea in a few words." },
          { text: "Ask an unrelated question", feedback: "Listen first." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["In a discussion, a student spends the whole time someone else is speaking planning what they'll say next."],
      question: {
        kind: "mcq",
        id: "listening.planning",
        question: "What's the problem?",
        options: [
          { text: "They're not really listening, so their reply may not respond to what was said", correct: true, feedback: "Yes. Listen fully first; then respond to the actual point." },
          { text: "Planning is always good", feedback: "Not while you should be listening." },
          { text: "Nothing", feedback: "Discussions depend on listening." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A speaker says: \"Firstly, school gardens teach where food comes from. Secondly, they get students outside. But most importantly, they build teamwork.\" Make notes and summarise.",
      steps: [
        "Notes: gardens → food origins / outdoors / ★ teamwork (most important).",
        "Notice the emphasis: \"most importantly\" marks teamwork as the key point.",
        "Summary: The speaker argues school gardens teach where food comes from and get students outdoors, but values teamwork most.",
      ],
      answer: "Main points: food knowledge, outdoor time, teamwork (most important).",
    },
    {
      type: "explain-it",
      id: "listening.teach",
      prompt: "Teach it: what does active listening involve?",
      modelAnswer:
        "Active listening means concentrating fully on the speaker, listening for signposts that flag main points, noticing their tone and attitude, and jotting brief key-word notes. You show you've understood by summarising what they said and asking questions that build on it, rather than planning your own reply while they talk.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "listening.exam-sort",
          question: "Active listening or not?",
          columns: ["Active listening", "Not active"],
          rows: [
            { label: "Jotting key words", answer: [0] },
            { label: "Interrupting to change the subject", answer: [1] },
            { label: "Summarising what the speaker said", answer: [0] },
            { label: "Checking your phone", answer: [1] },
          ],
          explanation: "Focus, notes and responses show active listening.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "listening.exam-tap",
          question: "Tap the signpost word that flags the speaker's key point.",
          text: "There are several reasons, but [above] all, the plan is safer.",
          explanation: "Above all flags the most important point.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "listening.exam-short",
          question: "Give two ways to show a speaker you have understood them. [2]",
          modelAnswer: "Summarise their main point back to them (\"So you're saying…\").\nAsk a relevant question that builds on what they said.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Signpost", meaning: "A word or phrase that flags structure or importance (firstly, most importantly, finally)." }],
      points: [
        "Listen for main points via signposts.",
        "Notice tone and attitude.",
        "Key-word notes, not sentences.",
        "Respond with summaries and building questions.",
      ],
      mistakes: ["Don't plan your reply while the other person is still talking."],
      examTips: ["In the IGCSE conversation, responding to what the examiner actually says matters as much as your own talk."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "listening.p-signpost",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Most importantly…\" is a:",
      "options": [
        {
          "text": "Greeting",
          "feedback": "No."
        },
        {
          "text": "Conclusion",
          "feedback": "No."
        },
        {
          "text": "Signpost flagging a key point",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Question",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "listening.p-tap-signpost",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the signpost word.",
      "text": "There are three reasons. [Firstly], it's cheaper.",
      "explanation": "Firstly signposts the first point.",
      "form": "tap"
    },
    {
      "id": "listening.p-fix-term-3",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the word for words like \"firstly\" and \"finally\" that flag a talk's structure.",
      "fields": [
        {
          "answers": [
            "signposts",
            "signpost",
            "signposting"
          ],
          "format": "text"
        }
      ],
      "explanation": "Signposts.",
      "form": "fix"
    },
    {
      "id": "listening.p-short-active",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two features of active listening. [2]",
      "modelAnswer": "Listening for signposts and main points (and jotting key words).\nShowing understanding by summarising or asking relevant questions.",
      "form": "short"
    },
    {
      "id": "listening.p-st-notes",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the speech extract.\n\"Firstly, cycling saves money. Secondly, it keeps you fit. But most importantly, it cuts pollution.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "listening.p-st-notes-1",
          "question": "Which signpost introduces each point?",
          "columns": [
            "Firstly",
            "Secondly",
            "Most importantly"
          ],
          "rows": [
            {
              "label": "saves money",
              "answer": [
                0
              ]
            },
            {
              "label": "keeps you fit",
              "answer": [
                1
              ]
            },
            {
              "label": "cuts pollution",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Signposts.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "listening.p-st-notes-2",
          "question": "Which point does the speaker value most?",
          "options": [
            {
              "text": "Fitness",
              "feedback": "Second."
            },
            {
              "text": "Saving money",
              "feedback": "First, not most important."
            },
            {
              "text": "Cutting pollution",
              "correct": true,
              "feedback": "Yes: most importantly."
            },
            {
              "text": "None",
              "feedback": "One is flagged."
            }
          ]
        },
        {
          "kind": "written",
          "id": "listening.p-st-notes-3",
          "question": "Summarise the speaker's view in one sentence.",
          "modelAnswer": "Cycling saves money and keeps you fit, but its greatest benefit is reducing pollution.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
