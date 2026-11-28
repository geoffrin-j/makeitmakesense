import type { Topic } from "../../schema";

export const evaluatingTalk: Topic = {
  id: "evaluating-talk",
  title: "Evaluating talk",
  summary: "Judging spoken language (your own, classmates' and public speakers'): content, organisation, language choices and delivery, using criteria and evidence, and setting yourself specific targets.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["After watching a famous speech, two students comment:\n(a) \"It was amazing.\"\n(b) \"The pauses before each repeated phrase made the audience lean in, though the ending felt rushed.\""],
      question: {
        kind: "mcq",
        id: "evaluating-talk.hook",
        question: "Which is an evaluation?",
        options: [
          { text: "(b): it judges specific features, with evidence, and notes a weakness", correct: true, feedback: "Yes. Evaluation explains how well something works, and why." },
          { text: "(a): it's positive", feedback: "It's a reaction, not an evaluation." },
          { text: "Both equally", feedback: "(a) gives no reasons." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Four areas to evaluate:** **content** (relevant? well developed? evidence?); **organisation** (clear structure, signposts, ending?); **language** (vocabulary, rhetorical devices, register?); **delivery** (voice, pace, pauses, eye contact, body language).",
        "**Use evidence:** quote a phrase or describe a moment: *When she paused before \"together\", the hall went silent.*",
      ],
    },
    {
      type: "name-it",
      term: "Evaluating talk",
      statement: "Evaluating talk means judging how effectively a speaker achieves their purpose, using criteria (content, organisation, language, delivery) and specific evidence from the talk, identifying strengths and weaknesses, and suggesting precise improvements or targets.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "evaluating-talk.target",
        question: "Which is the most useful target after your own talk?",
        options: [
          { text: "\"Pause for two seconds after each main point so it sinks in.\"", correct: true, feedback: "Yes. Specific, practical and measurable." },
          { text: "\"Be better.\"", feedback: "Too vague." },
          { text: "\"Talk more.\"", feedback: "Not specific." },
          { text: "\"Don't be nervous.\"", feedback: "Hard to act on; give a strategy instead." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Evaluating yourself:** record your talk, or ask a peer to note two strengths and one target against the criteria. Compare with your plan: did you keep to time and land the ending?",
        "**Evaluating public speakers:** consider audience and purpose: a technique that works at a rally might not suit a school assembly.",
      ],
    },
    {
      type: "trap",
      messages: ["A student evaluates a classmate's talk only on how confident they looked."],
      question: {
        kind: "mcq",
        id: "evaluating-talk.narrow",
        question: "What's missing?",
        options: [
          { text: "Content, organisation and language: delivery is only one of four areas", correct: true, feedback: "Yes. A confident speaker can still have weak content." },
          { text: "Nothing", feedback: "Confidence is only part of it." },
          { text: "Their outfit", feedback: "Not relevant." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Evaluate a talk: strong statistics and a clear three-part structure, but the speaker read from notes, rarely looked up and ran over time.",
      steps: [
        "Strengths: content (statistics) and organisation (three parts).",
        "Weaknesses: delivery (reading, little eye contact) and timing.",
        "Target: specific and practical.",
      ],
      answer: "The talk's content was convincing, with well-chosen statistics, and its three-part structure was easy to follow. However, reading from notes meant little eye contact, and it ran over time. Target: use cue cards with key words only, and rehearse with a timer.",
    },
    {
      type: "explain-it",
      id: "evaluating-talk.teach",
      prompt: "Teach it: how do you evaluate a spoken presentation well?",
      modelAnswer:
        "Judge it against clear criteria: content, organisation, language and delivery, keeping the speaker's purpose and audience in mind. Support each judgement with specific evidence from the talk, such as a phrase or a moment. Identify both strengths and weaknesses, and finish with a specific, practical target, such as pausing after each main point.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "evaluating-talk.exam-sort",
          question: "Which area does each comment evaluate?",
          columns: ["Content", "Organisation", "Language", "Delivery"],
          rows: [
            { label: "\"The rule of three made the ending memorable.\"", answer: [2] },
            { label: "\"Your eye contact drew everyone in.\"", answer: [3] },
            { label: "\"The examples were relevant and well researched.\"", answer: [0] },
            { label: "\"The signposts made it easy to follow.\"", answer: [1] },
          ],
          explanation: "Four areas of evaluation.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "evaluating-talk.exam-tap",
          question: "Tap the evidence that supports the judgement.",
          text: "The opening was powerful: [the speaker held up a broken bottle in silence].",
          explanation: "A specific moment from the talk supports the judgement.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "evaluating-talk.exam-short",
          question: "Evaluate a talk you have given or heard: one strength and one target, with a reason for each. [3]",
          modelAnswer: "Identifies a specific strength (content, organisation, language or delivery).\nGives a reason or evidence for the strength.\nGives a specific, practical target with a reason.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Evaluate", meaning: "Judge how effectively something works, with reasons and evidence." }],
      points: [
        "Criteria: content, organisation, language, delivery.",
        "Use evidence: a phrase or moment.",
        "Strengths and weaknesses.",
        "Targets: specific and practical.",
        "Consider audience and purpose.",
      ],
      mistakes: ["Don't judge on delivery alone.", "Don't give vague targets."],
      examTips: ["Self-evaluation makes your next talk better: record and review."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "evaluating-talk.p-criteria",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is one of the four areas for evaluating a talk?",
      "options": [
        {
          "text": "Delivery",
          "correct": true,
          "feedback": "Yes. Along with content, organisation and language."
        },
        {
          "text": "The room temperature",
          "feedback": "No."
        },
        {
          "text": "The length of the title",
          "feedback": "No."
        },
        {
          "text": "The speaker's shoes",
          "feedback": "Not relevant."
        }
      ]
    },
    {
      "id": "evaluating-talk.p-target",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is the most useful target after a talk?",
      "options": [
        {
          "text": "\"Don't be nervous.\"",
          "feedback": "Hard to act on."
        },
        {
          "text": "\"Be better.\"",
          "feedback": "Vague."
        },
        {
          "text": "\"Talk more.\"",
          "feedback": "Vague."
        },
        {
          "text": "\"Pause for two seconds after each main point.\"",
          "correct": true,
          "feedback": "Yes. Specific and practical."
        }
      ]
    },
    {
      "id": "evaluating-talk.p-sort-areas",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which area does each comment evaluate?",
      "columns": [
        "Content",
        "Language",
        "Delivery"
      ],
      "rows": [
        {
          "label": "\"Your statistics were well chosen.\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"Your eye contact drew us in.\"",
          "answer": [
            2
          ]
        },
        {
          "label": "\"The rhetorical question hooked us.\"",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Evaluation areas.",
      "form": "table"
    },
    {
      "id": "evaluating-talk.p-short-public",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why should you consider audience and purpose when evaluating a public speech? [2]",
      "modelAnswer": "A technique that works for one audience (e.g. a rally) may not suit another (e.g. an assembly).\nEffectiveness depends on whether the speech achieved its purpose with that audience.",
      "form": "short"
    },
    {
      "id": "evaluating-talk.p-write-eval",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write an evaluation (4–5 sentences) of a talk you've given or heard, covering two of the four areas, with evidence and a target. [5]",
      "modelAnswer": "Evaluates one area (content, organisation, language or delivery) with evidence.\nEvaluates a second area with evidence.\nIdentifies a strength.\nIdentifies a weakness.\nGives a specific, practical target.",
      "form": "writing"
    },
    {
      "id": "evaluating-talk.p-st-evaluate",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the notes on a talk.\n\"Strong facts. Clear three-part structure. Read from a script; little eye contact. Ran two minutes over.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "evaluating-talk.p-st-evaluate-1",
          "question": "Strength or weakness?",
          "columns": [
            "Strength",
            "Weakness"
          ],
          "rows": [
            {
              "label": "Strong facts",
              "answer": [
                0
              ]
            },
            {
              "label": "Clear structure",
              "answer": [
                0
              ]
            },
            {
              "label": "Little eye contact",
              "answer": [
                1
              ]
            },
            {
              "label": "Ran over time",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Balanced evaluation.",
          "marks": 4
        },
        {
          "kind": "mcq",
          "id": "evaluating-talk.p-st-evaluate-2",
          "question": "Which target addresses the delivery problem?",
          "options": [
            {
              "text": "\"Speak louder.\"",
              "feedback": "Not the main issue."
            },
            {
              "text": "\"Be more confident.\"",
              "feedback": "Vague."
            },
            {
              "text": "\"Use key-word cue cards and look up after each point.\"",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "\"Add more facts.\"",
              "feedback": "Content was already strong."
            }
          ]
        },
        {
          "kind": "written",
          "id": "evaluating-talk.p-st-evaluate-3",
          "question": "Write one target for the timing problem. [1]",
          "modelAnswer": "E.g. rehearse with a timer and plan which section to cut if running over.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
