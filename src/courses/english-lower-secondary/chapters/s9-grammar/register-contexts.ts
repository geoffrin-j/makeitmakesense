import type { Topic } from "../../schema";

export const registerContexts: Topic = {
  id: "register-contexts",
  title: "Register across contexts",
  summary: "Moving confidently between registers for IGCSE-style tasks: letters, reports, speeches, articles, journals and online posts; recognising the register of a source text; and transforming content from one register to another.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["You read a chatty online post about a festival, then must write a formal report on it for the town council."],
      question: {
        kind: "mcq",
        id: "register-contexts.hook",
        question: "What's the key skill?",
        options: [
          { text: "Transforming the content into a different register for a different reader", correct: true, feedback: "Yes. Same facts, new register: a core directed writing skill." },
          { text: "Copying the post", feedback: "The register would be wrong." },
          { text: "Ignoring the post", feedback: "You need its content." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Register by form:** **report** (formal, impersonal, headings, recommendations); **formal letter** (polite, clear purpose, Standard English); **speech** (direct address, rhetoric, can be warm); **article** (engaging, varied, often semi-formal); **journal/diary** (personal, reflective, informal); **online post** (casual, conversational).",
        "**Spot the register of a source:** contractions, slang, emoji and exclamations signal informal; passive, nominalisation (*the implementation of*) and technical words signal formal.",
      ],
    },
    {
      type: "name-it",
      term: "Register transformation",
      statement: "Register transformation means taking content from a source in one register and rewriting it for a new form, audience and purpose: changing vocabulary, sentence structure, tone and conventions while keeping the information accurate.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "register-contexts.nominal",
        question: "Which sentence is most formal?",
        options: [
          { text: "The introduction of a later start time is recommended.", correct: true, feedback: "Yes. Nominalisation (the introduction of) and the passive make it impersonal." },
          { text: "We reckon school should start later.", feedback: "Informal." },
          { text: "School should totally start later!", feedback: "Informal." },
          { text: "Why not start later?", feedback: "Conversational." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Nominalisation** turns verbs into nouns: *we decided* → *the decision*; *they improved it* → *the improvement*. It's a hallmark of formal reports.",
        "**Semi-formal articles and speeches** can mix: a formal argument with a personal anecdote or a direct question. Control is what matters.",
      ],
    },
    {
      type: "trap",
      messages: ["Turning a casual post into a report, a student keeps \"the food was amazing lol\" but adds \"In conclusion\" at the end."],
      question: {
        kind: "mcq",
        id: "register-contexts.surface",
        question: "What's the problem?",
        options: [
          { text: "Adding a formal phrase doesn't change the register: the vocabulary and structure must change throughout", correct: true, feedback: "Yes. \"Catering was of a high standard\" is report register." },
          { text: "Reports can't mention food", feedback: "They can." },
          { text: "Nothing", feedback: "The register is still informal." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Transform for a council report: \"Loads of people came, the music was ace, but the toilets were gross and the queues were mad long.\"",
      steps: [
        "Replace slang: loads → a large number; ace → well received; gross → inadequate; mad long → excessive.",
        "Use impersonal, balanced structures.",
        "Add a recommendation, as a report would.",
      ],
      answer: "Attendance was high and the music was well received. However, toilet facilities were inadequate and queues were excessive. It is recommended that additional facilities be provided next year.",
    },
    {
      type: "explain-it",
      id: "register-contexts.teach",
      prompt: "Teach it: how do you transform a text from an informal to a formal register?",
      modelAnswer:
        "Keep the information but change how it's expressed: replace slang and contractions with precise Standard English, use impersonal structures such as the passive and nominalisation, remove exclamations and emoji, and follow the conventions of the new form, such as headings and recommendations in a report. Change the register throughout, not just by adding formal phrases at the start or end.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "register-contexts.exam-sort",
          question: "Which form is each sentence most likely from?",
          columns: ["Report", "Speech", "Journal", "Online post"],
          rows: [
            { label: "\"Friends, look around you: this is our town.\"", answer: [1] },
            { label: "\"Tonight I couldn't stop thinking about what she said.\"", answer: [2] },
            { label: "\"It is recommended that the policy be reviewed.\"", answer: [0] },
            { label: "\"Best day EVER!! 😂\"", answer: [3] },
          ],
          explanation: "Register signals form.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "register-contexts.exam-fix",
          question: "Nominalise for a report: \"We decided to close the pool.\" (Start: \"The decision…\")",
          fields: [{ answers: ["The decision was made to close the pool.", "The decision to close the pool was made.", "The decision has been made to close the pool.", "The decision was taken to close the pool."], format: "sentence" }],
          explanation: "Decided → the decision; impersonal and formal.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "register-contexts.exam-tap",
          question: "Tap the two words that are too informal for a report.",
          text: "The event was [awesome] and the volunteers were [super] helpful.",
          explanation: "Awesome and super are informal.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Nominalisation", meaning: "Turning a verb into a noun (decide → the decision); typical of formal writing." }],
      points: [
        "Report: formal, impersonal, headings, recommendations.",
        "Letter: polite, Standard English. Speech: direct address, rhetoric.",
        "Journal: personal, reflective. Online post: casual.",
        "Transform register throughout, keeping the facts accurate.",
      ],
      mistakes: ["Don't just bolt a formal phrase onto informal writing."],
      examTips: ["IGCSE Paper 2 directed writing asks you to transform source material for a new form and reader."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "register-contexts.p-nominal",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is an example of nominalisation?",
      "options": [
        {
          "text": "decide",
          "feedback": "Verb."
        },
        {
          "text": "decisive",
          "feedback": "Adjective."
        },
        {
          "text": "decided",
          "feedback": "That's the verb."
        },
        {
          "text": "the decision",
          "correct": true,
          "feedback": "Yes. From the verb decide."
        }
      ]
    },
    {
      "id": "register-contexts.p-transform",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Turning a casual post into a council report, what must change?",
      "options": [
        {
          "text": "Only the title",
          "feedback": "No."
        },
        {
          "text": "Only the first sentence",
          "feedback": "Throughout."
        },
        {
          "text": "Vocabulary, structure and tone throughout, keeping the facts",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The facts",
          "feedback": "Keep the facts accurate."
        }
      ]
    },
    {
      "id": "register-contexts.p-sort-register",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which form is each sentence most likely from?",
      "columns": [
        "Report",
        "Speech",
        "Online post"
      ],
      "rows": [
        {
          "label": "\"It is recommended that the policy be reviewed.\"",
          "answer": [
            0
          ]
        },
        {
          "label": "\"Friends, look around you.\"",
          "answer": [
            1
          ]
        },
        {
          "label": "\"Best day ever!!\"",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Register signals form.",
      "form": "table"
    },
    {
      "id": "register-contexts.p-fix-formal",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Nominalise for a report: \"We improved the canteen.\" (Start: \"The improvement…\")",
      "fields": [
        {
          "answers": [
            "The improvement of the canteen was completed.",
            "The improvement to the canteen was completed.",
            "The improvement of the canteen was made.",
            "The improvement to the canteen has been completed.",
            "The improvement of the canteen has been completed.",
            "The improvement to the canteen was made."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Verb → noun; impersonal.",
      "form": "fix"
    },
    {
      "id": "register-contexts.p-short-signals",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Name three features that signal a formal register in a report. [3]",
      "modelAnswer": "Nominalisation (e.g. the decision).\nThe passive voice or impersonal phrasing (e.g. it is recommended).\nPrecise, formal vocabulary with no contractions or slang.",
      "form": "short"
    },
    {
      "id": "register-contexts.p-write-report",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Rewrite for a council report: \"The festival was ace but loads of bins were overflowing and it was gross.\" [4]",
      "modelAnswer": "Replaces slang with formal vocabulary.\nUses impersonal structures.\nKeeps all the facts.\nAdds a recommendation, as a report would.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
