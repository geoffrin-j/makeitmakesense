import type { Topic } from "../../schema";

export const embeddedClauses: Topic = {
  id: "embedded-clauses",
  title: "Embedded phrases and clauses",
  summary: "Packing detail into sentences without losing clarity: embedded relative clauses, appositives (a noun phrase renaming a noun), participle phrases in the middle of a sentence, and the punctuation that keeps them readable.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["\"Mr Adeyemi, a retired pilot who had flown across six continents, now spent his days growing tomatoes.\""],
      question: {
        kind: "mcq",
        id: "embedded-clauses.hook",
        question: "What does the middle section do?",
        options: [
          { text: "It's embedded between commas, adding rich detail without starting a new sentence", correct: true, feedback: "Yes. It also creates a striking contrast between his past and present." },
          { text: "It's a separate sentence", feedback: "It's embedded inside one sentence." },
          { text: "It should be deleted", feedback: "It adds meaning and contrast." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Appositive:** a noun phrase that renames the noun next to it: *Lagos, Nigeria's largest city, …*; *my sister, a nurse, …*.",
        "**Embedded relative clause:** *The house, which had stood empty for years, …*. **Embedded participle phrase:** *The dog, soaked to the skin, …*.",
        "**Punctuation:** extra information sits between a pair of commas, dashes or brackets. Both ends must be marked.",
      ],
    },
    {
      type: "name-it",
      term: "Embedding",
      statement: "Embedding places extra information inside a sentence, usually after the subject: appositives, relative clauses and participle phrases. The embedded part is marked off with a matching pair of commas, dashes or brackets. Embedding adds detail, creates contrasts and delays the main verb for suspense, but too much can confuse.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "embedded-clauses.appositive",
        question: "Which sentence contains an appositive?",
        options: [
          { text: "Ms Chen, our new coach, arrived early.", correct: true, feedback: "Yes. Our new coach renames Ms Chen." },
          { text: "Ms Chen arrived early.", feedback: "No extra phrase." },
          { text: "Ms Chen arrived early because of traffic.", feedback: "That's a subordinate clause at the end." },
          { text: "Arriving early, Ms Chen smiled.", feedback: "That's a fronted participle phrase." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Embedding for suspense:** *The letter, which she had hidden for twenty years beneath a loose floorboard in her grandmother's house, was gone.* The long delay makes *was gone* hit hard.",
        "**Clarity check:** if a reader loses track of the subject, split the sentence. One embedding per sentence is usually plenty.",
      ],
    },
    {
      type: "trap",
      messages: ["\"My brother, a talented musician plays in a band.\""],
      question: {
        kind: "mcq",
        id: "embedded-clauses.pair",
        question: "What's wrong?",
        options: [
          { text: "The appositive needs a closing comma: My brother, a talented musician, plays in a band.", correct: true, feedback: "Yes. Embedded parts need a matching pair." },
          { text: "Nothing", feedback: "The second comma is missing." },
          { text: "Remove both commas", feedback: "The appositive needs marking off." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Combine with an appositive and a relative clause: \"The bridge is in Kolkata. It is called the Howrah Bridge. It carries thousands of people a day.\"",
      steps: [
        "Choose the main clause: the Howrah Bridge carries thousands of people a day.",
        "Embed where it is: which stands in Kolkata (relative clause).",
        "Punctuate with a pair of commas.",
      ],
      answer: "The Howrah Bridge, which stands in Kolkata, carries thousands of people a day.",
    },
    {
      type: "explain-it",
      id: "embedded-clauses.teach",
      prompt: "Teach it: what is embedding, and how do you punctuate it?",
      modelAnswer:
        "Embedding means placing extra information inside a sentence, usually after the subject, such as an appositive that renames a noun, a relative clause beginning with who or which, or a participle phrase. The embedded part must be marked off with a matching pair of commas, dashes or brackets. It adds detail and can delay the main verb for suspense, but too much embedding makes sentences confusing.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "embedded-clauses.exam-sort",
          question: "What kind of embedded part is in bold?",
          columns: ["Appositive", "Relative clause", "Participle phrase"],
          rows: [
            { label: "The cat, **drenched and shivering**, crept indoors.", answer: [2] },
            { label: "Dr Rao, **a famous surgeon**, gave the talk.", answer: [0] },
            { label: "The book, **which I lost last year**, turned up.", answer: [1] },
          ],
          explanation: "Three ways to embed detail.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "embedded-clauses.exam-fix",
          question: "Add the missing comma: \"Our captain, the tallest player in the team scored twice.\"",
          fields: [{ answers: ["Our captain, the tallest player in the team, scored twice."], format: "sentence" }],
          explanation: "The appositive needs a closing comma.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "embedded-clauses.exam-tap",
          question: "Tap the two commas that mark off the embedded clause.",
          text: "The museum[,] which opened in 1902[,] attracts millions of visitors.",
          explanation: "A matching pair marks the embedded clause.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Appositive", meaning: "A noun phrase that renames the noun beside it (Ms Chen, our coach)." },
        { term: "Embedded clause", meaning: "A clause placed inside a sentence, often after the subject." },
      ],
      points: [
        "Embed: appositives, relative clauses, participle phrases.",
        "Always use a matching pair: commas, dashes or brackets.",
        "Embedding can delay the main verb for suspense.",
        "Clarity first: split overloaded sentences.",
      ],
      mistakes: ["Don't forget the closing comma."],
      examTips: ["Embedded detail shows sophisticated sentence control in IGCSE writing."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "embedded-clauses.p-appositive",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which sentence contains an appositive?",
      "options": [
        {
          "text": "Mr Bose, our new head teacher, spoke first.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Mr Bose spoke first.",
          "feedback": "No extra phrase."
        },
        {
          "text": "Mr Bose spoke because he was asked.",
          "feedback": "Subordinate clause."
        },
        {
          "text": "Speaking first, Mr Bose smiled.",
          "feedback": "Participle phrase."
        }
      ]
    },
    {
      "id": "embedded-clauses.p-pair",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is punctuated correctly?",
      "options": [
        {
          "text": "The bridge, which opened in 1990, is closing.",
          "correct": true,
          "feedback": "Yes. A matching pair of commas."
        },
        {
          "text": "The bridge which, opened in 1990, is closing.",
          "feedback": "Wrong position."
        },
        {
          "text": "The bridge which opened in 1990, is closing.",
          "feedback": "Unmatched comma."
        },
        {
          "text": "The bridge, which opened in 1990 is closing.",
          "feedback": "The closing comma is missing."
        }
      ]
    },
    {
      "id": "embedded-clauses.p-tap-commas",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two commas marking the embedded clause.",
      "text": "The dog[,] which was soaking wet[,] shook itself on the carpet.",
      "explanation": "A matching pair.",
      "form": "tap"
    },
    {
      "id": "embedded-clauses.p-fix-close",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Add the missing comma: \"Our coach, a former champion trains us every day.\"",
      "fields": [
        {
          "answers": [
            "Our coach, a former champion, trains us every day."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Close the appositive.",
      "form": "fix"
    },
    {
      "id": "embedded-clauses.p-short-embed",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain how embedding a long clause after the subject can create suspense, with an example. [2]",
      "modelAnswer": "It delays the main verb, so the reader waits for what happens.\nAn example, e.g. \"The letter, which she had hidden for twenty years beneath the floor, was gone.\"",
      "form": "short"
    },
    {
      "id": "embedded-clauses.p-st-sentence",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the sentence.\n\"Mrs Okafor, a retired engineer who had built bridges on three continents, now spent her days teaching her grandson to fish.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "embedded-clauses.p-st-sentence-1",
          "question": "What kind of embedded part is \"a retired engineer\"?",
          "options": [
            {
              "text": "A main clause",
              "feedback": "No."
            },
            {
              "text": "A participle phrase",
              "feedback": "No."
            },
            {
              "text": "An appositive",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "A question",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "embedded-clauses.p-st-sentence-2",
          "question": "Tap the two commas that mark off the embedded section.",
          "text": "Mrs Okafor[,] a retired engineer who had built bridges on three continents[,] now spent her days",
          "explanation": "A matching pair.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "embedded-clauses.p-st-sentence-3",
          "question": "What contrast does the embedding create? [2]",
          "modelAnswer": "It contrasts her impressive, global career with a quiet, simple present.\nThis suggests a change in her life and perhaps contentment with small, personal things.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
