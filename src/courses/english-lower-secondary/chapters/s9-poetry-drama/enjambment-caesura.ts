import type { Topic } from "../../schema";

export const enjambmentCaesura: Topic = {
  id: "enjambment-caesura",
  title: "Form and meaning: enjambment and caesura",
  summary: "Close analysis of how line endings and pauses create meaning: enjambment for flow, spilling-over or suspense; caesura for hesitation, shock or emphasis; end-stopped lines for control; and the effect of a poem's overall shape.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["\"I waited for the call. It never\ncame. The phone sat silent on the table.\""],
      question: {
        kind: "mcq",
        id: "enjambment-caesura.hook",
        question: "What does the line break after \"never\" do?",
        options: [
          { text: "It leaves \"never\" hanging, so the reader waits too, then feels the blow of \"came\"", correct: true, feedback: "Yes. Enjambment can mirror the experience it describes." },
          { text: "Nothing: it's where the line ran out", feedback: "Poets choose line breaks deliberately." },
          { text: "It makes it rhyme", feedback: "There's no rhyme." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Enjambment** (a sentence running over the line break) can create **flow** (a river, a rush of thoughts), **spilling over** (emotion that can't be contained), or **suspense** (a key word held at the line end).",
        "**Caesura** (a pause mid-line, usually punctuation) can create **hesitation**, **shock** (a sudden stop), or **emphasis** (isolating a word). **End-stopped lines** (punctuation at the line end) feel controlled and complete.",
      ],
    },
    {
      type: "name-it",
      term: "Line and pause",
      statement: "Enjambment and caesura control the reader's pace and focus. Analyse them by quoting the exact line break or pause, describing what it does to the reading (speeds, delays, isolates, interrupts), and linking that to the poem's meaning or emotion. A shift from end-stopped to enjambed lines, or the reverse, often marks a change in feeling.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "enjambment-caesura.shift",
        question: "A poem's calm opening stanzas are end-stopped; when grief arrives, the lines start running over into each other. What does the change suggest?",
        options: [
          { text: "The speaker's control breaks down as emotion overwhelms them", correct: true, feedback: "Yes. The form mirrors the loss of composure." },
          { text: "The poet got tired", feedback: "It's deliberate." },
          { text: "The poem becomes calmer", feedback: "The opposite." },
          { text: "Nothing", feedback: "Shifts in form are meaningful." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Quote precisely:** use / to show a line break in a quotation: *\"It never / came\"*. Then explain what the break does.",
        "**Look at the whole shape:** a poem in one unbroken block may feel claustrophobic; one with lots of white space may feel fragile or fragmented.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes: \"The poet uses enjambment to make the poem flow.\" for every poem they analyse."],
      question: {
        kind: "mcq",
        id: "enjambment-caesura.generic",
        question: "What's the problem?",
        options: [
          { text: "It's generic: enjambment can also create suspense, overflow or isolation; explain its effect here", correct: true, feedback: "Yes. Link the specific break to the specific meaning." },
          { text: "Enjambment never creates flow", feedback: "It can, but that's not always the point." },
          { text: "Nothing", feedback: "It's too general to score well." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Analyse: \"The soldier turned. Smiled. Was gone.\"",
      steps: [
        "Two caesuras create three short units.",
        "The full stops make each action a sudden, isolated moment.",
        "Effect: the abruptness mirrors how quickly a life can end; \"Was gone\" lands like a shock.",
      ],
      answer: "The full stops create caesuras that break the line into three abrupt actions. Each is isolated, so the final \"Was gone.\" arrives with shocking speed, mirroring how suddenly the soldier's life is lost.",
    },
    {
      type: "explain-it",
      id: "enjambment-caesura.teach",
      prompt: "Teach it: how do you write a precise analysis of enjambment or caesura?",
      modelAnswer:
        "Quote the exact line break or pause, using a slash for line breaks, then describe what it does to the reading: speeding it up, delaying a key word, isolating a word or interrupting the flow. Link that effect to the poem's meaning or emotion at that point. Notice shifts in form, such as end-stopped lines giving way to enjambment, which often mirror a change in the speaker's feelings.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "enjambment-caesura.exam-sort",
          question: "Which effect is most likely?",
          columns: ["Suspense", "Shock or abrupt stop", "Overflowing emotion"],
          rows: [
            { label: "A key word held back past a line end: \"and then I saw the / letter\"", answer: [0] },
            { label: "\"She fell. Silence.\"", answer: [1] },
            { label: "Long, run-on lines as the speaker pours out grief", answer: [2] },
          ],
          explanation: "Line breaks and pauses have different effects.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "enjambment-caesura.exam-tap",
          question: "Tap the mark that creates a caesura.",
          text: "I reached for your hand[.] Nothing there but air",
          explanation: "The mid-line full stop creates a pause before the loss.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "enjambment-caesura.exam-short",
          question: "\"The river ran and ran / and would not stop for me\". Explain the effect of the enjambment. [2]",
          modelAnswer: "The sentence runs on over the line break, imitating the river's continuous, unstoppable flow.\nIt reinforces the speaker's powerlessness: time or nature carries on regardless of them.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "End-stopped line", meaning: "A line ending with punctuation, so the sense pauses." },
        { term: "Enjambment", meaning: "A sentence running on past a line break." },
        { term: "Caesura", meaning: "A pause in the middle of a line." },
      ],
      points: [
        "Enjambment: flow, overflow, suspense.",
        "Caesura: hesitation, shock, emphasis.",
        "Shifts in form often mirror shifts in feeling.",
        "Quote with / and explain the effect here.",
      ],
      mistakes: ["Don't say enjambment just \"makes it flow\" every time."],
      examTips: ["Precise comments on form lift poetry analysis into the top bands."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "enjambment-caesura.p-caesura",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a caesura?",
      "options": [
        {
          "text": "A pause in the middle of a line",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A stanza",
          "feedback": "No."
        },
        {
          "text": "A run-on line",
          "feedback": "That's enjambment."
        },
        {
          "text": "A rhyme",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "enjambment-caesura.p-shift",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "End-stopped lines give way to enjambment as the speaker's grief grows. What does this suggest?",
      "options": [
        {
          "text": "The speaker becomes calmer",
          "feedback": "The opposite."
        },
        {
          "text": "The poem ends",
          "feedback": "No."
        },
        {
          "text": "Nothing",
          "feedback": "Shifts in form matter."
        },
        {
          "text": "The speaker's control breaks down",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "enjambment-caesura.p-tap-caesura",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mark that creates a caesura.",
      "text": "He stopped[.] Listened. Nothing",
      "explanation": "The mid-line full stop creates the pause.",
      "form": "tap"
    },
    {
      "id": "enjambment-caesura.p-sort-effects",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which effect?",
      "columns": [
        "Suspense",
        "Shock",
        "Flow"
      ],
      "rows": [
        {
          "label": "\"and then I saw the / letter\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"She fell. Silence.\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"the river ran and ran / and would not stop\"",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Line breaks and pauses.",
      "form": "table"
    },
    {
      "id": "enjambment-caesura.p-fix-slash",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Quote the two lines with a slash for the line break. Line 1: \"The river ran\" Line 2: \"and would not stop\"",
      "fields": [
        {
          "answers": [
            "\"The river ran / and would not stop\"",
            "The river ran / and would not stop"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Use / to show a line break in a quotation.",
      "form": "fix"
    },
    {
      "id": "enjambment-caesura.p-short-enj",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "\"I waited for the call. It never / came.\" Explain the effect of the line break. [2]",
      "modelAnswer": "It leaves \"never\" hanging at the line end, so the reader waits too.\nThe delayed \"came\" lands like a blow, mirroring the disappointment.",
      "form": "short"
    },
    {
      "id": "enjambment-caesura.p-write-lines",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write three lines of poetry about waiting that use one enjambment and one caesura. [3]",
      "modelAnswer": "Writes three lines on waiting.\nUses enjambment with a clear effect.\nUses a caesura with a clear effect.",
      "form": "writing"
    },
    {
      "id": "enjambment-caesura.p-st-poem",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the lines.\n\"She turned. Smiled.\nWas gone, and the road\nran on without her.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "enjambment-caesura.p-st-poem-1",
          "question": "Which feature?",
          "columns": [
            "Caesura",
            "Enjambment"
          ],
          "rows": [
            {
              "label": "She turned. Smiled.",
              "answer": [
                0
              ]
            },
            {
              "label": "and the road / ran on",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Form features.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "enjambment-caesura.p-st-poem-2",
          "question": "What do the caesuras in the first line create?",
          "options": [
            {
              "text": "A list",
              "feedback": "No."
            },
            {
              "text": "A calm flow",
              "feedback": "No."
            },
            {
              "text": "Abrupt, final moments",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Humour",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "written",
          "id": "enjambment-caesura.p-st-poem-3",
          "question": "What does the enjambment \"the road / ran on\" suggest? [1]",
          "modelAnswer": "Life (or the road) continues relentlessly after her loss.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
