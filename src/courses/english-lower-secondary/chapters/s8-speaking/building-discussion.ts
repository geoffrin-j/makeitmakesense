import type { Topic } from "../../schema";

export const buildingDiscussion: Topic = {
  id: "building-discussion",
  title: "Building a discussion",
  summary: "Moving a discussion forward: developing others' ideas, asking probing questions, summarising and synthesising views, managing disagreement, and helping a group reach and justify a conclusion.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["In a discussion, Ali says: \"School should start later.\" Two responses:\n(a) \"Yeah, I agree.\"\n(b) \"Why later, though? Is it about sleep, or traffic?\""],
      question: {
        kind: "mcq",
        id: "building-discussion.hook",
        question: "Which moves the discussion forward?",
        options: [
          { text: "(b): a probing question that makes Ali develop his reasoning", correct: true, feedback: "Yes. Good discussion deepens ideas, not just agrees." },
          { text: "(a): agreeing is always best", feedback: "It ends the line of thought." },
          { text: "Neither", feedback: "(b) clearly develops it." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Probing questions** dig deeper: *Why do you think that? What's your evidence? What would happen if…? Does that apply to everyone?*",
        "**Developing ideas:** *Taking Ali's point further…*; *That links to what Sara said about…*",
        "**Synthesising:** pulling views together: *It sounds like we agree on the problem but disagree on the solution.*",
      ],
    },
    {
      type: "name-it",
      term: "Building a discussion",
      statement: "Building a discussion means moving it forward: asking probing questions, developing and linking others' ideas, challenging respectfully with reasons, synthesising different views, and helping the group reach a conclusion it can justify.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "building-discussion.synthesise",
        question: "Which comment synthesises the discussion?",
        options: [
          { text: "\"So we all agree litter is a problem; the real disagreement is whether fines or education work better.\"", correct: true, feedback: "Yes. It pulls views together and clarifies the issue." },
          { text: "\"I think fines.\"", feedback: "A single view." },
          { text: "\"Can we go now?\"", feedback: "Off task." },
          { text: "\"You're wrong.\"", feedback: "A challenge without reasons." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Managing disagreement:** separate ideas from people; acknowledge the strongest part of the other view; ask what evidence would change minds.",
        "**Reaching a conclusion:** weigh the options, name what's agreed, and justify the decision: *We chose X because…*",
      ],
    },
    {
      type: "trap",
      messages: ["Two group members repeat their opposing views louder and louder for five minutes."],
      question: {
        kind: "mcq",
        id: "building-discussion.stuck",
        question: "What would help the discussion move on?",
        options: [
          { text: "Someone synthesises: identify common ground, then ask what evidence would settle the difference", correct: true, feedback: "Yes. Synthesis and probing questions unstick a debate." },
          { text: "Let the louder person win", feedback: "Volume isn't a reason." },
          { text: "Change the topic completely", feedback: "That avoids the task." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A group is split on whether to raise money with a bake sale or a sponsored walk. Write what you'd say to move the discussion towards a decision.",
      steps: [
        "Synthesise: what's agreed (raising money) and the difference (method).",
        "Probe: what matters most: money raised, effort, inclusion?",
        "Propose a way to decide, or a compromise.",
      ],
      answer: "\"We all want to raise as much as possible; we just disagree on how. What matters most: the total, or getting everyone involved? If it's both, could we do the walk and sell cakes at the finish?\"",
    },
    {
      type: "explain-it",
      id: "building-discussion.teach",
      prompt: "Teach it: what moves does a skilled discussion member make to build a discussion?",
      modelAnswer:
        "They ask probing questions that make others explain and support their ideas, and develop or link others' points instead of simply agreeing. They challenge respectfully with reasons, and synthesise the discussion by identifying what's agreed and where the real disagreement lies. Finally, they help the group weigh options and reach a conclusion it can justify.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "building-discussion.exam-sort",
          question: "Which move is each comment?",
          columns: ["Probing", "Developing", "Synthesising"],
          rows: [
            { label: "\"What evidence is there for that?\"", answer: [0] },
            { label: "\"So both ideas aim to cut waste, just in different ways.\"", answer: [2] },
            { label: "\"Building on that, we could also recycle the cups.\"", answer: [1] },
          ],
          explanation: "Moves that build a discussion.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "building-discussion.exam-tap",
          question: "Tap the probing question.",
          text: "That's interesting. [Would that work for students who live far away?] Let's think about it.",
          explanation: "It tests the idea against a specific case.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "building-discussion.exam-short",
          question: "How should you disagree with someone in a discussion so the discussion stays productive? Give two ways. [2]",
          modelAnswer: "Acknowledge the strongest part of their view before giving your own, with a reason.\nFocus on the idea, not the person, and ask what evidence would help settle the difference.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Synthesise", meaning: "Pull different views together to show agreement and difference." }],
      points: [
        "Probe: why? evidence? what if? does it apply to all?",
        "Develop and link others' ideas.",
        "Disagree with reasons; ideas, not people.",
        "Synthesise, then reach a justified conclusion.",
      ],
      mistakes: ["Don't just agree or repeat your view louder."],
      examTips: ["In the IGCSE speaking discussion, developing the examiner's prompts shows skill."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "building-discussion.p-probe",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is a probing question?",
      "options": [
        {
          "text": "\"What evidence makes you think that?\"",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "\"Can we stop?\"",
          "feedback": "Off task."
        },
        {
          "text": "\"Okay.\"",
          "feedback": "Not a question."
        },
        {
          "text": "\"I agree.\"",
          "feedback": "Agreement."
        }
      ]
    },
    {
      "id": "building-discussion.p-synthesise",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which comment synthesises a discussion?",
      "options": [
        {
          "text": "\"Fines!\"",
          "feedback": "One view."
        },
        {
          "text": "\"You're wrong.\"",
          "feedback": "No reason."
        },
        {
          "text": "\"Let's stop.\"",
          "feedback": "Off task."
        },
        {
          "text": "\"We all agree litter is a problem; we disagree on whether fines or education work better.\"",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "building-discussion.p-tap-develop",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase that develops someone else's idea.",
      "text": "[Taking Priya's point further], we could also invite parents.",
      "explanation": "It builds on another speaker's idea.",
      "form": "tap"
    },
    {
      "id": "building-discussion.p-short-disagree",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two ways to disagree productively in a discussion. [2]",
      "modelAnswer": "Acknowledge the strongest part of the other view before giving yours.\nGive reasons or evidence, focusing on the idea, not the person.",
      "form": "short"
    },
    {
      "id": "building-discussion.p-short-stuck",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A discussion is stuck because two people keep repeating opposite views. Explain three things you could say or do. [3]",
      "modelAnswer": "Synthesise: point out what both sides agree on.\nAsk a probing question about what evidence would change their minds.\nSuggest a way to decide (weigh pros and cons, vote or compromise).",
      "form": "short"
    },
    {
      "id": "building-discussion.p-st-discussion",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Read the discussion.\nLEO: We should have a bake sale.\nAMA: A sponsored walk would raise more.\nLEO: Bake sale!\nAMA: Walk!",
      "parts": [
        {
          "kind": "mcq",
          "id": "building-discussion.p-st-discussion-1",
          "question": "What is going wrong?",
          "options": [
            {
              "text": "They agree too much",
              "feedback": "No."
            },
            {
              "text": "Nothing",
              "feedback": "It's stuck."
            },
            {
              "text": "They repeat positions without reasons or questions",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "They're too polite",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "building-discussion.p-st-discussion-2",
          "question": "Tap the line where a reason is given.",
          "text": "AMA: A sponsored walk [would raise more].",
          "explanation": "It's the only reason offered.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "building-discussion.p-st-discussion-3",
          "question": "Write what a third person could say to move the discussion forward. [2]",
          "modelAnswer": "Synthesises the shared aim (both want to raise money).\nAsks a probing question or suggests a way to decide, e.g. \"Which matters more: total raised or involving everyone?\"",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
