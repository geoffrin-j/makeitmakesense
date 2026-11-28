import type { Topic } from "../../schema";

export const analysingCommunication: Topic = {
  id: "analysing-communication",
  title: "Analysing communication",
  summary: "Analysing how spoken communication works: speeches, interviews, debates and conversations; what speakers do with language, structure and delivery; how context and power shape talk; and writing an analysis of a spoken text.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["In a TV interview, a politician answers every question about rising prices by talking about new hospitals."],
      question: {
        kind: "mcq",
        id: "analysing-communication.hook",
        question: "What is the politician doing?",
        options: [
          { text: "Deflecting: avoiding the question by moving to a more favourable topic", correct: true, feedback: "Yes. Analysing communication means noticing strategies like this." },
          { text: "Answering directly", feedback: "The topic changes." },
          { text: "Misunderstanding the question", feedback: "It's a deliberate strategy." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**What to analyse in spoken texts:** **language** (register, rhetorical devices, vague or precise words), **structure** (how the talk is organised, turn-taking), **delivery** (pace, pause, emphasis, gesture), and **strategies** (deflecting, hedging, flattering, interrupting).",
        "**Context and power:** who controls the conversation? Interviewers ask, interviewees answer; a chairperson manages turns; people with status may interrupt more.",
      ],
    },
    {
      type: "name-it",
      term: "Analysing spoken language",
      statement: "Analysing spoken language means examining how speakers use language, structure, delivery and strategies (such as deflecting, hedging or interrupting) to achieve their purposes, and how context and power shape who speaks, how much and in what way.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "analysing-communication.hedge",
        question: "\"Well, I suppose, in some ways, it might perhaps be possible.\" What strategy is this?",
        options: [
          { text: "Hedging: avoiding a firm commitment", correct: true, feedback: "Yes. Qualifiers pile up so the speaker can't be pinned down." },
          { text: "A confident promise", feedback: "The opposite." },
          { text: "A rhetorical question", feedback: "No question here." },
          { text: "An interruption", feedback: "No." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Features of natural speech:** fillers (*um*), false starts, overlaps and interruptions. In analysis, these can show nerves, excitement or power.",
        "**Write it up:** *The interviewer's repeated interruptions (\"But you haven't answered—\") show her pressing for accountability, while the minister's shift to hospitals is a deflection that avoids admitting a problem.*",
      ],
    },
    {
      type: "trap",
      messages: ["A student says fillers like \"um\" and \"like\" always mean a speaker is bad at speaking."],
      question: {
        kind: "mcq",
        id: "analysing-communication.fillers",
        question: "Is that a fair analysis?",
        options: [
          { text: "No: fillers are normal in natural speech and can show thinking, nerves or informality; interpret them in context", correct: true, feedback: "Yes. Analyse, don't judge." },
          { text: "Yes, always", feedback: "They're a normal part of talk." },
          { text: "Fillers don't exist", feedback: "They do." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Analyse: in a class debate, Speaker A says \"With respect, the figures show otherwise\" calmly, while Speaker B repeatedly interrupts with \"That's rubbish!\"",
      steps: [
        "Speaker A: formal, polite register and appeal to evidence: builds credibility.",
        "Speaker B: interruptions and dismissive slang: tries to dominate but undermines credibility.",
        "Effect on audience: A is likely to seem more persuasive and in control.",
      ],
      answer: "Speaker A's calm, formal phrasing (\"With respect\") and appeal to evidence build credibility, while Speaker B's repeated interruptions and dismissive \"That's rubbish!\" attempt to dominate but make them seem less reasoned. The audience is likely to find A more persuasive despite B's volume.",
    },
    {
      type: "explain-it",
      id: "analysing-communication.teach",
      prompt: "Teach it: what should you look for when analysing a spoken text such as an interview or debate?",
      modelAnswer:
        "Look at the speakers' language (register, devices, vague or precise words), the structure of the talk and turn-taking, their delivery (pace, pause, emphasis), and their strategies, such as deflecting questions, hedging or interrupting. Consider the context and power relationships, such as who controls the conversation, and explain how each choice helps or hinders the speaker's purpose and affects the audience.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "analysing-communication.exam-sort",
          question: "Which strategy is shown?",
          columns: ["Deflecting", "Hedging", "Interrupting", "Flattering"],
          rows: [
            { label: "\"Before you finish—\"", answer: [2] },
            { label: "\"What a brilliant question; you're clearly an expert.\"", answer: [3] },
            { label: "\"It could possibly, in certain cases, perhaps happen.\"", answer: [1] },
            { label: "Asked about delays, answering about new trains", answer: [0] },
          ],
          explanation: "Spoken strategies.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "analysing-communication.exam-tap",
          question: "Tap the phrase that shows the interviewer pressing for an answer.",
          text: "MINISTER: Hospitals are improving. INTERVIEWER: [But you haven't answered my question about prices.]",
          explanation: "It challenges the deflection.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "analysing-communication.exam-short",
          question: "How can power affect a conversation? Give two examples. [2]",
          modelAnswer: "The more powerful speaker may control the topics and turn-taking, e.g. an interviewer choosing the questions.\nPowerful speakers may interrupt more or speak for longer, while others defer or wait to be invited.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Deflecting", meaning: "Avoiding a question by moving to another topic." },
        { term: "Hedging", meaning: "Using qualifiers to avoid committing to a claim." },
      ],
      points: [
        "Analyse language, structure, delivery and strategies.",
        "Strategies: deflecting, hedging, interrupting, flattering.",
        "Consider context and power: who controls the talk?",
        "Interpret features of natural speech in context.",
      ],
      mistakes: ["Don't judge fillers as simply \"bad speaking\"."],
      examTips: ["Analysing how speakers persuade or avoid helps in both reading and speaking tasks."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "analysing-communication.p-deflect",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Asked about prices, a politician talks about hospitals. This is:",
      "options": [
        {
          "text": "deflecting",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "flattering",
          "feedback": "No."
        },
        {
          "text": "answering directly",
          "feedback": "No."
        },
        {
          "text": "hedging",
          "feedback": "Not exactly."
        }
      ]
    },
    {
      "id": "analysing-communication.p-hedge",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"It might, in some circumstances, possibly be considered.\" What strategy is this?",
      "options": [
        {
          "text": "Hedging",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Interrupting",
          "feedback": "No."
        },
        {
          "text": "Flattering",
          "feedback": "No."
        },
        {
          "text": "A firm promise",
          "feedback": "The opposite."
        }
      ]
    },
    {
      "id": "analysing-communication.p-tap-press",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the interviewer's challenge to a deflection.",
      "text": "MINISTER: Hospitals are improving. INTERVIEWER: [But you haven't answered my question].",
      "explanation": "It presses for an answer.",
      "form": "tap"
    },
    {
      "id": "analysing-communication.p-fix-direct",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite the hedge as a firm commitment: \"We might possibly consider building it.\"",
      "fields": [
        {
          "answers": [
            "We will build it.",
            "We are going to build it.",
            "We will build it soon.",
            "We will definitely build it."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Remove the hedging.",
      "form": "fix"
    },
    {
      "id": "analysing-communication.p-short-power",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How can power shape a conversation? Give two examples. [2]",
      "modelAnswer": "The more powerful speaker may control topics and turn-taking.\nThey may interrupt more or speak longer, while others wait or defer.",
      "form": "short"
    },
    {
      "id": "analysing-communication.p-short-analyse",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "In a debate, A speaks calmly with evidence; B interrupts with \"That's rubbish!\" Analyse their communication. [3]",
      "modelAnswer": "A's calm, evidence-based language builds credibility.\nB's interruptions and dismissive slang try to dominate.\nB's approach undermines their credibility, so A is likely to seem more persuasive.",
      "form": "short"
    },
    {
      "id": "analysing-communication.p-st-interview",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Read the interview.\nINTERVIEWER: Will bus fares rise?\nOFFICIAL: Well, we're investing heavily in new, greener buses, which residents will love.\nINTERVIEWER: But will fares rise?\nOFFICIAL: It's possible that, in some cases, adjustments may perhaps be made.",
      "parts": [
        {
          "kind": "grid",
          "id": "analysing-communication.p-st-interview-1",
          "question": "Which strategy?",
          "columns": [
            "Deflecting",
            "Hedging",
            "Pressing"
          ],
          "rows": [
            {
              "label": "investing heavily in new, greener buses",
              "answer": [
                0
              ]
            },
            {
              "label": "But will fares rise?",
              "answer": [
                2
              ]
            },
            {
              "label": "in some cases, adjustments may perhaps be made",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Spoken strategies.",
          "marks": 3
        },
        {
          "kind": "tap",
          "id": "analysing-communication.p-st-interview-2",
          "question": "Tap the euphemism for fare rises.",
          "text": "[adjustments] may perhaps be made",
          "explanation": "Adjustments softens increases.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "analysing-communication.p-st-interview-3",
          "question": "What does the official's language suggest about the answer? [1]",
          "modelAnswer": "That fares probably will rise, but the official wants to avoid saying so directly.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
