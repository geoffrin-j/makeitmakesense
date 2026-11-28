import type { Topic } from "../../schema";

export const shapingDiscussion: Topic = {
  id: "shaping-discussion",
  title: "Shaping a discussion",
  summary: "Taking a leading role in discussion: steering towards the goal, reframing questions, drawing in different perspectives, challenging assumptions, and keeping a discussion focused and productive, including in the IGCSE speaking discussion.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A discussion about improving the school canteen keeps drifting to complaints about one teacher."],
      question: {
        kind: "mcq",
        id: "shaping-discussion.hook",
        question: "What would a skilled participant do?",
        options: [
          { text: "Steer it back: acknowledge the feeling, then refocus on the canteen question", correct: true, feedback: "Yes. Shaping a discussion means keeping it moving towards its goal." },
          { text: "Join the complaints", feedback: "That takes it further off course." },
          { text: "Stay silent", feedback: "A leader steps in." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Steering:** *That's a fair point; how does it affect the canteen?* **Reframing:** turn a vague question into a sharper one: *Instead of \"Is the canteen bad?\", what would make students choose it?*",
        "**Drawing in perspectives:** *We haven't heard from anyone who brings a packed lunch.* **Challenging assumptions:** *Are we sure cost is the main reason?*",
      ],
    },
    {
      type: "name-it",
      term: "Shaping a discussion",
      statement: "Shaping a discussion means taking responsibility for its direction: steering it back to the goal, reframing questions to make them sharper, drawing in missing perspectives, challenging assumptions respectfully, and summarising progress, while still listening and responding to others.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "shaping-discussion.reframe",
        question: "Which comment reframes the discussion most usefully?",
        options: [
          { text: "\"Rather than asking whether homework is bad, can we ask what kind of homework actually helps?\"", correct: true, feedback: "Yes. A sharper, more productive question." },
          { text: "\"Homework is bad.\"", feedback: "A view, not a reframe." },
          { text: "\"Let's stop.\"", feedback: "Ends it." },
          { text: "\"Whatever.\"", feedback: "Unhelpful." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Balance leading and listening:** shaping doesn't mean dominating. Ask more than you assert; give credit to others' ideas.",
        "**In the IGCSE speaking discussion:** develop the examiner's prompts, go beyond short answers, and connect ideas back to your talk.",
      ],
    },
    {
      type: "trap",
      messages: ["Trying to lead, a student talks for most of the discussion and cuts others off."],
      question: {
        kind: "mcq",
        id: "shaping-discussion.dominate",
        question: "What's wrong?",
        options: [
          { text: "Shaping isn't dominating: a leader draws others in and builds on their ideas", correct: true, feedback: "Yes. Good leaders listen and include." },
          { text: "Nothing: leaders talk most", feedback: "Not in good discussion." },
          { text: "They should talk even more", feedback: "No." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A discussion on \"Should our town ban cars from the centre?\" is going in circles. Write three interventions to shape it.",
      steps: [
        "Summarise: identify where views stand.",
        "Draw in: invite a missing perspective.",
        "Reframe: sharpen the question.",
      ],
      answer: "\"So far, we agree pollution is a problem but disagree about shop owners.\" \"We haven't heard how this affects disabled residents. Priya, any thoughts?\" \"Maybe the question is less 'ban or not' and more 'which streets, and when?'\"",
    },
    {
      type: "explain-it",
      id: "shaping-discussion.teach",
      prompt: "Teach it: what techniques can you use to shape a discussion productively?",
      modelAnswer:
        "You can steer the discussion back to its goal when it drifts, reframe vague questions into sharper ones, invite perspectives that haven't been heard, challenge assumptions respectfully, and summarise where the group has reached. Shaping should never mean dominating: ask more than you assert, listen, and build on others' ideas.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "shaping-discussion.exam-sort",
          question: "Which technique is each comment?",
          columns: ["Steering", "Reframing", "Drawing in", "Challenging"],
          rows: [
            { label: "\"Are we sure everyone can afford that?\"", answer: [3] },
            { label: "\"Let's bring it back to the budget.\"", answer: [0] },
            { label: "\"Sam, you've been quiet; what do you think?\"", answer: [2] },
            { label: "\"What if we asked how, not whether?\"", answer: [1] },
          ],
          explanation: "Tools for shaping discussion.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "shaping-discussion.exam-tap",
          question: "Tap the part that challenges an assumption.",
          text: "Good idea, but [are we assuming everyone has a phone]?",
          explanation: "It questions an unstated assumption.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "shaping-discussion.exam-short",
          question: "How can you take a leading role in a discussion without dominating it? Give two ways. [2]",
          modelAnswer: "Ask questions and invite others in, rather than mostly stating your own views.\nBuild on and credit others' ideas, and summarise the group's progress.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Reframe", meaning: "Restate a question in a sharper or more productive way." }],
      points: [
        "Steer, reframe, draw in, challenge, summarise.",
        "Lead without dominating: ask, listen, credit.",
        "IGCSE discussion: develop prompts beyond short answers.",
      ],
      mistakes: ["Don't confuse leading with talking the most."],
      examTips: ["Developing and extending ideas in the discussion earns higher marks."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "shaping-discussion.p-reframe",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which comment reframes a discussion?",
      "options": [
        {
          "text": "\"I agree.\"",
          "feedback": "No."
        },
        {
          "text": "\"Instead of asking whether, let's ask how.\"",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "\"Let's stop.\"",
          "feedback": "No."
        },
        {
          "text": "\"You're wrong.\"",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "shaping-discussion.p-dominate",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What's the difference between shaping and dominating a discussion?",
      "options": [
        {
          "text": "Shaping guides and includes others; dominating talks over them",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Shaping means talking most",
          "feedback": "No."
        },
        {
          "text": "Dominating is more polite",
          "feedback": "No."
        },
        {
          "text": "There's no difference",
          "feedback": "There is."
        }
      ]
    },
    {
      "id": "shaping-discussion.p-sort-sd",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which technique?",
      "columns": [
        "Steering",
        "Drawing in",
        "Challenging"
      ],
      "rows": [
        {
          "label": "\"Let's bring it back to the budget.\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"Priya, what do you think?\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"Are we sure that's true?\"",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Shaping a discussion.",
      "form": "table"
    },
    {
      "id": "shaping-discussion.p-short-shape",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How can you shape a discussion without dominating it? Give two ways. [2]",
      "modelAnswer": "Ask questions and invite others in, rather than mostly asserting.\nBuild on and credit others' ideas, and summarise progress.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
