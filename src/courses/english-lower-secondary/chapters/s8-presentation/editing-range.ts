import type { Topic } from "../../schema";

export const editingRange: Topic = {
  id: "editing-range",
  title: "Editing a range of texts",
  summary: "Editing with the form in mind: what to check in narratives (pace, viewpoint, endings), arguments (logic, evidence, counter-argument), and functional texts (clarity, layout, register), plus cutting to a word limit and editing someone else's work.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A student edits a persuasive letter by adding more description of the weather and a dramatic cliffhanger ending."],
      question: {
        kind: "mcq",
        id: "editing-range.hook",
        question: "What's gone wrong in the editing?",
        options: [
          { text: "They edited it like a story: a persuasive letter needs stronger arguments and evidence, not cliffhangers", correct: true, feedback: "Yes. Edit against the form's purpose." },
          { text: "Nothing: description always helps", feedback: "Not in every form." },
          { text: "Letters can't be edited", feedback: "All writing benefits from editing." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Narrative:** Does the opening hook? Is the pace right (slow down key moments, cut dull ones)? Is the viewpoint consistent? Does the ending satisfy?",
        "**Argument:** Is the position clear? Does each point have evidence? Is there a counter-argument? Is the order logical, building to the strongest point?",
        "**Functional texts** (instructions, reports, leaflets): Is it clear and accurate? Is the layout helpful? Is the register right for the reader?",
      ],
    },
    {
      type: "name-it",
      term: "Form-aware editing",
      statement: "Form-aware editing means revising against what a particular form needs: hook, pace, viewpoint and ending in narrative; position, evidence, counter-argument and logic in argument; clarity, layout and register in functional texts. Then proofread for accuracy and check the word limit.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "editing-range.argument",
        question: "Editing an argument essay, which question matters most?",
        options: [
          { text: "Is every main point supported by evidence?", correct: true, feedback: "Yes. Unsupported points weaken an argument." },
          { text: "Is there a plot twist?", feedback: "That's for stories." },
          { text: "Is every sentence the same length?", feedback: "Variety is better." },
          { text: "Is the font pretty?", feedback: "Not the priority." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Cutting to a word limit:** remove repetition, filler (*really, very, basically, in my opinion I think*), and the weakest example; combine sentences.",
        "**Editing someone else's work:** be specific and kind: point to the line, say what isn't working and why, and suggest a fix. Respect their voice; don't rewrite it as yours.",
      ],
    },
    {
      type: "trap",
      messages: ["Asked to cut a 300-word piece to 200 words, a student deletes the final paragraph, which contained the conclusion."],
      question: {
        kind: "mcq",
        id: "editing-range.cut",
        question: "What's a better approach?",
        options: [
          { text: "Trim throughout (repetition, filler, weaker examples) and keep the structure, including the conclusion", correct: true, feedback: "Yes. Cutting shouldn't remove essential parts." },
          { text: "Delete the opening instead", feedback: "That removes the hook." },
          { text: "Use smaller words", feedback: "Word count, not letter count, matters." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Edit for concision and argument: \"I personally think that, in my opinion, homework is basically really bad, and it is bad because it is bad for sleep.\"",
      steps: [
        "Cut filler and repetition: I personally think, in my opinion, basically, really.",
        "Replace the circular reason (bad because it's bad) with a clear one.",
        "Make the claim precise.",
      ],
      answer: "Too much homework harms students because it cuts into the sleep they need.",
    },
    {
      type: "explain-it",
      id: "editing-range.teach",
      prompt: "Teach it: how should editing a story differ from editing an argument?",
      modelAnswer:
        "When editing a story, check the opening hook, the pace of key moments, the consistency of the viewpoint and whether the ending satisfies. When editing an argument, check that the position is clear, each point is supported by evidence, a counter-argument is answered, and the points build logically. Both then need proofreading for spelling, punctuation and grammar, and checking against any word limit.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "editing-range.exam-sort",
          question: "Which form is each editing question most important for?",
          columns: ["Narrative", "Argument", "Instructions"],
          rows: [
            { label: "Are the steps in the right order and easy to follow?", answer: [2] },
            { label: "Is there a counter-argument?", answer: [1] },
            { label: "Is the climax paced for tension?", answer: [0] },
          ],
          explanation: "Edit against the form's purpose.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "editing-range.exam-fix",
          question: "Cut the filler: \"I basically think that the plan is really very good.\"",
          fields: [{ answers: ["I think that the plan is good.", "I think the plan is good.", "The plan is good.", "I think the plan is excellent.", "The plan is excellent.", "I think that the plan is excellent.", "I think the plan is strong.", "The plan is strong."], format: "sentence" }],
          explanation: "Basically, really and very add nothing.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "editing-range.exam-tap",
          question: "Tap the two filler words to cut.",
          text: "The results were [basically] clear, and the team was [really] pleased.",
          explanation: "Basically and really add no meaning here.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Filler", meaning: "Words that add length but no meaning (basically, really, very)." }],
      points: [
        "Narrative: hook, pace, viewpoint, ending.",
        "Argument: position, evidence, counter-argument, logic.",
        "Functional: clarity, layout, register.",
        "Cutting: trim filler and repetition throughout; keep the structure.",
        "Peer editing: specific, kind, respect their voice.",
      ],
      mistakes: ["Don't edit every form the same way.", "Don't cut a conclusion to meet a word limit."],
      examTips: ["Leave time to edit: it's where good writing becomes strong writing."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "editing-range.p-argument",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Editing an argument, which question matters most?",
      "options": [
        {
          "text": "Is each point supported by evidence?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Is there a twist?",
          "feedback": "That's for stories."
        },
        {
          "text": "Are all sentences equal length?",
          "feedback": "Variety is better."
        },
        {
          "text": "Is the font fun?",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "editing-range.p-cut",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Cutting a 300-word piece to 200 words, what should you keep?",
      "options": [
        {
          "text": "The structure, including the conclusion; trim filler and repetition throughout",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "All the filler words",
          "feedback": "Cut those first."
        },
        {
          "text": "Every example",
          "feedback": "Weaker examples can go."
        },
        {
          "text": "Only the first 200 words",
          "feedback": "That cuts the conclusion."
        }
      ]
    },
    {
      "id": "editing-range.p-tap-filler",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two filler words to cut.",
      "text": "The plan is [basically] good and [really] cheap.",
      "explanation": "They add no meaning.",
      "form": "tap"
    },
    {
      "id": "editing-range.p-sort-form",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which form is each editing question most important for?",
      "columns": [
        "Narrative",
        "Argument",
        "Instructions"
      ],
      "rows": [
        {
          "label": "Are the steps in order?",
          "answer": [
            2
          ]
        },
        {
          "label": "Is the ending satisfying?",
          "answer": [
            0
          ]
        },
        {
          "label": "Is there a counter-argument?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Edit against the form.",
      "form": "table"
    },
    {
      "id": "editing-range.p-fix-filler",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Cut the filler: \"I basically think it is really good.\"",
      "fields": [
        {
          "answers": [
            "I think it is good.",
            "It is good.",
            "I think it's good.",
            "It's good."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Basically and really add nothing.",
      "form": "fix"
    },
    {
      "id": "editing-range.p-fix-circular",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite without the circular reason: \"Litter is bad because it is bad.\"",
      "fields": [
        {
          "answers": [
            "Litter is bad because it harms wildlife.",
            "Litter is bad because it harms animals.",
            "Litter is bad because it pollutes the environment.",
            "Litter is harmful because it hurts wildlife.",
            "Litter is bad because it makes places dirty.",
            "Litter is bad because it harms the environment."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Give a real reason.",
      "form": "fix"
    },
    {
      "id": "editing-range.p-short-story-arg",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three things to check when editing a story that you wouldn't check in an argument. [3]",
      "modelAnswer": "Whether the opening hooks the reader.\nWhether the pace and viewpoint are controlled.\nWhether the ending is satisfying.",
      "form": "short"
    },
    {
      "id": "editing-range.p-write-edit",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Edit this paragraph for an argument and explain two changes: \"I think phones are bad. Phones are bad because they are bad for you. Everyone knows this. Also, they cost a lot.\" [5]",
      "modelAnswer": "Removes the circular reasoning and gives a real reason.\nQualifies the generalisation (\"Everyone knows\").\nAdds or suggests evidence.\nImproves links between points (replacing \"Also\").\nExplains two changes and why they help.",
      "form": "writing"
    },
    {
      "id": "editing-range.p-st-wordlimit",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the draft (40 words; limit 25).\n\"I personally think that, in my opinion, school trips are really very important because they basically help students learn and they also really help students make friends, which is very important.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "editing-range.p-st-wordlimit-1",
          "question": "Cut or keep?",
          "columns": [
            "Cut",
            "Keep"
          ],
          "rows": [
            {
              "label": "I personally think that, in my opinion",
              "answer": [
                0
              ]
            },
            {
              "label": "help students learn",
              "answer": [
                1
              ]
            },
            {
              "label": "make friends",
              "answer": [
                1
              ]
            },
            {
              "label": "which is very important",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Cut filler and repetition; keep points.",
          "marks": 4
        },
        {
          "kind": "mcq",
          "id": "editing-range.p-st-wordlimit-2",
          "question": "Which revision is best?",
          "options": [
            {
              "text": "\"Trips are really very good.\"",
              "feedback": "Vague."
            },
            {
              "text": "\"In my opinion, I think trips are good.\"",
              "feedback": "Filler kept."
            },
            {
              "text": "\"School trips.\"",
              "feedback": "Points lost."
            },
            {
              "text": "\"School trips matter because they help students learn and make friends.\"",
              "correct": true,
              "feedback": "Yes. Concise, all points kept."
            }
          ]
        },
        {
          "kind": "written",
          "id": "editing-range.p-st-wordlimit-3",
          "question": "Explain one principle you used to cut the word count. [1]",
          "modelAnswer": "E.g. removing filler and repetition while keeping every main point.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
