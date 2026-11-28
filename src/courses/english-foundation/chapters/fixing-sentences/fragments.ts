import type { Topic } from "../../schema";

export const fragments: Topic = {
  id: "fragments",
  title: "Fragments",
  summary: "Groups of words dressed up as sentences: missing subjects, missing verbs and stranded subordinate clauses. How to spot and fix them, and when a deliberate fragment works.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["From a student's essay: \"Many teenagers use social media. For example, to talk to friends and share photos.\""],
      question: {
        kind: "mcq",
        id: "fragments.hook",
        question: "Is the second part a complete sentence?",
        options: [
          { text: "No: it has no subject and no main verb", correct: true, feedback: "Yes. Who does what? Nothing says. It's a fragment. Fix: \"For example, they use it to talk to friends and share photos.\"" },
          { text: "Yes: it starts with a capital and ends with a full stop", feedback: "Punctuation can make anything look like a sentence. It needs a subject and a main verb." },
          { text: "Yes, because it gives an example", feedback: "Giving an example is fine, but it still needs a main clause." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Sentence fragment",
      statement: "A fragment is part of a sentence punctuated as if it were whole. It's missing a subject, a main verb, or a main clause (only a subordinate clause or phrase is there).",
    },
    {
      type: "chat",
      messages: [
        "The three common fragments:\n**No subject:** \"Went straight home after school.\" → \"**I** went straight home after school.\"\n**No full verb:** \"The girl in the red coat.\" → \"The girl in the red coat **waved**.\"\n**Stranded subordinate clause:** \"Because the bus was late.\" → join it to a main clause: \"We missed the start because the bus was late.\"",
        "Fragments often come from adding an afterthought after a full stop. Usually the fix is to join it to the sentence before.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "fragments.which",
        question: "Which is a fragment?",
        options: [
          { text: "Although the film had good reviews.", correct: true, feedback: "Yes. Although makes it a subordinate clause, with no main clause. Although… what?" },
          { text: "The film had good reviews.", feedback: "Subject + verb, stands alone: a sentence." },
          { text: "Go and see it.", feedback: "A command: the subject you is understood, so it's complete." },
          { text: "It was brilliant.", feedback: "Short, but complete." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["In a novel: \"The door creaked open. Silence. Then a scream.\""],
      question: {
        kind: "mcq",
        id: "fragments.deliberate",
        question: "Is the writer wrong to use fragments here?",
        options: [
          { text: "No: in creative writing, a deliberate fragment can build tension", correct: true, feedback: "Yes. Short fragments slow the pace and make each moment hit hard. Writers use them on purpose, sparingly." },
          { text: "Yes: fragments are always mistakes", feedback: "In formal writing they're mistakes. In stories, a few deliberate ones can be very effective." },
        ],
      },
      after: ["The rule: in formal writing (essays, reports, letters), avoid fragments. In stories, use one only when you mean it, for effect."],
    },
    {
      type: "worked",
      problem: "Fix the fragments: \"We stayed up late. Watching the meteor shower. Which was amazing.\"",
      steps: [
        "\"Watching the meteor shower\" has no subject or full verb: join it to the first sentence. \"We stayed up late watching the meteor shower.\"",
        "\"Which was amazing\" is a relative clause with nothing to attach to: join it too, with a comma.",
      ],
      answer: "We stayed up late watching the meteor shower, which was amazing.",
    },
    {
      type: "explain-it",
      id: "fragments.teach",
      prompt: "Teach it: how can you check whether a group of words is a fragment or a complete sentence?",
      modelAnswer:
        "Check that it has a subject (who or what) and a full main verb, and that it isn't only a subordinate clause starting with a word like because, although or when. If something is missing, it's a fragment. You fix it by adding the missing part or by joining it to the sentence before or after.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "fragments.exam-sort",
          question: "Sentence or fragment?",
          columns: ["Complete sentence", "Fragment"],
          rows: [
            { label: "Running down the corridor.", answer: [1] },
            { label: "Stop running.", answer: [0] },
            { label: "When the bell rings.", answer: [1] },
            { label: "The bell rings at three.", answer: [0] },
          ],
          explanation: "Running… has no subject or full verb; When the bell rings is a stranded subordinate clause. Stop running is a command (you understood).",
        },
        {
          format: "fix",
          kind: "typed",
          id: "fragments.exam-fix",
          question: "Join the fragment to the sentence: \"We went to the market. To buy fresh fruit.\"",
          fields: [{ answers: ["We went to the market to buy fresh fruit."], format: "sentence" }],
          explanation: "\"To buy fresh fruit\" has no subject or main verb, so join it on: We went to the market to buy fresh fruit.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "fragments.exam-fix-which",
          question: "Which fixes the fragment \"Because she was nervous.\"?",
          options: [
            { text: "She forgot her lines because she was nervous.", correct: true, feedback: "Yes. The subordinate clause now has a main clause." },
            { text: "Because, she was nervous.", feedback: "A comma doesn't fix it: there's still no main clause." },
            { text: "Because she was nervous!", feedback: "Changing the punctuation doesn't add a main clause." },
            { text: "Because she was very nervous.", feedback: "More detail, but still no main clause." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Fragment", meaning: "Part of a sentence punctuated as a whole one: no subject, no full verb, or no main clause." }],
      points: [
        "Check: subject + full verb + not just a subordinate clause.",
        "Fix by adding the missing part or joining it to the sentence before or after.",
        "Commands are complete: the subject you is understood.",
        "Deliberate fragments can work in stories for effect; avoid them in formal writing.",
      ],
      mistakes: ["Don't start a separate sentence with For example, to… or Because… with no main clause."],
      examTips: ["Read your work aloud sentence by sentence: fragments sound unfinished."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "fragments.p-fragment",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a fragment?",
      "options": [
        {
          "text": "She is walking to the shop.",
          "feedback": "Complete."
        },
        {
          "text": "Walk to the shop.",
          "feedback": "A command (you understood): complete."
        },
        {
          "text": "Walking to the shop.",
          "correct": true,
          "feedback": "Yes. No subject and no full verb."
        },
        {
          "text": "I walked to the shop.",
          "feedback": "Subject + verb: complete."
        }
      ]
    },
    {
      "id": "fragments.p-deliberate",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In which kind of writing could a deliberate fragment be acceptable?",
      "options": [
        {
          "text": "A tense moment in a short story",
          "correct": true,
          "feedback": "Yes. Writers sometimes use a fragment (\"Silence.\") for effect in creative writing."
        },
        {
          "text": "A science report",
          "feedback": "Reports need complete sentences."
        },
        {
          "text": "A formal letter of complaint",
          "feedback": "Formal writing needs complete sentences."
        },
        {
          "text": "An exam essay arguing a point",
          "feedback": "Arguments need complete sentences to be clear."
        }
      ]
    },
    {
      "id": "fragments.p-sort-complete",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Complete sentence or fragment?",
      "columns": [
        "Complete",
        "Fragment"
      ],
      "rows": [
        {
          "label": "The rain stopped.",
          "answer": [
            0
          ]
        },
        {
          "label": "After the rain stopped.",
          "answer": [
            1
          ]
        },
        {
          "label": "Stopping at last.",
          "answer": [
            1
          ]
        },
        {
          "label": "Stop!",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "After the rain stopped is a stranded subordinate clause; stopping at last has no subject; Stop! is a command.",
      "form": "table"
    },
    {
      "id": "fragments.p-fix-join",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Join the fragment to the sentence: \"I love summer. Especially the long evenings.\"",
      "fields": [
        {
          "answers": [
            "I love summer, especially the long evenings."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Join it with a comma: I love summer, especially the long evenings.",
      "form": "fix"
    },
    {
      "id": "fragments.p-short-fragment",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain why \"Because I was tired.\" is not a complete sentence, and fix it. [2]",
      "modelAnswer": "Because makes it a subordinate clause, and there is no main clause.\nA correct fix that adds a main clause, e.g. \"I went to bed early because I was tired.\"",
      "form": "short"
    },
    {
      "id": "fragments.p-write-tension",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a short paragraph (3–4 sentences) building tension in a story. Use one deliberate fragment for effect, and make every other sentence complete. [3]",
      "modelAnswer": "Writes 3–4 sentences that build tension.\nUses exactly one deliberate fragment that creates an effect (e.g. \"Silence.\").\nAll the other sentences are complete and correctly punctuated.",
      "form": "writing"
    },
    {
      "id": "fragments.p-st-diary",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the diary extract.\n\"Woke up late. Missed the bus. Ran all the way to school. Because I didn't want detention.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "fragments.p-st-diary-1",
          "question": "What is missing from \"Woke up late.\"?",
          "options": [
            {
              "text": "An adjective",
              "feedback": "Adjectives aren't needed."
            },
            {
              "text": "A subject",
              "correct": true,
              "feedback": "Yes. Who woke up? Add I: \"I woke up late.\""
            },
            {
              "text": "A verb",
              "feedback": "Woke is a verb."
            },
            {
              "text": "A full stop",
              "feedback": "It has one."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "fragments.p-st-diary-2",
          "question": "Tap the first word of the stranded subordinate clause.",
          "text": "Ran all the way to school. [Because] I didn't want detention.",
          "explanation": "Because I didn't want detention has no main clause.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "fragments.p-st-diary-3",
          "question": "Rewrite the extract in complete sentences.",
          "modelAnswer": "Adds subjects so each sentence is complete, e.g. \"I woke up late and missed the bus.\"\nJoins the because clause to a main clause, e.g. \"I ran all the way to school because I didn't want detention.\"",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
