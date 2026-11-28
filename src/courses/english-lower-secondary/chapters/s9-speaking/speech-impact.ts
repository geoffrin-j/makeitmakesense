import type { Topic } from "../../schema";

export const speechImpact: Topic = {
  id: "speech-impact",
  title: "Adapting speech for impact",
  summary: "Using the full range of spoken language deliberately: varying pace, pitch, volume and pause for emphasis; adjusting register mid-talk; using silence and body language; and reading the audience to adapt in the moment.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A speaker reaches the most important line of her speech, stops, looks around the room for three seconds in silence, then says it quietly."],
      question: {
        kind: "mcq",
        id: "speech-impact.hook",
        question: "Why might this be more powerful than shouting it?",
        options: [
          { text: "The silence builds anticipation, and the quiet delivery makes the audience lean in", correct: true, feedback: "Yes. Contrast in delivery creates emphasis." },
          { text: "She forgot her line", feedback: "It's deliberate." },
          { text: "Quiet is always better", feedback: "It's the contrast that works." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Vocal tools:** **pace** (slow for weight, faster for excitement), **pitch** (rising for questions or enthusiasm, falling for certainty), **volume** (dropping can be as powerful as rising), **pause** (before and after key points).",
        "**Body language:** open gestures, purposeful movement, eye contact around the room; stillness at key moments.",
        "**Reading the audience:** restless? Ask a question or tell a story. Confused? Slow down and give an example.",
      ],
    },
    {
      type: "name-it",
      term: "Delivery for impact",
      statement: "Delivery for impact means deliberately varying pace, pitch, volume and pause, using body language and silence, adjusting register where it helps, and reading the audience's reactions to adapt in the moment. Contrast is the key: change makes emphasis.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "speech-impact.pause",
        question: "Where is a pause most effective?",
        options: [
          { text: "Just before and after the key point", correct: true, feedback: "Yes. It frames the point so it lands." },
          { text: "In the middle of every word", feedback: "That would be odd." },
          { text: "Never", feedback: "Pauses are powerful." },
          { text: "Only at the very end", feedback: "Pauses help throughout." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Register shifts in speech:** a formal speech can drop briefly into conversational language (*Honestly? I was terrified.*) to create warmth, then return.",
        "**Mark your script:** underline stress words, / for short pauses, // for long, ↑/↓ for pitch, and *slow* or *build* notes.",
      ],
    },
    {
      type: "trap",
      messages: ["A speaker delivers the whole speech at top volume to sound passionate."],
      question: {
        kind: "mcq",
        id: "speech-impact.volume",
        question: "Why might this backfire?",
        options: [
          { text: "Without variation, nothing stands out and the audience tires", correct: true, feedback: "Yes. Passion comes through contrast and conviction, not constant volume." },
          { text: "It's always effective", feedback: "Monotony, even loud, loses impact." },
          { text: "Speeches must be quiet", feedback: "Variety is the point." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Mark up for delivery: \"We have tried waiting. We have tried hoping. Now it is time to act.\"",
      steps: [
        "Steady pace on the first two sentences, building slightly.",
        "Long pause before \"Now\".",
        "Slow down and lower the volume slightly on \"it is time to act\", stressing \"act\".",
      ],
      answer: "We have tried WAITING. / We have tried HOPING. // Now… (slow, lower) it is time to ACT.",
    },
    {
      type: "explain-it",
      id: "speech-impact.teach",
      prompt: "Teach it: how can a speaker use their voice and body for maximum impact?",
      modelAnswer:
        "A speaker can vary pace, pitch and volume, slowing down or dropping their voice for the most important lines, and use pauses before and after key points. Open body language, eye contact and stillness at key moments add power. They should read the audience and adapt, for example adding a story if attention drops. Contrast is what creates emphasis.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "speech-impact.exam-sort",
          question: "Which delivery choice suits each moment?",
          columns: ["Slow and quiet", "Faster and louder", "Pause"],
          rows: [
            { label: "Describing an exciting race finish", answer: [1] },
            { label: "Just before revealing a shocking statistic", answer: [2] },
            { label: "Remembering someone who has died", answer: [0] },
          ],
          explanation: "Match delivery to content.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "speech-impact.exam-tap",
          question: "Tap the word that should be stressed most.",
          text: "This is not someone else's problem. It is [ours].",
          explanation: "Stressing ours drives the point home.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "speech-impact.exam-short",
          question: "Halfway through your talk, the audience looks bored. Give two ways to adapt in the moment. [2]",
          modelAnswer: "Change your delivery: vary your pace or volume, or move to re-engage attention.\nChange your content: ask the audience a question or tell a short, vivid story.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Delivery", meaning: "How a speech is spoken and performed." }],
      points: [
        "Vary pace, pitch, volume; pause before and after key points.",
        "Body language: open, purposeful, still at key moments.",
        "Brief register shifts can create warmth.",
        "Read the audience and adapt.",
      ],
      mistakes: ["Don't deliver everything at one pace or volume."],
      examTips: ["The IGCSE speaking test rewards controlled, expressive delivery."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "speech-impact.p-pause",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Where is a pause most powerful in a speech?",
      "options": [
        {
          "text": "Never",
          "feedback": "Pauses are powerful."
        },
        {
          "text": "Only at the start",
          "feedback": "Not only."
        },
        {
          "text": "In every word",
          "feedback": "No."
        },
        {
          "text": "Before and after the key point",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "speech-impact.p-contrast",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why can dropping your voice on a key line be powerful?",
      "options": [
        {
          "text": "It hides the point",
          "feedback": "No."
        },
        {
          "text": "Quiet is always better",
          "feedback": "It's the contrast."
        },
        {
          "text": "The contrast makes listeners lean in and notice it",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It saves energy",
          "feedback": "Not the reason."
        }
      ]
    },
    {
      "id": "speech-impact.p-sort-delivery",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which delivery suits each moment?",
      "columns": [
        "Slow and quiet",
        "Faster and louder",
        "Pause"
      ],
      "rows": [
        {
          "label": "Describing a race finish",
          "answer": [
            1
          ]
        },
        {
          "label": "Before a shocking statistic",
          "answer": [
            2
          ]
        },
        {
          "label": "Remembering someone who died",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Match delivery to content.",
      "form": "table"
    },
    {
      "id": "speech-impact.p-fix-mark",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Mark the long pause with // before *Now*: \"We tried waiting. Now it is time to act.\"",
      "fields": [
        {
          "answers": [
            "We tried waiting. // Now it is time to act.",
            "We tried waiting.// Now it is time to act.",
            "We tried waiting. //Now it is time to act."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "// marks a long pause in a speech script.",
      "form": "fix"
    },
    {
      "id": "speech-impact.p-short-adapt",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Your audience looks bored. Give two ways to adapt in the moment. [2]",
      "modelAnswer": "Change delivery: vary pace or volume, or move.\nChange content: ask a question or tell a short story.",
      "form": "short"
    },
    {
      "id": "speech-impact.p-write-mark",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a two-sentence speech extract and mark it up for delivery (stress, pauses, pace). [3]",
      "modelAnswer": "Writes a short speech extract.\nMarks stressed words.\nMarks pauses and pace changes.",
      "form": "writing"
    },
    {
      "id": "speech-impact.p-st-mark",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Read the marked-up speech.\n\"We tried WAITING. / We tried HOPING. // Now… (slow) it is time to ACT.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "speech-impact.p-st-mark-1",
          "question": "What does // mean?",
          "options": [
            {
              "text": "A long pause",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Shout",
              "feedback": "No."
            },
            {
              "text": "A quotation",
              "feedback": "No."
            },
            {
              "text": "Skip",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "speech-impact.p-st-mark-2",
          "question": "Tap the word marked for the most stress at the end.",
          "text": "Now… (slow) it is time to [ACT].",
          "explanation": "Capitals mark stress.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "speech-impact.p-st-mark-3",
          "question": "Why slow down before the final word? [1]",
          "modelAnswer": "It builds anticipation so the key word lands with maximum impact.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
