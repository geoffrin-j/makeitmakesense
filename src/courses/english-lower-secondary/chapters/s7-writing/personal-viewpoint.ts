import type { Topic } from "../../schema";

export const personalViewpoint: Topic = {
  id: "personal-viewpoint",
  title: "Expressing a personal viewpoint",
  summary: "Writing opinion pieces (blogs, reviews, comment articles): stating a clear view, supporting it with reasons, evidence and personal experience, dealing with the other side, and finishing strongly.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"I think homework is bad.\"\n(b) \"After two hours of homework last night, I had no time to read, play or sleep properly. Homework, in its current form, is doing more harm than good.\""],
      question: {
        kind: "mcq",
        id: "personal-viewpoint.hook",
        question: "Why is (b) more convincing?",
        options: [
          { text: "It gives a clear, precise view backed by personal experience", correct: true, feedback: "Yes. A viewpoint needs reasons and evidence, not just \"I think\"." },
          { text: "It's longer", feedback: "Length helps only if it adds support." },
          { text: "It uses I", feedback: "Both use I." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**State your view clearly and early.** A precise view (*homework, in its current form, does more harm than good*) is stronger than an extreme one (*homework should be banned forever*).",
        "**Support each point** with a reason and evidence: personal experience, an example, a fact or statistic, or an expert's view.",
      ],
    },
    {
      type: "name-it",
      term: "Personal viewpoint",
      statement: "A personal viewpoint piece states and develops the writer's own opinion. It needs a clear, precise position, points supported by reasons and evidence (including personal experience), acknowledgement of the other side (a counter-argument), and a strong conclusion.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "personal-viewpoint.counter",
        question: "Which sentence deals with the other side well?",
        options: [
          { text: "Some argue homework builds discipline, and it can; however, the same discipline grows from sport, music and reading.", correct: true, feedback: "Yes. It concedes a point, then counters it." },
          { text: "People who like homework are wrong.", feedback: "Dismissive, with no reason." },
          { text: "Homework is bad.", feedback: "Doesn't address the other side." },
          { text: "Everyone hates homework.", feedback: "A generalisation." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Structure:** an opening that hooks and states your view → 2–3 supported points → a counter-argument and your reply → a conclusion that sums up and leaves an impact (a challenge, a question, a vision).",
        "**Tone:** confident but reasonable. Sarcasm and exaggeration can entertain in a blog, but too much loses the reader's trust.",
      ],
    },
    {
      type: "trap",
      messages: ["A student argues against a new school rule, then in the final paragraph writes: \"But actually it's probably a good idea.\""],
      question: {
        kind: "mcq",
        id: "personal-viewpoint.consistent",
        question: "What's the problem?",
        options: [
          { text: "The viewpoint isn't consistent: the ending undermines the whole argument", correct: true, feedback: "Yes. Acknowledge the other side earlier, but keep your own position clear to the end." },
          { text: "Nothing: balance is good", feedback: "Balance means considering both sides, not switching sides at the end." },
          { text: "It's too short", feedback: "The problem is consistency." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write an opening paragraph for a blog post: \"Should schools ban mobile phones?\" (View: phones should be allowed at break, not in lessons.)",
      steps: [
        "Hook with a vivid image or question.",
        "State a precise view, not an extreme one.",
        "Hint at the reasons to come.",
      ],
      answer: "Picture a lunchtime where nobody looks up. Now picture one where nobody can call home in an emergency. Neither is right. Phones don't belong in lessons, but banning them completely ignores how much they help students stay safe and organised.",
    },
    {
      type: "explain-it",
      id: "personal-viewpoint.teach",
      prompt: "Teach it: how do you write a convincing opinion piece?",
      modelAnswer:
        "State a clear and precise view early on. Support each point with a reason and evidence, such as personal experience, examples or facts. Acknowledge the other side with a counter-argument and reply to it, which makes you sound fair. Keep a confident but reasonable tone, stay consistent, and end with a strong conclusion that leaves an impression.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "personal-viewpoint.exam-sort",
          question: "Which part of an opinion piece is each sentence?",
          columns: ["View", "Evidence", "Counter-argument", "Conclusion"],
          rows: [
            { label: "Admittedly, uniforms can be expensive.", answer: [2] },
            { label: "School uniforms should stay.", answer: [0] },
            { label: "In a survey at my school, 70% of students said uniforms reduced teasing.", answer: [1] },
            { label: "So, before we throw out the blazer, think about what it protects.", answer: [3] },
          ],
          explanation: "A full piece needs all four.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "personal-viewpoint.exam-tap",
          question: "Tap the word that introduces the writer's reply to the counter-argument.",
          text: "Some say phones distract students; [however], phones can also support learning.",
          explanation: "However turns from the counter-argument to the writer's reply.",
        },
        {
          format: "writing",
          kind: "written",
          id: "personal-viewpoint.exam-write",
          question: "Write a paragraph (5–6 sentences) giving your view on whether young people should do volunteer work. Include a counter-argument. [5]",
          modelAnswer: "States a clear, precise view.\nSupports it with a reason.\nGives evidence such as an example or personal experience.\nIncludes a counter-argument and replies to it.\nUses a confident, reasonable tone with linked sentences.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Counter-argument", meaning: "A point from the other side, acknowledged and then answered." }],
      points: [
        "Clear, precise view early.",
        "Support points: reason + evidence (experience, example, fact).",
        "Concede and counter: Admittedly…; however…",
        "Consistent view; strong ending.",
      ],
      mistakes: ["Don't switch sides at the end.", "Don't just write \"I think\" without reasons."],
      examTips: ["A precise, moderate view is easier to defend than an extreme one."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "personal-viewpoint.p-precise",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which viewpoint is easiest to defend?",
      "options": [
        {
          "text": "Phones are a thing.",
          "feedback": "Not a view."
        },
        {
          "text": "Phones are evil and should never exist.",
          "feedback": "Too extreme."
        },
        {
          "text": "I don't know.",
          "feedback": "No position."
        },
        {
          "text": "Phones should be banned in lessons but allowed at break.",
          "correct": true,
          "feedback": "Yes. Precise and moderate."
        }
      ]
    },
    {
      "id": "personal-viewpoint.p-tap-concede",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that introduces a concession.",
      "text": "[Admittedly], uniforms cost money, but they reduce pressure to wear brands.",
      "explanation": "Admittedly concedes a point.",
      "form": "tap"
    },
    {
      "id": "personal-viewpoint.p-sort-parts",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of an opinion piece?",
      "columns": [
        "View",
        "Evidence",
        "Counter-argument"
      ],
      "rows": [
        {
          "label": "Some people argue that zoos protect endangered species.",
          "answer": [
            2
          ]
        },
        {
          "label": "Zoos should change, not close.",
          "answer": [
            0
          ]
        },
        {
          "label": "Many zoos now run breeding programmes for rare animals.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "An opinion piece needs all three.",
      "form": "table"
    },
    {
      "id": "personal-viewpoint.p-fix-counter",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Add *however* correctly: \"Some say homework helps. It can cause stress.\"",
      "fields": [
        {
          "answers": [
            "Some say homework helps; however, it can cause stress.",
            "Some say homework helps. However, it can cause stress."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "However needs a semicolon or full stop before it and a comma after.",
      "form": "fix"
    },
    {
      "id": "personal-viewpoint.p-short-convince",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two ways to make an opinion piece more convincing. [2]",
      "modelAnswer": "Support each point with evidence, such as an example, fact or personal experience.\nAcknowledge and answer a counter-argument, which makes the writer sound fair.",
      "form": "short"
    },
    {
      "id": "personal-viewpoint.p-write-opinion",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a paragraph (5 sentences) giving your view on whether teenagers should have part-time jobs. Include a counter-argument. [4]",
      "modelAnswer": "States a clear, precise view.\nSupports it with a reason and evidence.\nIncludes a counter-argument and replies to it.\nUses a confident, reasonable tone.",
      "form": "writing"
    },
    {
      "id": "personal-viewpoint.p-st-opinion",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the student's paragraph.\n\"I think school should start later. Teenagers are tired. That's it really.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "personal-viewpoint.p-st-opinion-1",
          "question": "Is each feature present?",
          "columns": [
            "Present",
            "Missing"
          ],
          "rows": [
            {
              "label": "A view",
              "answer": [
                0
              ]
            },
            {
              "label": "Evidence",
              "answer": [
                1
              ]
            },
            {
              "label": "A counter-argument",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "The paragraph needs development.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "personal-viewpoint.p-st-opinion-2",
          "question": "Which sentence would add the best evidence?",
          "options": [
            {
              "text": "Studies of sleep suggest teenagers' body clocks make them sleepy later at night.",
              "correct": true,
              "feedback": "Yes. It supports the view with research."
            },
            {
              "text": "Everyone agrees.",
              "feedback": "A generalisation."
            },
            {
              "text": "I hate mornings.",
              "feedback": "Personal, but weak."
            },
            {
              "text": "School is boring.",
              "feedback": "Off the point."
            }
          ]
        },
        {
          "kind": "written",
          "id": "personal-viewpoint.p-st-opinion-3",
          "question": "Rewrite the last sentence as a stronger conclusion. [2]",
          "modelAnswer": "Sums up the view clearly.\nEnds with impact, e.g. a call to action or a vision: \"A later start could give us students who are awake, healthy and ready to learn.\"",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
