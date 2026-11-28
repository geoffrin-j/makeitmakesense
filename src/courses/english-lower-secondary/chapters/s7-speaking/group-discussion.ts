import type { Topic } from "../../schema";

export const groupDiscussion: Topic = {
  id: "group-discussion",
  title: "Group discussion",
  summary: "Taking part well in group talk: roles (chair, note-taker, timekeeper), building on others' ideas, challenging politely, including everyone, and reaching a decision.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A group of four must plan a class charity event. One person talks the whole time; two say nothing; nothing is decided."],
      question: {
        kind: "mcq",
        id: "group-discussion.hook",
        question: "What would help most?",
        options: [
          { text: "Roles and turn-taking, so everyone contributes and the group reaches a decision", correct: true, feedback: "Yes. Good group talk is organised and inclusive." },
          { text: "Letting the loudest person decide", feedback: "That ignores everyone else's ideas." },
          { text: "Working alone instead", feedback: "Group skills are what's being developed." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Roles:** a **chair** keeps the discussion on track and invites quieter members; a **note-taker** records ideas and decisions; a **timekeeper** watches the clock. Everyone is a speaker and a listener.",
        "**Useful moves:** **build** on an idea (*Adding to what Jo said…*); **question** (*How would that work?*); **challenge politely** (*I see your point, but…*); **summarise** (*So far we've agreed…*).",
      ],
    },
    {
      type: "name-it",
      term: "Collaborative discussion",
      statement: "Collaborative discussion is group talk that works towards a shared goal. Members take roles, listen actively, build on and question each other's ideas, challenge respectfully, include everyone, and summarise to reach a decision.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "group-discussion.challenge",
        question: "Which is the best way to disagree in a discussion?",
        options: [
          { text: "\"That's a good idea for the summer, but could it work in winter too?\"", correct: true, feedback: "Yes. It acknowledges the idea and raises a specific concern." },
          { text: "\"That's a stupid idea.\"", feedback: "Rude and unhelpful." },
          { text: "Staying silent and rolling your eyes", feedback: "Non-verbal rudeness still hurts discussion." },
          { text: "\"No.\"", feedback: "No reason given." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Active listening:** look at the speaker, don't interrupt, and show you've heard by referring to what they said.",
        "**Reaching a decision:** list the options, weigh pros and cons, then vote or agree a compromise. The chair summarises the decision and who will do what.",
      ],
    },
    {
      type: "trap",
      messages: ["As chair, a student asks for everyone's views, then announces their own original idea as the decision."],
      question: {
        kind: "mcq",
        id: "group-discussion.chair",
        question: "What's wrong?",
        options: [
          { text: "A chair should help the group decide fairly, not override it", correct: true, feedback: "Yes. The decision should come from the discussion." },
          { text: "Nothing: the chair is in charge", feedback: "The chair guides; the group decides." },
          { text: "The chair shouldn't ask for views", feedback: "Asking is right; ignoring them isn't." },
        ],
      },
    },
    {
      type: "worked",
      problem: "As chair, write what you'd say to (a) invite a quiet member in and (b) summarise near the end.",
      steps: [
        "(a) Name them and ask an open question.",
        "(b) Sum up the agreed points and the actions.",
      ],
      answer: "(a) \"Amira, you haven't had a chance yet. What do you think of the bake-sale idea?\"\n(b) \"So, we've agreed on a bake sale on Friday. Leo will make posters, Amira will collect donations, and I'll book the hall.\"",
    },
    {
      type: "explain-it",
      id: "group-discussion.teach",
      prompt: "Teach it: what makes someone a good member of a group discussion?",
      modelAnswer:
        "A good group member listens actively without interrupting, builds on other people's ideas, asks questions and challenges politely with reasons. They help include quieter members, stay focused on the task, and help the group summarise and reach a fair decision. Taking a role such as chair or note-taker can help the discussion run well.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "group-discussion.exam-sort",
          question: "Which discussion move is each?",
          columns: ["Building", "Challenging", "Summarising", "Including"],
          rows: [
            { label: "\"So far we've agreed on two ideas.\"", answer: [2] },
            { label: "\"Building on that, we could also sell tickets.\"", answer: [0] },
            { label: "\"Sam, what do you think?\"", answer: [3] },
            { label: "\"I'm not sure that's affordable. How much would it cost?\"", answer: [1] },
          ],
          explanation: "Good discussions use all four moves.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "group-discussion.exam-tap",
          question: "Tap the phrase that shows active listening.",
          text: "[As Priya said], the hall is free on Fridays, so that could work.",
          explanation: "Referring back to Priya's point shows you listened.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "group-discussion.exam-short",
          question: "Describe the jobs of a chair and a note-taker in a group discussion. [2]",
          modelAnswer: "The chair keeps the discussion on track, invites everyone to speak and summarises decisions.\nThe note-taker records the main ideas, decisions and who will do what.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Active listening", meaning: "Listening attentively and showing you've understood by responding to what was said." }],
      points: [
        "Roles: chair, note-taker, timekeeper.",
        "Moves: build, question, challenge politely, summarise, include.",
        "Decide: options → pros and cons → vote or compromise → actions.",
      ],
      mistakes: ["Don't interrupt or dismiss ideas without reasons."],
      examTips: ["Phrases like \"Building on…\" and \"I see your point, but…\" show discussion skill."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "group-discussion.p-chair",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does the chair do in a group discussion?",
      "options": [
        {
          "text": "Writes down every word",
          "feedback": "That's closer to the note-taker's job."
        },
        {
          "text": "Stays silent",
          "feedback": "No."
        },
        {
          "text": "Keeps the discussion on track and makes sure everyone speaks",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Makes all the decisions alone",
          "feedback": "The group decides."
        }
      ]
    },
    {
      "id": "group-discussion.p-build",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which response builds on someone's idea?",
      "options": [
        {
          "text": "\"That won't work.\"",
          "feedback": "Dismissive."
        },
        {
          "text": "\"Adding to Priya's point, we could also sell tickets online.\"",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "\"Can we talk about something else?\"",
          "feedback": "Off task."
        },
        {
          "text": "Silence",
          "feedback": "Not building."
        }
      ]
    },
    {
      "id": "group-discussion.p-sort-moves",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which discussion move?",
      "columns": [
        "Building",
        "Challenging",
        "Including"
      ],
      "rows": [
        {
          "label": "\"Leo, what's your view?\"",
          "answer": [
            2
          ]
        },
        {
          "label": "\"Good point, but how much would it cost?\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"And we could add a raffle too.\"",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Good discussion moves.",
      "form": "table"
    },
    {
      "id": "group-discussion.p-short-listen",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two signs that someone is listening actively in a discussion. [2]",
      "modelAnswer": "They look at the speaker and don't interrupt.\nThey refer back to or build on what others have said.",
      "form": "short"
    },
    {
      "id": "group-discussion.p-write-chair",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write what a chair might say (4–5 lines) to open a group discussion about choosing a school trip, include a quiet member, and summarise a decision. [5]",
      "modelAnswer": "Opens by stating the task or goal of the discussion.\nInvites ideas from the group.\nIncludes a quieter member by name with an open question.\nSummarises the agreed decision.\nAssigns actions or next steps.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
