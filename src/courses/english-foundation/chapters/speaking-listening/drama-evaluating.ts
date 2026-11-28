import type { Topic } from "../../schema";

export const dramaEvaluating: Topic = {
  id: "drama-evaluating",
  title: "Drama, role-play and evaluating talk",
  summary: "Taking on a role: using voice, body language and movement to show character; drama techniques such as hot-seating and freeze-frames; and giving useful feedback on your own and others' talk.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["In a role-play, two students play a shopkeeper and an angry customer. The customer reads the lines in a flat voice, hands in pockets, staring at the floor."],
      question: {
        kind: "mcq",
        id: "drama-evaluating.hook",
        question: "What would make the customer convincing?",
        options: [
          { text: "A raised, sharp voice, a frown and gestures such as pointing at the receipt", correct: true, feedback: "Yes. In drama, voice, face and body show the character's feelings." },
          { text: "Reading faster", feedback: "Speed alone doesn't show anger." },
          { text: "Nothing: the words are enough", feedback: "How lines are performed matters as much as the words." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Performing a role",
      statement: "To perform a role, you show a character through voice (volume, pace, tone, pauses), body language (posture, gesture, facial expression) and movement. Drama techniques such as hot-seating, freeze-frames and thought-tracking help you explore a character.",
    },
    {
      type: "chat",
      messages: [
        "**Hot-seating:** you stay in role while others ask questions (\"Why did you lie?\"). **Freeze-frame:** a still picture of a key moment. **Thought-tracking:** a frozen character speaks their private thoughts aloud.",
        "**Role-play:** improvising a real situation (a job interview, a complaint) to practise speaking for a purpose and audience.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "drama-evaluating.hotseat",
        question: "In hot-seating, what does the person in the hot seat do?",
        options: [
          { text: "Answers questions while staying in character", correct: true, feedback: "Yes. It helps you think about a character's motives and feelings." },
          { text: "Asks the audience questions", feedback: "The audience asks; the character answers." },
          { text: "Stays completely still and silent", feedback: "That's a freeze-frame." },
          { text: "Reads the narrator's part", feedback: "There's no narrator in hot-seating." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Evaluating talk** (yours or others'): comment on content (clear? relevant?), delivery (voice, eye contact, pace) and the effect on the audience.",
        "**Useful feedback is specific:** start with what worked, then one thing to improve, with a reason. \"Your pause before the twist built suspense. Next time, look up from your notes so we feel included.\"",
      ],
    },
    {
      type: "trap",
      messages: ["After a classmate's talk, a student says: \"It was good.\""],
      question: {
        kind: "mcq",
        id: "drama-evaluating.feedback",
        question: "Why isn't this helpful feedback?",
        options: [
          { text: "It's too vague: it doesn't say what was good or how to improve", correct: true, feedback: "Yes. Name a specific strength and one specific improvement." },
          { text: "It's too harsh", feedback: "It's kind, but not useful." },
          { text: "Feedback should only be negative", feedback: "Start with a strength." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Give feedback on a talk where the speaker had interesting facts but spoke very quickly and never looked up.",
      steps: [
        "Start with a specific strength.",
        "Give one improvement with a reason.",
        "Keep it kind and constructive.",
      ],
      answer: "Your facts about octopuses were fascinating, especially the one about their three hearts. Next time, try slowing down and looking up at us: we'd catch every fact and feel more involved.",
    },
    {
      type: "explain-it",
      id: "drama-evaluating.teach",
      prompt: "Teach it: how can you show a character's feelings in a role-play, and how should you give feedback on a performance?",
      modelAnswer:
        "Show the character's feelings through your voice (volume, pace, tone and pauses), your facial expression, posture and gestures, and how you move. When giving feedback, be specific: name something that worked and why, then suggest one clear improvement and explain how it would help the audience.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "drama-evaluating.exam-sort",
          question: "Which drama technique is described?",
          columns: ["Hot-seating", "Freeze-frame", "Thought-tracking"],
          rows: [
            { label: "The group holds a still picture of the moment the window breaks.", answer: [1] },
            { label: "The class asks the 'villain' why he took the money.", answer: [0] },
            { label: "A frozen character speaks her secret worry aloud.", answer: [2] },
          ],
          explanation: "Questions in role = hot-seating; a still image = freeze-frame; spoken inner thoughts = thought-tracking.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "drama-evaluating.exam-mcq",
          question: "Which feedback is most useful?",
          options: [
            { text: "\"Your voice was clear, but speaking a little slower would help us follow the argument.\"", correct: true, feedback: "Yes. A specific strength and a specific improvement with a reason." },
            { text: "\"Nice.\"", feedback: "Too vague." },
            { text: "\"Everything was wrong.\"", feedback: "Unkind and unhelpful." },
            { text: "\"I liked it.\"", feedback: "Doesn't say what or why." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "drama-evaluating.exam-short",
          question: "You're playing a nervous character waiting for exam results. Give two ways to show this in performance. [2]",
          modelAnswer: "A way of using voice, e.g. speaking quietly, hesitating or stumbling over words.\nA way of using body language or movement, e.g. fidgeting, pacing or avoiding eye contact.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Hot-seating", meaning: "Answering questions in role." },
        { term: "Freeze-frame", meaning: "A still picture of a key moment." },
        { term: "Thought-tracking", meaning: "A frozen character speaks their thoughts aloud." },
      ],
      points: [
        "Show character through voice, face, posture, gesture, movement.",
        "Role-play practises speaking for a real purpose and audience.",
        "Evaluate content, delivery and effect.",
        "Feedback: a specific strength + one improvement + why.",
      ],
      mistakes: ["Don't give vague feedback (\"good\").", "Don't drop out of role when questioned."],
      examTips: ["The IGCSE speaking test rewards a confident, expressive delivery: drama builds it."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "drama-evaluating.p-de-freeze",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a freeze-frame?",
      "options": [
        {
          "text": "Answering questions in role",
          "feedback": "That's hot-seating."
        },
        {
          "text": "Speaking very slowly",
          "feedback": "No."
        },
        {
          "text": "A still picture of a key moment, made by actors",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Reading a script aloud",
          "feedback": "That's a read-through."
        }
      ]
    },
    {
      "id": "drama-evaluating.p-de-voice",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which would best show a character is frightened?",
      "options": [
        {
          "text": "Speaking loudly and confidently",
          "feedback": "That suggests confidence."
        },
        {
          "text": "Reading faster",
          "feedback": "Speed alone doesn't show fear."
        },
        {
          "text": "Standing still and smiling",
          "feedback": "That suggests calm."
        },
        {
          "text": "Speaking quietly with pauses, and backing away",
          "correct": true,
          "feedback": "Yes. Voice and movement together."
        }
      ]
    },
    {
      "id": "drama-evaluating.p-de-feedback",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which piece of feedback follows the strength + improvement + reason pattern?",
      "options": [
        {
          "text": "\"It was too long and boring.\"",
          "feedback": "Negative and vague."
        },
        {
          "text": "\"Speak up.\"",
          "feedback": "An improvement with no strength or reason."
        },
        {
          "text": "\"Your opening question hooked us; next time, pause after it so we have time to think.\"",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "\"Great job!\"",
          "feedback": "Too vague."
        }
      ]
    },
    {
      "id": "drama-evaluating.p-short-hotseat",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What happens in hot-seating, and how does it help? [2]",
      "modelAnswer": "A person stays in role and answers questions from the group.\nIt helps them think about the character's motives and feelings.",
      "form": "short"
    },
    {
      "id": "drama-evaluating.p-short-evaluate",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Name two things to comment on when evaluating a classmate's talk. [2]",
      "modelAnswer": "Content, e.g. whether it was clear, relevant and well organised.\nDelivery, e.g. voice, pace, eye contact or body language.",
      "form": "short"
    },
    {
      "id": "drama-evaluating.p-short-roleplay",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "You role-play a job interview as the interviewee. Give three ways to make the performance convincing. [3]",
      "modelAnswer": "Use a formal register suited to the situation.\nUse confident body language, e.g. sitting upright and making eye contact.\nSpeak clearly at a steady pace and answer in full, relevant sentences.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
