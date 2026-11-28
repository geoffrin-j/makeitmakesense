import type { Topic } from "../../schema";

export const discussionDebate: Topic = {
  id: "discussion-debate",
  title: "Discussion and debate",
  summary: "Taking part well in group discussions and debates: building on others' ideas, disagreeing politely, giving reasons and evidence, and helping the group reach an outcome.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["In a group discussion, one student says: \"That's a stupid idea. Mine's better.\" Another says: \"I see your point about cost, but what about safety?\""],
      question: {
        kind: "mcq",
        id: "discussion-debate.hook",
        question: "Whose response helps the discussion more?",
        options: [
          { text: "The second: it acknowledges the point and adds a new angle", correct: true, feedback: "Yes. Respectful disagreement keeps a discussion moving." },
          { text: "The first: it's confident", feedback: "Dismissing others shuts the discussion down." },
          { text: "Neither", feedback: "One clearly helps." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Discussion skills",
      statement: "Good discussion means listening, building on others' ideas, giving reasons and evidence, disagreeing politely, inviting others in, and working towards a shared outcome. A debate is a formal discussion where sides argue for and against a motion.",
    },
    {
      type: "chat",
      messages: [
        "**Useful phrases:** Building: \"Adding to what Ana said…\" Agreeing with a reason: \"I agree, because…\" Disagreeing politely: \"I see your point, but…\", \"Have we thought about…?\" Inviting others: \"What do you think, Leo?\" Summarising: \"So far we've agreed that…\"",
        "**Roles** in a group: chair (keeps it on track), note-taker, timekeeper, and a reporter who presents the outcome.",
        "**Debate:** a motion (\"This house believes…\"), speakers for and against, rebuttal (answering the other side's points), and a vote.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "discussion-debate.disagree",
        question: "Which is the best way to disagree?",
        options: [
          { text: "\"That's a fair point, but the survey suggests most students prefer the later start.\"", correct: true, feedback: "Yes. Acknowledges, then disagrees with evidence." },
          { text: "\"You're wrong.\"", feedback: "No reason, and it shuts things down." },
          { text: "\"Whatever.\"", feedback: "Dismissive." },
          { text: "Staying silent", feedback: "You don't contribute your view." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["One student talks for most of a ten-minute group discussion, and two others never speak."],
      question: {
        kind: "mcq",
        id: "discussion-debate.dominate",
        question: "What should happen?",
        options: [
          { text: "Share the talking: invite quieter members in and keep contributions short", correct: true, feedback: "Yes. Good discussion balances voices; a chair can help." },
          { text: "The confident student should talk more", feedback: "The group loses other ideas." },
          { text: "Nothing: talking most wins", feedback: "Discussion isn't a contest." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Respond to: \"We should spend the class fund on a trip to the beach.\" Build on it, add a concern and invite someone in.",
      steps: [
        "Build: acknowledge what's good about it.",
        "Add a concern with a reason.",
        "Invite another person to contribute.",
      ],
      answer: "\"A beach trip would be great for the whole class to do together. My only worry is that the coach might use up most of the money. Sami, what do you think about doing something nearer?\"",
    },
    {
      type: "explain-it",
      id: "discussion-debate.teach",
      prompt: "Teach it: describe three things that make someone good at group discussion.",
      modelAnswer:
        "They listen carefully and build on others' ideas (\"Adding to what Ana said…\"). They give reasons and evidence for their views, and disagree politely by acknowledging the other point first (\"I see your point, but…\"). They help the group by inviting quieter members in and summarising what's been agreed.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "discussion-debate.exam-sort",
          question: "What is each phrase doing?",
          columns: ["Building", "Disagreeing politely", "Inviting others", "Summarising"],
          rows: [
            { label: "\"Adding to Kofi's idea…\"", answer: [0] },
            { label: "\"I see why you think that, but…\"", answer: [1] },
            { label: "\"Maya, what's your view?\"", answer: [2] },
            { label: "\"So we've agreed on two things…\"", answer: [3] },
          ],
          explanation: "Each phrase helps the discussion in a different way.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "discussion-debate.exam-rebuttal",
          question: "In a debate, what is a rebuttal?",
          options: [
            { text: "Answering and challenging the other side's arguments", correct: true, feedback: "Yes." },
            { text: "Repeating your own speech", feedback: "No." },
            { text: "Agreeing with the other side", feedback: "No." },
            { text: "Choosing the motion", feedback: "No." },
          ],
        },
        {
          format: "writing",
          kind: "written",
          id: "discussion-debate.exam-write",
          question: "Write a short response (3–4 sentences) you could say in a debate opposing the motion \"Homework should be banned\", including a polite rebuttal. [4]",
          modelAnswer: "States a clear position against the motion.\nAcknowledges the other side's point (e.g. homework can be stressful).\nRebuts it with a reason or evidence (e.g. it builds independent study habits).\nUses a polite, persuasive spoken tone.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Motion", meaning: "The statement a debate argues for or against." },
        { term: "Rebuttal", meaning: "Answering and challenging the other side's points." },
      ],
      points: [
        "Build, give reasons, disagree politely, invite others, summarise.",
        "Roles: chair, note-taker, timekeeper, reporter.",
        "Debate: motion, speeches for/against, rebuttal, vote.",
      ],
      mistakes: ["Don't dismiss others' ideas.", "Don't dominate the conversation."],
      examTips: ["In the IGCSE conversation, develop your answers and respond to follow-up questions, rather than giving one-word replies."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "discussion-debate.p-polite",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the best way to disagree?",
      "options": [
        {
          "text": "\"You're wrong.\"",
          "feedback": "Dismissive."
        },
        {
          "text": "\"Whatever.\"",
          "feedback": "Dismissive."
        },
        {
          "text": "\"I see your point, but have we considered the cost?\"",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Silence",
          "feedback": "Doesn't contribute."
        }
      ]
    },
    {
      "id": "discussion-debate.p-chair",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What does the chair of a group discussion do?",
      "options": [
        {
          "text": "Keeps the discussion on track and makes sure everyone is heard",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Takes notes only",
          "feedback": "That's the note-taker."
        },
        {
          "text": "Speaks the most",
          "feedback": "No."
        },
        {
          "text": "Decides alone",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "discussion-debate.p-tap-build",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the first word of the phrase that builds on someone's idea.",
      "text": "[Adding] to what Mia said, we could also ask local shops.",
      "explanation": "Adding to… builds on her idea.",
      "form": "tap"
    },
    {
      "id": "discussion-debate.p-sort-phrase",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "What is each phrase doing?",
      "columns": [
        "Inviting others",
        "Summarising",
        "Disagreeing politely"
      ],
      "rows": [
        {
          "label": "\"What do you think, Ade?\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"So far we've agreed…\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"I see why, but…\"",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Discussion skills.",
      "form": "table"
    },
    {
      "id": "discussion-debate.p-fix-term-2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the word for the statement a debate argues about (e.g. \"This house believes…\").",
      "fields": [
        {
          "answers": [
            "motion"
          ],
          "format": "text"
        }
      ],
      "explanation": "The motion.",
      "form": "fix"
    },
    {
      "id": "discussion-debate.p-short-good",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe three ways to be a good member of a group discussion. [3]",
      "modelAnswer": "Listen and build on others' ideas.\nGive reasons and disagree politely.\nInvite quieter members in and help summarise what's been agreed.",
      "form": "short"
    },
    {
      "id": "discussion-debate.p-write-debate",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write what you would say (4 sentences) to oppose the motion \"Mobile phones should be banned in schools\", including a rebuttal. [4]",
      "modelAnswer": "States a clear position against the motion.\nGives a reason with an example or evidence.\nAcknowledges and rebuts the other side's point.\nUses a polite, persuasive spoken tone.",
      "form": "writing"
    },
    {
      "id": "discussion-debate.p-st-discussion",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Read the discussion.\nAMA: We should use the class fund for a trip.\nLEO: That's stupid.\nSAMI: (says nothing)\nAMA: Fine, forget it.",
      "parts": [
        {
          "kind": "tap",
          "id": "discussion-debate.p-st-discussion-1",
          "question": "Tap the word in Leo's reply that shuts the discussion down.",
          "text": "LEO: That's [stupid].",
          "explanation": "Dismissive language.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "discussion-debate.p-st-discussion-2",
          "question": "How could Leo disagree better?",
          "options": [
            {
              "text": "\"Ama's always wrong.\"",
              "feedback": "Personal."
            },
            {
              "text": "Say nothing",
              "feedback": "Doesn't help."
            },
            {
              "text": "\"No.\"",
              "feedback": "Still dismissive."
            },
            {
              "text": "\"A trip sounds fun, but could the money cover a whole coach?\"",
              "correct": true,
              "feedback": "Yes: acknowledges, then questions."
            }
          ]
        },
        {
          "kind": "written",
          "id": "discussion-debate.p-st-discussion-3",
          "question": "Write two lines that would help the discussion move forward, including inviting Sami in.",
          "modelAnswer": "A line that builds on or politely questions Ama's idea.\nA line that invites Sami to give his view (e.g. \"Sami, what would you like to do?\").",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
