import type { Topic } from "../../schema";

export const emphaticConnectives: Topic = {
  id: "emphatic-connectives",
  title: "Connectives that emphasise",
  summary: "Using connectives and phrases that add weight and nuance (above all, indeed, crucially, more importantly, nevertheless, even so, in fact) to emphasise, qualify and concede points in arguments.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"Uniforms are cheap. Also, they reduce bullying.\"\n(b) \"Uniforms are cheap. More importantly, they reduce bullying.\""],
      question: {
        kind: "mcq",
        id: "emphatic-connectives.hook",
        question: "What does (b) add?",
        options: [
          { text: "It ranks the ideas, showing the second point matters more", correct: true, feedback: "Yes. Emphatic connectives show the weight of each idea." },
          { text: "Nothing: they're the same", feedback: "Also just adds; more importantly ranks." },
          { text: "It makes it informal", feedback: "It's actually more formal." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**To emphasise:** *above all, crucially, more importantly, indeed, in fact, especially, significantly*.",
        "**To concede then counter:** *admittedly…, nevertheless…*; *granted…, even so…*; *while it is true that…, …*. **To qualify** (soften a claim): *to some extent, in most cases, arguably*.",
      ],
    },
    {
      type: "name-it",
      term: "Emphatic and qualifying connectives",
      statement: "Emphatic connectives (above all, crucially, indeed) signal which points matter most; concessive connectives (admittedly, nevertheless, even so) acknowledge another view before countering it; qualifiers (arguably, in most cases) make claims more precise and defensible.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "emphatic-connectives.nevertheless",
        question: "\"The new park was expensive. ___, it has transformed the neighbourhood.\" Which fits best?",
        options: [
          { text: "Nevertheless", correct: true, feedback: "Yes. It concedes the cost, then insists on the benefit." },
          { text: "Furthermore", feedback: "That adds, but the ideas contrast." },
          { text: "Therefore", feedback: "The cost doesn't cause the transformation." },
          { text: "For example", feedback: "It isn't an example." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Why qualify?** *All teenagers are addicted to phones* is easy to knock down; *Many teenagers arguably spend too long on their phones* is precise and harder to dispute. Qualifiers make you sound thoughtful, not weak.",
        "**Don't overdo emphasis:** if every point is *crucially* important, none stands out.",
      ],
    },
    {
      type: "trap",
      messages: ["\"Crucially, the canteen sells crisps. Crucially, it opens at noon. Crucially, it has blue chairs.\""],
      question: {
        kind: "mcq",
        id: "emphatic-connectives.overuse",
        question: "What's the problem?",
        options: [
          { text: "Emphasis on everything means emphasis on nothing, and some points are trivial", correct: true, feedback: "Yes. Save emphatic connectives for your strongest points." },
          { text: "Crucially is spelt wrong", feedback: "Spelling is fine." },
          { text: "Nothing", feedback: "The repetition weakens it." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Improve the argument: \"Homework is useful. Students get tired. All students hate it.\"",
      steps: [
        "Concede the benefit, then counter with a contrasting connective.",
        "Qualify the overgeneralisation (all students).",
        "Add emphasis to the strongest point.",
      ],
      answer: "Admittedly, homework can be useful. Nevertheless, many students find that it leaves them exhausted, and, crucially, it can crowd out sleep.",
    },
    {
      type: "explain-it",
      id: "emphatic-connectives.teach",
      prompt: "Teach it: how can connectives make an argument more sophisticated?",
      modelAnswer:
        "Emphatic connectives such as above all or crucially show the reader which points matter most. Concessive pairs such as admittedly… nevertheless let you acknowledge the other side before countering it, which makes you sound fair. Qualifiers such as arguably or in most cases make claims precise and harder to dispute. Use emphasis sparingly so it keeps its power.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "emphatic-connectives.exam-sort",
          question: "What does each connective do?",
          columns: ["Emphasise", "Concede", "Qualify"],
          rows: [
            { label: "above all", answer: [0] },
            { label: "admittedly", answer: [1] },
            { label: "arguably", answer: [2] },
            { label: "indeed", answer: [0] },
          ],
          explanation: "Emphasis, concession and qualification each have their own words.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "emphatic-connectives.exam-fix",
          question: "Qualify the claim with *many*: \"Teenagers spend too long online.\"",
          fields: [{ answers: ["Many teenagers spend too long online."], format: "sentence" }],
          explanation: "Many makes the claim precise rather than a generalisation.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "emphatic-connectives.exam-tap",
          question: "Tap the connective that counters the concession.",
          text: "Granted, the trip is expensive. [Even so], it is worth every penny.",
          explanation: "Even so turns from the concession to the counter-argument.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Concession", meaning: "Admitting a point before countering it." },
        { term: "Qualifier", meaning: "A word or phrase that limits a claim to make it precise (arguably, in most cases)." },
      ],
      points: [
        "Emphasise: above all, crucially, indeed, more importantly.",
        "Concede → counter: admittedly… nevertheless; granted… even so.",
        "Qualify: arguably, to some extent, in most cases.",
        "Use emphasis sparingly.",
      ],
      mistakes: ["Don't make everything \"crucial\".", "Don't overgeneralise (all, always, never)."],
      examTips: ["Concession and qualification mark a mature, balanced argument."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "emphatic-connectives.p-emphasis",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which connective emphasises the most important point?",
      "options": [
        {
          "text": "For example",
          "feedback": "That gives an example."
        },
        {
          "text": "Above all",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Then",
          "feedback": "That shows sequence."
        },
        {
          "text": "Also",
          "feedback": "That just adds."
        }
      ]
    },
    {
      "id": "emphatic-connectives.p-qualify",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence uses a qualifier to make a claim more precise?",
      "options": [
        {
          "text": "All students spend too long online.",
          "feedback": "A generalisation."
        },
        {
          "text": "Students spend too long online!",
          "feedback": "No qualifier."
        },
        {
          "text": "Students always spend too long online.",
          "feedback": "Absolute."
        },
        {
          "text": "Many students arguably spend too long online.",
          "correct": true,
          "feedback": "Yes. Many and arguably limit the claim."
        }
      ]
    },
    {
      "id": "emphatic-connectives.p-tap-concede",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the connective that counters the concession.",
      "text": "Admittedly, the trip is long. [Nevertheless], it is worth it.",
      "explanation": "Nevertheless turns to the counter-argument.",
      "form": "tap"
    },
    {
      "id": "emphatic-connectives.p-sort-jobs",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "What does each connective do?",
      "columns": [
        "Emphasise",
        "Concede",
        "Qualify"
      ],
      "rows": [
        {
          "label": "crucially",
          "answer": [
            0
          ]
        },
        {
          "label": "granted",
          "answer": [
            1
          ]
        },
        {
          "label": "to some extent",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Connectives with different jobs.",
      "form": "table"
    },
    {
      "id": "emphatic-connectives.p-fix-nevertheless",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Join with *nevertheless*: \"The film was long. It was gripping.\"",
      "fields": [
        {
          "answers": [
            "The film was long; nevertheless, it was gripping.",
            "The film was long. Nevertheless, it was gripping."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Semicolon or full stop before; comma after.",
      "form": "fix"
    },
    {
      "id": "emphatic-connectives.p-fix-qualify",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Qualify the claim with *most*: \"Teenagers prefer texting to calling.\"",
      "fields": [
        {
          "answers": [
            "Most teenagers prefer texting to calling."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Most makes the claim precise.",
      "form": "fix"
    },
    {
      "id": "emphatic-connectives.p-fix-emphasis",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Start the second sentence with *Crucially*: \"The plan is cheap. It is safe.\"",
      "fields": [
        {
          "answers": [
            "The plan is cheap. Crucially, it is safe."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Crucially emphasises the stronger point.",
      "form": "fix"
    },
    {
      "id": "emphatic-connectives.p-short-concede",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why conceding a point can make an argument stronger, with an example. [3]",
      "modelAnswer": "It shows the writer has considered other views, so they seem fair.\nThis builds the reader's trust.\nAn example, e.g. \"Admittedly, uniforms cost money; nevertheless, they reduce bullying.\"",
      "form": "short"
    },
    {
      "id": "emphatic-connectives.p-write-argue",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a paragraph (4 sentences) on homework using *admittedly*, *nevertheless* and *above all*. [4]",
      "modelAnswer": "Uses admittedly to concede a point.\nUses nevertheless to counter it.\nUses above all to emphasise the strongest point.\nThe argument is clear and logically ordered.",
      "form": "writing"
    },
    {
      "id": "emphatic-connectives.p-st-argument",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Read the paragraph.\n\"All teenagers are lazy. Also, phones are bad. Also, school is boring.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "emphatic-connectives.p-st-argument-1",
          "question": "Tap the generalisation that needs qualifying.",
          "text": "[All teenagers are lazy]. Also, phones are bad.",
          "explanation": "All teenagers is an overgeneralisation.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "emphatic-connectives.p-st-argument-2",
          "question": "Which revision is most sophisticated?",
          "options": [
            {
              "text": "\"Also, also, also.\"",
              "feedback": "No."
            },
            {
              "text": "\"Many teenagers, arguably, struggle with motivation; crucially, phones may be part of the problem.\"",
              "correct": true,
              "feedback": "Yes. Qualified and emphatic."
            },
            {
              "text": "\"All teenagers are really lazy.\"",
              "feedback": "Still a generalisation."
            },
            {
              "text": "\"Teenagers!!!\"",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "written",
          "id": "emphatic-connectives.p-st-argument-3",
          "question": "Explain two ways the original paragraph could be improved. [2]",
          "modelAnswer": "Qualify generalisations (many, arguably) to make claims precise and defensible.\nReplace repeated \"Also\" with connectives that show relationships and emphasis (crucially, however).",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
