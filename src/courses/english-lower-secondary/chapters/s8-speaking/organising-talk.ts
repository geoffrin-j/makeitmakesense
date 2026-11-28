import type { Topic } from "../../schema";

export const organisingTalk: Topic = {
  id: "organising-talk",
  title: "Organising your talk",
  summary: "Structuring spoken explanations and accounts so listeners can follow: a clear opening, a logical sequence, verbal signposts, recaps, examples and a planned ending, and adjusting the structure when time runs short.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Explaining how to play a game, a student starts with a rare rule, then the aim, then how to set up, then the scoring, then another rare rule. The listeners look lost."],
      question: {
        kind: "mcq",
        id: "organising-talk.hook",
        question: "What order would be clearer?",
        options: [
          { text: "Aim → setup → how to play → scoring → special rules", correct: true, feedback: "Yes. Big picture first, then steps in the order you'd need them." },
          { text: "Rare rules first, to make it exciting", feedback: "Listeners need the basics first." },
          { text: "Any order is fine in speech", feedback: "Listeners can't reread, so order matters more in speech." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Listeners can't scroll back.** So spoken structure must be extra clear: tell them what's coming, deliver it in order, and remind them where they are.",
        "**Signposts:** *There are three things to know… First… The second thing… So far we've covered… Finally…* **Recaps** help: *So, to sum up…*",
        "**Examples** make abstract ideas stick: *For instance, imagine you're…*",
      ],
    },
    {
      type: "name-it",
      term: "Spoken structure",
      statement: "Spoken structure organises a talk so listeners can follow it without rereading: an opening that previews the content, a logical sequence (big picture first, then steps or points), verbal signposts and recaps, examples to make ideas concrete, and a planned ending.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "organising-talk.recap",
        question: "Why is a recap useful halfway through a longer talk?",
        options: [
          { text: "It reminds listeners of what's been covered so they can follow what comes next", correct: true, feedback: "Yes. Listening is harder than reading; recaps help memory." },
          { text: "It fills time", feedback: "It serves the listener." },
          { text: "It's a mistake", feedback: "It's a deliberate technique." },
          { text: "It replaces the ending", feedback: "You still need an ending." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Choose a structure:** sequence (how to do something), chronological (an account of events), problem–solution, or point-by-point (an explanation or argument).",
        "**If time runs short:** skip a less important example, not your conclusion. Plan which section can be shortened.",
      ],
    },
    {
      type: "trap",
      messages: ["With one minute left of a three-minute talk, a speaker still has three points, so they speed up and stop mid-point."],
      question: {
        kind: "mcq",
        id: "organising-talk.time",
        question: "What should they have done?",
        options: [
          { text: "Planned a section to cut and kept time for a clear ending", correct: true, feedback: "Yes. A talk should always land its ending." },
          { text: "Spoken even faster", feedback: "Listeners would lose track." },
          { text: "Asked for more time", feedback: "Plan within the limit." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Organise a 2-minute explanation of how to make a simple paper boat for younger pupils.",
      steps: [
        "Opening: what we're making and why it's fun.",
        "Sequence: steps in order, each signposted (First… Next… Then…), with a demonstration.",
        "Ending: a recap and a final challenge (whose boat floats longest?).",
      ],
      answer: "\"Today we're making paper boats that really float. You'll need one sheet of paper. First, fold it in half. Next… Then… So: fold, fold, open, shape. Now let's see whose boat floats the longest!\"",
    },
    {
      type: "explain-it",
      id: "organising-talk.teach",
      prompt: "Teach it: why does a talk need a clearer structure than a written text, and how can you give it one?",
      modelAnswer:
        "Listeners can't reread or skim back, so they rely on the speaker to make the structure clear. Open by previewing what you'll cover, follow a logical order with the big picture first, and use verbal signposts and recaps to show where you are. Use examples to make ideas concrete, and plan your timing so you always reach a clear ending.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "organising-talk.exam-sort",
          question: "What is each phrase doing in a talk?",
          columns: ["Preview", "Signpost", "Recap"],
          rows: [
            { label: "\"I'll cover three things today.\"", answer: [0] },
            { label: "\"So far, we've seen why it matters.\"", answer: [2] },
            { label: "\"Moving on to the second point…\"", answer: [1] },
          ],
          explanation: "Spoken structure tools.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "organising-talk.exam-tap",
          question: "Tap the recap.",
          text: "Next, we'll look at costs. [So far, we've covered the benefits.]",
          explanation: "It summarises what's been said.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "organising-talk.exam-short",
          question: "Give two techniques that help listeners follow a spoken explanation. [2]",
          modelAnswer: "Verbal signposts (first, next, finally) that show where the speaker is.\nPreviews or recaps that tell listeners what's coming or what's been covered.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Recap", meaning: "A brief summary of what has been said so far." }],
      points: [
        "Preview → logical sequence → recap → ending.",
        "Big picture first, then detail.",
        "Signposts: first, next, so far, finally.",
        "Examples make ideas concrete.",
        "Plan what to cut if time runs short.",
      ],
      mistakes: ["Don't run out of time before your ending."],
      examTips: ["A clearly signposted talk sounds confident and controlled."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "organising-talk.p-recap",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a recap in a talk?",
      "options": [
        {
          "text": "The title slide",
          "feedback": "No."
        },
        {
          "text": "The opening joke",
          "feedback": "No."
        },
        {
          "text": "A brief summary of what's been said so far",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A question from the audience",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "organising-talk.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "With one minute left and two points to go, what should a speaker do?",
      "options": [
        {
          "text": "Cut the less important point and deliver a clear ending",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Ignore the time limit",
          "feedback": "Respect the limit."
        },
        {
          "text": "Stop mid-point",
          "feedback": "No ending."
        },
        {
          "text": "Speak twice as fast",
          "feedback": "Listeners would get lost."
        }
      ]
    },
    {
      "id": "organising-talk.p-tap-preview",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the preview.",
      "text": "Good morning. [Today I'll cover three things]: the problem, the plan and the cost.",
      "explanation": "It tells listeners what's coming.",
      "form": "tap"
    },
    {
      "id": "organising-talk.p-sort-tools",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "What is each phrase doing?",
      "columns": [
        "Preview",
        "Signpost",
        "Recap"
      ],
      "rows": [
        {
          "label": "\"I'll talk about two things.\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"Moving on to the cost…\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"So far, we've seen why it matters.\"",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Spoken structure tools.",
      "form": "table"
    },
    {
      "id": "organising-talk.p-short-listeners",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why does a spoken explanation need clearer structure than a written one? [2]",
      "modelAnswer": "Listeners can't reread or skim back.\nThey rely on signposts and recaps to follow where the speaker is.",
      "form": "short"
    },
    {
      "id": "organising-talk.p-write-opening",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write the opening (2–3 sentences) of a talk explaining how to look after a pet fish, with a preview. [3]",
      "modelAnswer": "Opens with a hook or a friendly greeting.\nStates the topic of the talk clearly.\nPreviews the main points in the order they will come.",
      "form": "writing"
    },
    {
      "id": "organising-talk.p-st-talk",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "Read the talk's opening.\n\"Hi. Um, so, rules. Oh, and the aim is to score. Also there's a set-up bit. Anyway.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "organising-talk.p-st-talk-1",
          "question": "What is the main problem?",
          "options": [
            {
              "text": "It's too formal",
              "feedback": "The opposite."
            },
            {
              "text": "It's too long",
              "feedback": "It's disorganised, not long."
            },
            {
              "text": "There's no clear order or preview",
              "correct": true,
              "feedback": "Yes. The aim and set-up are jumbled."
            },
            {
              "text": "It has too many signposts",
              "feedback": "It has none."
            }
          ]
        },
        {
          "kind": "grid",
          "id": "organising-talk.p-st-talk-2",
          "question": "Put these in a clearer order.",
          "columns": [
            "First",
            "Second",
            "Third"
          ],
          "rows": [
            {
              "label": "The aim of the game",
              "answer": [
                0
              ]
            },
            {
              "label": "How to set up",
              "answer": [
                1
              ]
            },
            {
              "label": "The rules of play",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Big picture first.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "organising-talk.p-st-talk-3",
          "question": "Rewrite the first sentence as a clear preview. [1]",
          "modelAnswer": "E.g. \"Today I'll explain the aim of the game, how to set it up and how to play.\"",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
