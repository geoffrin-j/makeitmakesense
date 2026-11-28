import type { Topic } from "../../schema";

export const buildingTension: Topic = {
  id: "building-tension",
  title: "Building tension",
  summary: "Making readers hold their breath: slowing time, short sentences, hints and sounds, delaying the reveal, and ending sections on a cliffhanger.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"A man came in and robbed the shop.\"\n(b) \"The bell above the door jangled. A man stepped in. He didn't look at the shelves. He looked at me.\""],
      question: {
        kind: "mcq",
        id: "building-tension.hook",
        question: "Which builds more tension?",
        options: [
          { text: "(b)", correct: true, feedback: "Yes. It slows down, uses short sentences and hints at danger without saying it." },
          { text: "(a)", feedback: "It tells us everything at once, so there's nothing to fear." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Tension (suspense)",
      statement: "Tension is the feeling of anxiety and anticipation a reader has when they sense something is about to happen. Writers build it by slowing time, controlling sentence length, hinting and delaying the reveal.",
    },
    {
      type: "chat",
      messages: [
        "**Slow time down:** describe a few seconds in detail (the handle turning, a breath held).",
        "**Short sentences** speed the heartbeat. **Fragments** for impact: \"Silence. Then footsteps.\"",
        "**Hints and sounds:** a creak, a shadow, something out of place. Let the reader's imagination work.",
        "**Delay the reveal:** don't show the monster straight away. **Cliffhanger:** end a section at the tensest point.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "building-tension.sentence",
        question: "Which version is most tense?",
        options: [
          { text: "I froze. Something moved. Closer.", correct: true, feedback: "Yes. Short sentences and a fragment create a racing, breathless pace." },
          { text: "I froze when I noticed that something seemed to be moving closer towards me through the dark.", feedback: "Long and explanatory: it releases tension." },
          { text: "Something moved closer, which was scary.", feedback: "Telling the reader it's scary weakens it." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student builds a tense scene, then writes: \"It was just my cat. Everything was fine and I went to bed.\""],
      question: {
        kind: "mcq",
        id: "building-tension.release",
        question: "What's the problem?",
        options: [
          { text: "The tension is released too quickly and flatly", correct: true, feedback: "Yes. If the reveal is ordinary, give it impact, or end the section on a cliffhanger instead." },
          { text: "Cats can't appear in stories", feedback: "They can; it's the flat release." },
          { text: "It's too tense", feedback: "The ending deflates it." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Rewrite with more tension: \"I heard a noise downstairs, so I went down and saw that the back door was open.\"",
      steps: [
        "Slow it down: the noise, the decision, each step.",
        "Use short sentences and a sound.",
        "Delay and end on the open door, as a cliffhanger.",
      ],
      answer: "A thud. Downstairs. I lay still, listening. Nothing. I crept to the top of the stairs, each step groaning under my feet. Halfway down, I felt it: a cold draught. The back door was open. I had locked it. I was sure I had locked it.",
    },
    {
      type: "explain-it",
      id: "building-tension.teach",
      prompt: "Teach it: describe three techniques for building tension in a story.",
      modelAnswer:
        "First, slow time down by describing a few tense seconds in detail. Second, use short sentences and fragments to quicken the pace and mimic a racing heartbeat. Third, delay the reveal, using hints such as sounds or shadows instead of showing the danger straight away, and end a section on a cliffhanger.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "building-tension.exam-tap",
          question: "Tap the fragment that builds tension.",
          text: "The lights went out. [Darkness]. Then a soft scratching at the window.",
          explanation: "The one-word fragment \"Darkness.\" creates a sudden, chilling pause.",
        },
        {
          format: "sort",
          kind: "grid",
          id: "building-tension.exam-sort",
          question: "Does each choice build or release tension?",
          columns: ["Builds", "Releases"],
          rows: [
            { label: "A short sentence: \"Footsteps.\"", answer: [0] },
            { label: "Explaining it was only the wind", answer: [1] },
            { label: "Ending the chapter as the door opens", answer: [0] },
            { label: "Describing every detail of a calm breakfast", answer: [1] },
          ],
          explanation: "Withholding and short sentences build; explaining and calm detail release.",
        },
        {
          format: "writing",
          kind: "written",
          id: "building-tension.exam-write",
          question: "Write 4–5 sentences describing someone waiting for exam results, building tension. [4]",
          modelAnswer: "Slows time down, focusing on small details of the wait.\nUses some short sentences or a fragment for impact.\nShows physical signs of anxiety rather than stating the feeling.\nDelays the reveal or ends at a tense moment.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Cliffhanger", meaning: "Ending a section at a tense, unresolved moment." }],
      points: [
        "Slow time; describe seconds in detail.",
        "Short sentences and fragments speed the pace.",
        "Hint with sounds and shadows; delay the reveal.",
        "End sections on a cliffhanger.",
      ],
      mistakes: ["Don't tell the reader it's scary.", "Don't release tension too quickly or flatly."],
      examTips: ["Vary sentence length: long sentences to build, a short one to hit."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "building-tension.p-short",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which builds most tension?",
      "options": [
        {
          "text": "Nothing happened.",
          "feedback": "No tension."
        },
        {
          "text": "There was a creak and then it was silent and then there was another creak.",
          "feedback": "Long and flat."
        },
        {
          "text": "A creak. Silence. Then another.",
          "correct": true,
          "feedback": "Yes: short sentences and fragments."
        },
        {
          "text": "It was scary.",
          "feedback": "Tells."
        }
      ]
    },
    {
      "id": "building-tension.p-tap-fragment",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the fragment that builds tension.",
      "text": "The torch flickered. [Darkness]. Something breathed beside me.",
      "explanation": "A one-word fragment for impact.",
      "form": "tap"
    },
    {
      "id": "building-tension.p-sort-tension",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Builds or releases tension?",
      "columns": [
        "Builds",
        "Releases"
      ],
      "rows": [
        {
          "label": "Describing slow footsteps getting closer",
          "answer": [
            0
          ]
        },
        {
          "label": "Revealing it was just the cat, then going to bed",
          "answer": [
            1
          ]
        },
        {
          "label": "Ending the chapter as the handle turns",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Withhold vs release.",
      "form": "table"
    },
    {
      "id": "building-tension.p-fix-term-2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the word for ending a chapter at a tense, unresolved moment.",
      "fields": [
        {
          "answers": [
            "cliffhanger"
          ],
          "format": "text"
        }
      ],
      "explanation": "A cliffhanger.",
      "form": "fix"
    },
    {
      "id": "building-tension.p-short-techniques",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two techniques for building tension. [2]",
      "modelAnswer": "Short sentences or fragments to speed the pace (or slowing time down with detail).\nDelaying the reveal, using hints such as sounds or shadows (or a cliffhanger).",
      "form": "short"
    },
    {
      "id": "building-tension.p-write-tension",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a tense paragraph (5–6 sentences) about someone alone in a house during a storm. [4]",
      "modelAnswer": "Slows time down with detail.\nUses short sentences or a fragment for impact.\nUses sounds or hints rather than stating the danger.\nEnds at a tense moment (or cliffhanger).",
      "form": "writing"
    },
    {
      "id": "building-tension.p-st-tension",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Read the extract.\n\"I heard a noise and went downstairs and it was really scary and I saw the door was open.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "building-tension.p-st-tension-1",
          "question": "Why doesn't it build tension?",
          "options": [
            {
              "text": "It's too short",
              "feedback": "The issue is how it's told."
            },
            {
              "text": "It's in the past tense",
              "feedback": "Fine."
            },
            {
              "text": "It has a door",
              "feedback": "No."
            },
            {
              "text": "It rushes, tells it's scary, and reveals everything at once",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "grid",
          "id": "building-tension.p-st-tension-2",
          "question": "Which change would build tension?",
          "columns": [
            "Builds",
            "Doesn't"
          ],
          "rows": [
            {
              "label": "Break it into short sentences",
              "answer": [
                0
              ]
            },
            {
              "label": "Add \"it was very very scary\"",
              "answer": [
                1
              ]
            },
            {
              "label": "Slow down each step on the stairs",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Show, slow, short.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "building-tension.p-st-tension-3",
          "question": "Rewrite the extract to build tension.",
          "modelAnswer": "Slows time with detail and short sentences.\nShows fear through sounds and actions rather than saying \"scary\", ending on the open door.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
