import type { Topic } from "../../schema";

export const sustainingViewpoint: Topic = {
  id: "sustaining-viewpoint",
  title: "Sustaining a viewpoint",
  summary: "Keeping a viewpoint convincing across a whole piece: a clear line of argument, every paragraph earning its place, controlled tone, answering objections without losing direction, and an ending that confirms the position.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["An essay argues strongly for a four-day school week for three paragraphs, then spends the next two listing problems with it, and ends: \"So it's hard to say.\""],
      question: {
        kind: "mcq",
        id: "sustaining-viewpoint.hook",
        question: "What went wrong?",
        options: [
          { text: "The viewpoint wasn't sustained: the counter-arguments took over and the ending abandoned the position", correct: true, feedback: "Yes. Acknowledge the other side, but keep your line of argument." },
          { text: "It was too long", feedback: "Length isn't the issue." },
          { text: "Counter-arguments are never allowed", feedback: "They're good, when answered." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**A line of argument:** state your position early, then make sure every paragraph moves it forward. Ask: how does this paragraph support my view?",
        "**Handle objections with control:** concede briefly, then rebut: *Critics argue that…; however, this overlooks…*. The rebuttal must be at least as strong as the concession.",
        "**Consistent tone:** if you begin measured and reasonable, don't lurch into sarcasm.",
      ],
    },
    {
      type: "name-it",
      term: "Sustained viewpoint",
      statement: "A sustained viewpoint holds a clear position from opening to conclusion: every paragraph advances the line of argument, counter-arguments are acknowledged and rebutted, the tone stays consistent, and the ending confirms and strengthens the position rather than retreating from it.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "sustaining-viewpoint.rebut",
        question: "Which handles an objection while sustaining the viewpoint?",
        options: [
          { text: "\"Some say a four-day week means less learning; in fact, longer, focused days can cover the same content.\"", correct: true, feedback: "Yes. Concede briefly, rebut firmly." },
          { text: "\"Some say a four-day week means less learning, and they're probably right.\"", feedback: "That abandons the position." },
          { text: "\"Nobody could possibly disagree.\"", feedback: "Dismissive and unconvincing." },
          { text: "\"I'm not sure any more.\"", feedback: "The view collapses." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Discursive vs argumentative:** a *discursive* task asks you to explore both sides and may end balanced, but the conclusion should still reach a clear judgement. An *argumentative* task wants one side, sustained.",
        "**Check your draft:** write your position in one sentence; then label each paragraph with how it supports that sentence.",
      ],
    },
    {
      type: "trap",
      messages: ["A student believes a balanced essay means ending with \"There are good points on both sides.\""],
      question: {
        kind: "mcq",
        id: "sustaining-viewpoint.balanced",
        question: "What's a stronger ending for a discursive essay?",
        options: [
          { text: "A reasoned judgement that weighs both sides and decides which is stronger, or under what conditions", correct: true, feedback: "Yes. Balance means weighing, not refusing to decide." },
          { text: "Repeating every point", feedback: "That's not a judgement." },
          { text: "Introducing a new topic", feedback: "No." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write a conclusion that sustains this view: \"Schools should teach cooking as a core subject.\"",
      steps: [
        "Restate the position confidently, not word for word.",
        "Draw the main reasons together.",
        "End with impact: a vision or call to action.",
      ],
      answer: "Cooking is not a luxury; it is a life skill as vital as reading a timetable or managing money. If schools teach every student to cook, they will send out adults who are healthier, more independent and less wasteful. It is time cooking took its place on the timetable.",
    },
    {
      type: "explain-it",
      id: "sustaining-viewpoint.teach",
      prompt: "Teach it: how do you sustain a viewpoint through a whole piece of argument writing?",
      modelAnswer:
        "State your position clearly near the start and make sure every paragraph advances it. Acknowledge counter-arguments briefly and rebut them firmly, so they strengthen rather than undermine your case. Keep the tone consistent, and end with a conclusion that confirms your view and leaves an impact. Even a discursive essay should reach a clear, reasoned judgement.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "sustaining-viewpoint.exam-sort",
          question: "Does each sentence sustain or undermine the viewpoint (for a later school start)?",
          columns: ["Sustains", "Undermines"],
          rows: [
            { label: "\"Admittedly, buses would need rescheduling; however, this is a small price for rested students.\"", answer: [0] },
            { label: "\"Actually, maybe early starts are better after all.\"", answer: [1] },
            { label: "\"Above all, sleep is the foundation of learning.\"", answer: [0] },
          ],
          explanation: "Concede and rebut; don't retreat.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "sustaining-viewpoint.exam-tap",
          question: "Tap the phrase that begins the rebuttal.",
          text: "Critics argue that uniforms cost too much; [however, this overlooks] the cost of keeping up with fashion.",
          explanation: "It turns from the objection to the counter.",
        },
        {
          format: "writing",
          kind: "written",
          id: "sustaining-viewpoint.exam-write",
          question: "Write a paragraph (5–6 sentences) arguing that young people should learn first aid. Include and rebut one counter-argument. [5]",
          modelAnswer: "States a clear position.\nSupports it with a reason and evidence.\nAcknowledges a counter-argument.\nRebuts it convincingly.\nKeeps a consistent tone and ends confirming the view.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Rebuttal", meaning: "An answer that counters an opposing argument." },
        { term: "Discursive writing", meaning: "Writing that explores several sides before reaching a judgement." },
      ],
      points: [
        "Clear position early; every paragraph advances it.",
        "Concede briefly, rebut firmly.",
        "Consistent tone.",
        "End by confirming the view; even balanced essays judge.",
      ],
      mistakes: ["Don't let counter-arguments take over.", "Don't end with \"it's hard to say\"."],
      examTips: ["IGCSE argumentative and discursive tasks reward a sustained, controlled line of argument."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "sustaining-viewpoint.p-rebut",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a rebuttal?",
      "options": [
        {
          "text": "An answer that counters an opposing argument",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A summary",
          "feedback": "No."
        },
        {
          "text": "A title",
          "feedback": "No."
        },
        {
          "text": "A question",
          "feedback": "Not necessarily."
        }
      ]
    },
    {
      "id": "sustaining-viewpoint.p-discursive",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How should a discursive essay end?",
      "options": [
        {
          "text": "With a new argument",
          "feedback": "No."
        },
        {
          "text": "By repeating everything",
          "feedback": "No."
        },
        {
          "text": "\"It's hard to say.\"",
          "feedback": "Too weak."
        },
        {
          "text": "With a reasoned judgement after weighing both sides",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "sustaining-viewpoint.p-tap-rebut",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the phrase that begins the rebuttal.",
      "text": "Some say cooking lessons waste time; [in fact, they save] money and improve health.",
      "explanation": "It turns to counter the objection.",
      "form": "tap"
    },
    {
      "id": "sustaining-viewpoint.p-sort-sustain",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Sustains or undermines the viewpoint (for a later school start)?",
      "columns": [
        "Sustains",
        "Undermines"
      ],
      "rows": [
        {
          "label": "\"Admittedly, buses would need changing; however, rested students matter more.\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"Actually, early starts might be better.\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"Above all, sleep underpins learning.\"",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Concede and rebut; don't retreat.",
      "form": "table"
    },
    {
      "id": "sustaining-viewpoint.p-fix-rebut",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Add a rebuttal after the semicolon: \"Some say uniforms are expensive;\" (begin with *however*)",
      "fields": [
        {
          "answers": [
            "Some say uniforms are expensive; however, they are cheaper than keeping up with fashion.",
            "Some say uniforms are expensive; however, they save money in the long run.",
            "Some say uniforms are expensive; however, they cost less than fashionable clothes.",
            "Some say uniforms are expensive; however, they save families money over time."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Concede, then counter.",
      "form": "fix"
    },
    {
      "id": "sustaining-viewpoint.p-short-sustain",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two ways to keep a viewpoint sustained through an argument. [2]",
      "modelAnswer": "Make every paragraph advance the line of argument.\nAcknowledge counter-arguments but rebut them firmly.",
      "form": "short"
    },
    {
      "id": "sustaining-viewpoint.p-st-essay",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Read the essay's last paragraph.\n\"Uniforms have good points and bad points. It's hard to say. Anyway, that's my essay.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "sustaining-viewpoint.p-st-essay-1",
          "question": "What is the main weakness?",
          "options": [
            {
              "text": "Spelling errors",
              "feedback": "None."
            },
            {
              "text": "Too formal",
              "feedback": "It's too casual."
            },
            {
              "text": "No reasoned judgement and a weak ending",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Too many statistics",
              "feedback": "There are none."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "sustaining-viewpoint.p-st-essay-2",
          "question": "Tap the phrase that abandons the argument.",
          "text": "Uniforms have good points and bad points. [It's hard to say].",
          "explanation": "It refuses to judge.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "sustaining-viewpoint.p-st-essay-3",
          "question": "Write a stronger final sentence. [1]",
          "modelAnswer": "A clear, reasoned judgement, e.g. \"On balance, uniforms do more good than harm because they reduce pressure on families.\"",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
