import type { Topic } from "../../schema";

export const organisingClarity: Topic = {
  id: "organising-clarity",
  title: "Organising for clarity",
  summary: "Organising non-fiction so readers follow it easily: an introduction that sets up the whole, logical paragraph order, signposting, grouping related points, and a conclusion that does more than repeat.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["An article about school lunches jumps from cost, to vegetables, back to cost, then to queues, then vegetables again."],
      question: {
        kind: "mcq",
        id: "organising-clarity.hook",
        question: "What would make it clearer?",
        options: [
          { text: "Grouping related points into one paragraph each, in a logical order", correct: true, feedback: "Yes. One idea per paragraph, in an order that builds." },
          { text: "Making it longer", feedback: "Length won't fix disorder." },
          { text: "Adding more topics", feedback: "That would make it more confusing." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Introduction:** hook the reader, state the topic or view, and hint at what's coming.",
        "**Order:** choose a logic: most to least important (or build to the strongest), chronological, problem → solution, or for → against → conclusion.",
        "**Signposting:** topic sentences and connectives guide the reader: *The most serious problem, however, is…*",
      ],
    },
    {
      type: "name-it",
      term: "Logical organisation",
      statement: "Clear non-fiction groups related points into paragraphs, orders them by a logic that suits the purpose (importance, time, problem–solution, argument), signposts the route with topic sentences and connectives, and ends with a conclusion that draws ideas together and adds a final thought.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "organising-clarity.order",
        question: "In a persuasive article, where should your strongest argument usually go?",
        options: [
          { text: "Last (or first), where it has the most impact", correct: true, feedback: "Yes. Readers remember beginnings and endings best." },
          { text: "Hidden in the middle", feedback: "It would lose impact." },
          { text: "Left out", feedback: "Use your best point." },
          { text: "In every paragraph", feedback: "That's repetition." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Conclusions that work:** draw the points together, then add something: a recommendation, a call to action, a look to the future or a return to the opening hook.",
        "**Avoid** *In conclusion, as I said before…* followed by a list of everything again.",
      ],
    },
    {
      type: "trap",
      messages: ["A report's conclusion introduces a completely new problem nobody had mentioned."],
      question: {
        kind: "mcq",
        id: "organising-clarity.new",
        question: "Why is that a problem?",
        options: [
          { text: "A conclusion should pull together what's been said, not open a new topic", correct: true, feedback: "Yes. New points belong in the body." },
          { text: "Conclusions should be one word", feedback: "No." },
          { text: "It isn't", feedback: "Readers will feel the text is unfinished." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Order these paragraph topics for an article arguing for more school trips: (a) cost concerns and how to solve them, (b) trips bring learning to life, (c) a hook about a memorable trip, (d) conclusion: a call to the head teacher, (e) trips build friendships.",
      steps: [
        "Start with the hook (c).",
        "Benefits next, building to the strongest: (e) then (b).",
        "Deal with the counter-argument (a), then conclude with the call to action (d).",
      ],
      answer: "c → e → b → a → d",
    },
    {
      type: "explain-it",
      id: "organising-clarity.teach",
      prompt: "Teach it: how do you organise a non-fiction text so it's clear?",
      modelAnswer:
        "Begin with an introduction that hooks the reader and sets out the topic. Group related points into one paragraph each and order them logically, for example building to the strongest argument or following time order. Use topic sentences and connectives to signpost the route, and finish with a conclusion that draws the ideas together and adds a final thought, without introducing new points.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "organising-clarity.exam-sort",
          question: "Which part of an article is each sentence?",
          columns: ["Introduction", "Body", "Conclusion"],
          rows: [
            { label: "Ever wondered where your old phone ends up?", answer: [0] },
            { label: "Firstly, old phones contain valuable metals that can be reused.", answer: [1] },
            { label: "So before you throw it away, think again: recycle it.", answer: [2] },
          ],
          explanation: "Hook, developed points, final call.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "organising-clarity.exam-tap",
          question: "Tap the signpost that tells the reader this is the key point.",
          text: "[The most important reason], however, is safety.",
          explanation: "It signals the main point.",
        },
        {
          format: "writing",
          kind: "written",
          id: "organising-clarity.exam-write",
          question: "Write a conclusion (3–4 sentences) for an article arguing that every town should have a library. [4]",
          modelAnswer: "Draws the main points together briefly.\nDoesn't introduce new arguments.\nAdds a final thought, call to action or look to the future.\nUses a confident, clear tone.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Signposting", meaning: "Words and sentences that show the reader where the text is going." }],
      points: [
        "Introduction: hook + topic + preview.",
        "One idea per paragraph; logical order.",
        "Strongest point first or last.",
        "Conclusion: draw together + final thought; no new points.",
      ],
      mistakes: ["Don't jump back and forth between topics.", "Don't just repeat everything in the conclusion."],
      examTips: ["Plan the paragraph order before you write."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "organising-clarity.p-conclusion",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What should a good conclusion do?",
      "options": [
        {
          "text": "Draw the points together and add a final thought",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Repeat every sentence",
          "feedback": "That's not concise."
        },
        {
          "text": "Stop mid-sentence",
          "feedback": "No."
        },
        {
          "text": "Introduce a new argument",
          "feedback": "New points belong in the body."
        }
      ]
    },
    {
      "id": "organising-clarity.p-order",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In a persuasive article, why might you place your strongest point last?",
      "options": [
        {
          "text": "Because the rules say so",
          "feedback": "It's a choice for effect."
        },
        {
          "text": "Because it's the least important",
          "feedback": "It's the most important."
        },
        {
          "text": "Readers remember endings, so it leaves the biggest impression",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To hide it",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "organising-clarity.p-tap-signpost",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the signpost that tells the reader the key argument is coming.",
      "text": "Cost matters, but [the most compelling reason] is safety.",
      "explanation": "It signals the main point.",
      "form": "tap"
    },
    {
      "id": "organising-clarity.p-sort-parts",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which part of an article?",
      "columns": [
        "Introduction",
        "Body",
        "Conclusion"
      ],
      "rows": [
        {
          "label": "\"Have you ever wondered where your rubbish goes?\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"Firstly, landfill sites release harmful gases.\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"So next time, think before you throw it away.\"",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Introduction, body, conclusion.",
      "form": "table"
    },
    {
      "id": "organising-clarity.p-short-signpost",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why do non-fiction writers use signposting? Give two reasons. [2]",
      "modelAnswer": "It shows the reader the structure and where the text is going.\nIt highlights which points matter most, making the text easier to follow.",
      "form": "short"
    },
    {
      "id": "organising-clarity.p-write-intro",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write an introduction (2–3 sentences) for an article arguing that every school should have a garden. [3]",
      "modelAnswer": "Opens with a hook.\nStates the writer's view or topic clearly.\nHints at what's coming.",
      "form": "writing"
    },
    {
      "id": "organising-clarity.p-st-plan",
      "kind": "case",
      "marks": 5,
      "level": "easy",
      "passage": "Read the plan for an article.\n\"1. Recycling saves energy. 2. In conclusion, recycle. 3. Hook: a mountain of rubbish. 4. Recycling creates jobs.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "organising-clarity.p-st-plan-1",
          "question": "What's wrong with the order?",
          "options": [
            {
              "text": "Point 4 is irrelevant",
              "feedback": "It's relevant."
            },
            {
              "text": "The hook and conclusion are in the wrong places",
              "correct": true,
              "feedback": "Yes. Hook first, conclusion last."
            },
            {
              "text": "Nothing",
              "feedback": "The order is muddled."
            },
            {
              "text": "It needs no hook",
              "feedback": "Hooks help."
            }
          ]
        },
        {
          "kind": "grid",
          "id": "organising-clarity.p-st-plan-2",
          "question": "Where should each go?",
          "columns": [
            "First",
            "Middle",
            "Last"
          ],
          "rows": [
            {
              "label": "Hook: a mountain of rubbish",
              "answer": [
                0
              ]
            },
            {
              "label": "Recycling saves energy",
              "answer": [
                1
              ]
            },
            {
              "label": "In conclusion, recycle",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Introduction, body, conclusion.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "organising-clarity.p-st-plan-3",
          "question": "What could make the conclusion stronger than \"recycle\"? [1]",
          "modelAnswer": "A final thought or call to action, e.g. a vision of a cleaner town or a specific step readers can take.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
