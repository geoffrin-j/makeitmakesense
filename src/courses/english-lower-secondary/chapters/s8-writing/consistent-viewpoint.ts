import type { Topic } from "../../schema";

export const consistentViewpoint: Topic = {
  id: "consistent-viewpoint",
  title: "Keeping a consistent viewpoint",
  summary: "Controlling point of view in your writing: staying in one narrator's knowledge, avoiding head-hopping, keeping tense and person steady, and holding a clear position in arguments.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["\"Ama walked nervously into the hall. The judges thought she looked unprepared. Her mother, at home, wondered if she'd eaten breakfast.\""],
      question: {
        kind: "mcq",
        id: "consistent-viewpoint.hook",
        question: "What's the problem?",
        options: [
          { text: "The viewpoint jumps between three people's thoughts, so we never settle with Ama", correct: true, feedback: "Yes. This is called head-hopping. It weakens tension and closeness." },
          { text: "It's in the past tense", feedback: "The tense is fine." },
          { text: "Nothing", feedback: "The jumping viewpoint is distracting." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Choose a viewpoint and keep it.** First person or third-person limited: stay inside one character's head. We know their thoughts; others' feelings are shown only through what they say and do.",
        "**Head-hopping** (switching whose thoughts we hear mid-scene) is confusing. If you want another perspective, change it at a section break.",
        "**Keep tense and person steady:** don't drift from past to present or from *I* to *you* without a reason.",
      ],
    },
    {
      type: "name-it",
      term: "Consistent viewpoint",
      statement: "A consistent viewpoint keeps the same narrator, point of view, tense and person throughout (or changes them only deliberately, at a clear break). In narrative, stay within your viewpoint character's knowledge; in argument, keep a clear, consistent position.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "consistent-viewpoint.limited",
        question: "In a story told by Ama (third-person limited), how should you show the judges' opinion?",
        options: [
          { text: "Through what Ama sees: \"One judge frowned and wrote something down.\"", correct: true, feedback: "Yes. Show others through actions Ama can observe." },
          { text: "\"The judges thought she was unprepared.\"", feedback: "That jumps into their heads." },
          { text: "Leave the judges out", feedback: "They can appear, seen through Ama's eyes." },
          { text: "Switch to the judges' viewpoint mid-sentence", feedback: "That's head-hopping." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Tense slips** are common in exciting moments: *She ran to the door and opens it.* Reread climaxes carefully.",
        "**In arguments:** decide your position before writing and don't drift into agreeing with the other side at the end, unless you planned a balanced conclusion.",
      ],
    },
    {
      type: "trap",
      messages: ["\"I grabbed the rope and pull myself up. The wind is howling.\""],
      question: {
        kind: "mcq",
        id: "consistent-viewpoint.tense",
        question: "What's wrong?",
        options: [
          { text: "The tense slips from past (grabbed) to present (pull, is)", correct: true, feedback: "Yes. I grabbed the rope and pulled myself up. The wind was howling." },
          { text: "It should be third person", feedback: "First person is fine." },
          { text: "Nothing", feedback: "Mixing tenses confuses the reader." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Fix the viewpoint (keep it with Leo): \"Leo stepped onto the stage. The audience thought he looked terrified. His teacher hoped he'd remember his lines.\"",
      steps: [
        "Remove the jumps into the audience's and teacher's heads.",
        "Show their reactions through what Leo notices.",
        "Keep Leo's own thoughts.",
      ],
      answer: "Leo stepped onto the stage. A hundred faces turned towards him, and in the front row his teacher gave a small, encouraging nod. Don't forget the first line, he told himself.",
    },
    {
      type: "explain-it",
      id: "consistent-viewpoint.teach",
      prompt: "Teach it: what is head-hopping, and how do you keep a consistent viewpoint?",
      modelAnswer:
        "Head-hopping is switching between different characters' thoughts within a scene, which confuses the reader and weakens tension. To keep a consistent viewpoint, choose one narrator or viewpoint character and stay within what they know, showing other characters only through their words and actions. Keep the tense and person steady, and change perspective only at a clear section break.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "consistent-viewpoint.exam-sort",
          question: "In a story narrated by Jo, which sentences keep the viewpoint?",
          columns: ["Keeps it", "Breaks it"],
          rows: [
            { label: "I could tell from Sam's clenched fists that he was angry.", answer: [0] },
            { label: "Sam felt furious and secretly planned revenge.", answer: [1] },
            { label: "Mum's voice sounded tired on the phone.", answer: [0] },
            { label: "Mum thought I was being selfish, but didn't say so.", answer: [1] },
          ],
          explanation: "Jo can observe others, not read their private thoughts.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "consistent-viewpoint.exam-fix",
          question: "Correct the tense slip: \"She opened the box and finds a letter.\"",
          fields: [{ answers: ["She opened the box and found a letter."], format: "sentence" }],
          explanation: "Keep the past tense throughout.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "consistent-viewpoint.exam-tap",
          question: "Tap the verb that slips out of the past tense.",
          text: "We waited for hours, and then the train finally [arrives].",
          explanation: "It should be arrived.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Head-hopping", meaning: "Switching between characters' thoughts within a scene." }],
      points: [
        "One viewpoint per scene.",
        "Show others through words and actions.",
        "Change perspective only at a section break.",
        "Keep tense and person consistent.",
        "Arguments: hold a clear position.",
      ],
      mistakes: ["Don't let tense slip at exciting moments."],
      examTips: ["Control of viewpoint is a mark of a confident writer."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "consistent-viewpoint.p-head-hop",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is head-hopping?",
      "options": [
        {
          "text": "Using lots of dialogue",
          "feedback": "No."
        },
        {
          "text": "Writing in the first person",
          "feedback": "No."
        },
        {
          "text": "Changing chapters",
          "feedback": "That's allowed."
        },
        {
          "text": "Switching between characters' thoughts within a scene",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "consistent-viewpoint.p-limited",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In third-person limited (through Ama), how should you show another character's anger?",
      "options": [
        {
          "text": "Don't show it",
          "feedback": "Show it through observation."
        },
        {
          "text": "Switch to Ben's viewpoint mid-scene",
          "feedback": "Head-hopping."
        },
        {
          "text": "\"Ben felt furious inside.\"",
          "feedback": "That jumps into Ben's head."
        },
        {
          "text": "Through what Ama sees and hears: clenched fists, a raised voice",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "consistent-viewpoint.p-tap-tense",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the verb that slips out of the past tense.",
      "text": "She ran to the gate and [opens] it.",
      "explanation": "Should be opened.",
      "form": "tap"
    },
    {
      "id": "consistent-viewpoint.p-sort-pov",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "In a story narrated by Jo, which keep the viewpoint?",
      "columns": [
        "Keeps it",
        "Breaks it"
      ],
      "rows": [
        {
          "label": "I saw Sam's face go red.",
          "answer": [
            0
          ]
        },
        {
          "label": "Sam secretly felt ashamed.",
          "answer": [
            1
          ]
        },
        {
          "label": "Mum's voice sounded tired.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Jo can observe, not read minds.",
      "form": "table"
    },
    {
      "id": "consistent-viewpoint.p-fix-tense",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the tense: \"We waited for hours and then the bus arrives.\"",
      "fields": [
        {
          "answers": [
            "We waited for hours and then the bus arrived."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Keep the past tense.",
      "form": "fix"
    },
    {
      "id": "consistent-viewpoint.p-short-headhop",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why should you avoid head-hopping in a scene? [2]",
      "modelAnswer": "It confuses the reader about whose experience they're following.\nIt weakens tension and closeness with the main character.",
      "form": "short"
    },
    {
      "id": "consistent-viewpoint.p-write-limited",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write 3 sentences in third-person limited, through one character waiting for a phone call, without entering anyone else's head. [3]",
      "modelAnswer": "Stays in one character's viewpoint.\nShows their thoughts and feelings.\nShows others only through what the character observes.",
      "form": "writing"
    },
    {
      "id": "consistent-viewpoint.p-st-draft",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the draft.\n\"Ana walked onto the stage. The judges thought she looked nervous. She takes a deep breath.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "consistent-viewpoint.p-st-draft-1",
          "question": "What's wrong with each part?",
          "columns": [
            "Head-hopping",
            "Tense slip"
          ],
          "rows": [
            {
              "label": "The judges thought she looked nervous.",
              "answer": [
                0
              ]
            },
            {
              "label": "She takes a deep breath.",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Two problems.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "consistent-viewpoint.p-st-draft-2",
          "question": "How could the judges' view be shown instead?",
          "options": [
            {
              "text": "Through what Ana notices, e.g. \"One judge frowned.\"",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Switch to the judges' thoughts",
              "feedback": "That's head-hopping."
            },
            {
              "text": "Make Ana a judge",
              "feedback": "No."
            },
            {
              "text": "Leave the judges out",
              "feedback": "They can appear."
            }
          ]
        },
        {
          "kind": "written",
          "id": "consistent-viewpoint.p-st-draft-3",
          "question": "Rewrite the last sentence in the correct tense. [1]",
          "modelAnswer": "She took a deep breath.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
