import type { Topic } from "../../schema";

export const connectivesOpenings: Topic = {
  id: "connectives-openings",
  title: "Connectives and sentence openings",
  summary: "Choosing connectives that show the exact relationship between ideas (addition, contrast, cause, concession, sequence, example) and varying sentence openings for rhythm and emphasis.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["\"I went to the park. I saw my friend. I played football. I went home.\""],
      question: {
        kind: "mcq",
        id: "connectives-openings.hook",
        question: "Why does this read so flatly?",
        options: [
          { text: "Every sentence starts with I and nothing shows how the ideas connect", correct: true, feedback: "Yes. Varied openings and connectives give writing shape and flow." },
          { text: "The sentences are too long", feedback: "They're very short." },
          { text: "It's in the past tense", feedback: "The tense is fine." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Connectives show relationships:** addition (*furthermore*, *in addition*); contrast (*however*, *whereas*, *on the other hand*); cause and effect (*because*, *therefore*, *consequently*); **concession**, admitting a point before countering it (*although*, *despite*, *admittedly*); sequence (*subsequently*, *meanwhile*); example (*for instance*).",
        "Precise connectives make your thinking visible: *therefore* tells the reader a conclusion follows.",
      ],
    },
    {
      type: "name-it",
      term: "Connective",
      statement: "A connective is a word or phrase that links ideas and shows their relationship: addition, contrast, cause and effect, concession, sequence or example. Combined with varied sentence openings, connectives make writing flow and guide the reader.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "connectives-openings.concession",
        question: "Which sentence uses a concession?",
        options: [
          { text: "Admittedly, uniforms are expensive, but they reduce pressure to wear brands.", correct: true, feedback: "Yes. It admits a point against, then counters it." },
          { text: "Uniforms are expensive and uncomfortable.", feedback: "Just two points added." },
          { text: "Therefore, uniforms should stay.", feedback: "That's a conclusion." },
          { text: "For instance, blazers cost a lot.", feedback: "That's an example." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Vary openings:** with an adverb (*Silently, …*), an -ing or -ed verb (*Trembling, …*), a prepositional phrase (*Beneath the bridge, …*), a subordinate clause (*Although she was tired, …*), or a short dramatic sentence.",
        "**Openings control emphasis:** what comes first gets noticed. *Slowly, the door opened* stresses the slowness.",
      ],
    },
    {
      type: "trap",
      messages: ["\"It was raining, therefore we stayed inside.\""],
      question: {
        kind: "mcq",
        id: "connectives-openings.therefore",
        question: "What's wrong?",
        options: [
          { text: "Therefore links two sentences, so it needs a full stop or semicolon before it, not a comma", correct: true, feedback: "Yes. It was raining; therefore, we stayed inside. (Or use so with a comma.)" },
          { text: "Nothing", feedback: "A comma alone can't join two main clauses with therefore." },
          { text: "Therefore is the wrong relationship", feedback: "The cause-and-effect meaning is right; the punctuation isn't." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Improve: \"She was scared. She opened the door. She saw nothing. She relaxed.\"",
      steps: [
        "Vary the openings: an -ed word, a subordinate clause, an adverb.",
        "Use connectives to show the relationships (although, when).",
        "Keep one short sentence for emphasis.",
      ],
      answer: "Although she was scared, she opened the door. When she saw nothing, her shoulders dropped. Relieved, she laughed.",
    },
    {
      type: "explain-it",
      id: "connectives-openings.teach",
      prompt: "Teach it: why do connectives and varied sentence openings improve writing?",
      modelAnswer:
        "Connectives show the reader exactly how ideas relate, such as contrast with however or cause with therefore, so the argument or story is easier to follow. Varying sentence openings, for example with an adverb, a subordinate clause or a prepositional phrase, avoids a repetitive rhythm and lets the writer choose what to emphasise by putting it first.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "connectives-openings.exam-sort",
          question: "What does each connective show?",
          columns: ["Contrast", "Cause/effect", "Concession", "Example"],
          rows: [
            { label: "consequently", answer: [1] },
            { label: "for instance", answer: [3] },
            { label: "despite this", answer: [2] },
            { label: "whereas", answer: [0] },
          ],
          explanation: "Choose the connective for the exact relationship.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "connectives-openings.exam-fix",
          question: "Correct the punctuation: \"The bus was late, however we arrived on time.\"",
          fields: [{ answers: ["The bus was late; however, we arrived on time.", "The bus was late. However, we arrived on time."], format: "sentence" }],
          explanation: "However joins two main clauses: use a semicolon (or full stop) before it and a comma after.",
        },
        {
          format: "writing",
          kind: "written",
          id: "connectives-openings.exam-write",
          question: "Write three sentences about a storm, each starting differently: an adverb, a prepositional phrase and a subordinate clause. [3]",
          modelAnswer: "One sentence opens with an adverb followed by a comma.\nOne opens with a prepositional phrase (e.g. Across the bay, …).\nOne opens with a subordinate clause (e.g. As the wind rose, …).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Connective", meaning: "A word or phrase linking ideas and showing their relationship." },
        { term: "Concession", meaning: "Admitting a point before countering it (although, admittedly)." },
      ],
      points: [
        "Addition, contrast, cause/effect, concession, sequence, example.",
        "However/therefore between sentences: ; however, or . However,",
        "Vary openings: adverb, -ing/-ed, prepositional phrase, subordinate clause.",
        "First position = emphasis.",
      ],
      mistakes: ["Don't join two sentences with a comma + however/therefore."],
      examTips: ["A concession makes an argument sound fair and stronger."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "connectives-openings.p-concession",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which connective introduces a concession?",
      "options": [
        {
          "text": "Firstly",
          "feedback": "That shows sequence."
        },
        {
          "text": "Admittedly",
          "correct": true,
          "feedback": "Yes. It admits a point before countering it."
        },
        {
          "text": "Therefore",
          "feedback": "That shows a result."
        },
        {
          "text": "For example",
          "feedback": "That introduces an example."
        }
      ]
    },
    {
      "id": "connectives-openings.p-tap-contrast",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the connective that shows contrast.",
      "text": "The plan is cheap. [However], it would take years.",
      "explanation": "However shows contrast.",
      "form": "tap"
    },
    {
      "id": "connectives-openings.p-sort-connectives",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "What does each connective show?",
      "columns": [
        "Addition",
        "Contrast",
        "Cause/effect"
      ],
      "rows": [
        {
          "label": "furthermore",
          "answer": [
            0
          ]
        },
        {
          "label": "whereas",
          "answer": [
            1
          ]
        },
        {
          "label": "consequently",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Choose connectives for the exact relationship.",
      "form": "table"
    },
    {
      "id": "connectives-openings.p-fix-however",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the punctuation: \"It rained, however we still went.\"",
      "fields": [
        {
          "answers": [
            "It rained; however, we still went.",
            "It rained. However, we still went."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "However between main clauses: ; however, or . However,",
      "form": "fix"
    },
    {
      "id": "connectives-openings.p-fix-therefore",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the punctuation: \"The road was closed, therefore we took the train.\"",
      "fields": [
        {
          "answers": [
            "The road was closed; therefore, we took the train.",
            "The road was closed. Therefore, we took the train."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Therefore links two sentences.",
      "form": "fix"
    },
    {
      "id": "connectives-openings.p-fix-fronted",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Add the missing comma after the fronted adverbial: \"Without warning the lights went out.\"",
      "fields": [
        {
          "answers": [
            "Without warning, the lights went out."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A fronted adverbial is followed by a comma.",
      "form": "fix"
    },
    {
      "id": "connectives-openings.p-write-openings",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write four sentences about a busy train station, each starting in a different way. [4]",
      "modelAnswer": "One opens with an adverb or -ing/-ed word.\nOne opens with a prepositional phrase.\nOne opens with a subordinate clause.\nOne opens differently again, and all four are accurately punctuated.",
      "form": "writing"
    },
    {
      "id": "connectives-openings.p-st-connectives",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the extract.\n\"Uniforms are cheap. Furthermore, they look smart. However, some students find them uncomfortable.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "connectives-openings.p-st-connectives-1",
          "question": "What does each connective show?",
          "columns": [
            "Addition",
            "Contrast"
          ],
          "rows": [
            {
              "label": "Furthermore",
              "answer": [
                0
              ]
            },
            {
              "label": "However",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Addition and contrast.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "connectives-openings.p-st-connectives-2",
          "question": "What is the writer doing in the last sentence?",
          "options": [
            {
              "text": "Giving a statistic",
              "feedback": "No."
            },
            {
              "text": "Telling a story",
              "feedback": "No."
            },
            {
              "text": "Introducing the other side of the argument",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Concluding",
              "feedback": "Not yet."
            }
          ]
        },
        {
          "kind": "written",
          "id": "connectives-openings.p-st-connectives-3",
          "question": "Suggest a better connective than *Also* to introduce a result. [1]",
          "modelAnswer": "A result connective, e.g. therefore, consequently or as a result.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
