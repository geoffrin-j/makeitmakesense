import type { Topic } from "../../schema";

export const noteStyles: Topic = {
  id: "note-styles",
  title: "Notes in several styles",
  summary: "Building a personal note-taking toolkit for independent study: linear, Cornell, mind map, flow chart, comparison grid and annotated quotation bank, and choosing or combining styles for revision, research and exam preparation.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Preparing for an English exam, one student keeps a single notebook of continuous prose. Another has a quotation bank by theme, a flow chart of the plot and a comparison grid of characters."],
      question: {
        kind: "mcq",
        id: "note-styles.hook",
        question: "Why is the second approach stronger?",
        options: [
          { text: "Each style suits a different job, so information is easy to find and revise", correct: true, feedback: "Yes. A toolkit beats one style for everything." },
          { text: "It has more pages", feedback: "Organisation, not volume, is the point." },
          { text: "Prose notes are banned", feedback: "They're just less flexible." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**The toolkit:** **linear** (headings and bullets: quick, general); **Cornell** (cues + notes + summary: self-testing); **mind map** (connections between ideas); **flow chart** (sequences: plot, processes); **comparison grid** (texts, characters, sources side by side); **quotation bank** (short quotations by theme, each with a note on its effect).",
        "**Combine:** a mind map of a theme with a mini quotation bank on each branch.",
      ],
    },
    {
      type: "name-it",
      term: "Note-taking toolkit",
      statement: "A note-taking toolkit is a set of styles (linear, Cornell, mind map, flow chart, comparison grid, quotation bank), each suited to a different purpose. Independent learners choose or combine styles for the task: research, revision, essay planning or exam preparation.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "note-styles.bank",
        question: "What should each entry in a quotation bank include?",
        options: [
          { text: "A short exact quotation, where it's from, and a note on its effect or theme", correct: true, feedback: "Yes. Ready to use in an essay." },
          { text: "A whole page of text", feedback: "Too long to learn." },
          { text: "Only the page number", feedback: "Not enough to use." },
          { text: "Your opinion of the author", feedback: "Not useful for analysis." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Revision power:** turn notes into active recall: cover the right of Cornell notes, redraw a mind map from memory, or test yourself on the quotation bank.",
        "**Digital notes:** tags and search help, but the thinking (selecting, connecting, summarising) is what makes notes useful.",
      ],
    },
    {
      type: "trap",
      messages: ["A student highlights entire pages of a novel and calls it revision."],
      question: {
        kind: "mcq",
        id: "note-styles.highlight",
        question: "Why is this weak?",
        options: [
          { text: "Highlighting alone involves little thinking or selection, so it's hard to revise from", correct: true, feedback: "Yes. Transform information into notes you can test yourself on." },
          { text: "Highlighters are too bright", feedback: "Not the issue." },
          { text: "It's the best method", feedback: "It's passive." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Choose note styles to revise a novel for an exam on character and theme.",
      steps: [
        "Plot: a flow chart of key events.",
        "Characters: a comparison grid (traits, changes, key quotations).",
        "Themes: a mind map with a mini quotation bank on each branch; then self-test.",
      ],
      answer: "Flow chart for the plot, a character comparison grid, and theme mind maps with quotation banks, then active recall: redraw the mind maps from memory and test the quotations.",
    },
    {
      type: "explain-it",
      id: "note-styles.teach",
      prompt: "Teach it: why use several note-taking styles, and how do you choose?",
      modelAnswer:
        "Different styles suit different jobs: flow charts for sequences, comparison grids for comparing, mind maps for connections, Cornell notes for self-testing, and quotation banks for essays. Choose the style that fits what you need to do with the information, combine styles where useful, and turn notes into active recall rather than just rereading or highlighting.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "note-styles.exam-sort",
          question: "Which style suits each job?",
          columns: ["Flow chart", "Comparison grid", "Quotation bank"],
          rows: [
            { label: "Preparing evidence for an essay on a theme", answer: [2] },
            { label: "Comparing three characters' traits", answer: [1] },
            { label: "Remembering the order of plot events", answer: [0] },
          ],
          explanation: "Match style to purpose.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "note-styles.exam-tap",
          question: "Tap the part of this quotation-bank entry that explains the effect.",
          text: "\"a cage of silence\" (ch. 4) → [isolation; she feels trapped by what she can't say]",
          explanation: "The note explains the effect and theme.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "note-styles.exam-short",
          question: "Why is turning notes into active recall better than rereading them? [2]",
          modelAnswer: "Active recall makes you retrieve information from memory, which strengthens learning.\nIt shows what you don't yet know, so you can focus revision there.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Quotation bank", meaning: "Short quotations organised by theme, each with a note on its effect." }],
      points: [
        "Styles: linear, Cornell, mind map, flow chart, comparison grid, quotation bank.",
        "Choose or combine styles for the job.",
        "Turn notes into active recall.",
        "Thinking, not highlighting, makes notes useful.",
      ],
      mistakes: ["Don't mistake highlighting for note-taking."],
      examTips: ["A theme-based quotation bank is one of the best IGCSE literature and language revision tools."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "note-styles.p-flow",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which note style best shows the order of events in a novel?",
      "options": [
        {
          "text": "A mind map",
          "feedback": "That shows connections, not sequence."
        },
        {
          "text": "A flow chart",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A comparison grid",
          "feedback": "That's for comparing."
        },
        {
          "text": "A quotation bank",
          "feedback": "That's for evidence."
        }
      ]
    },
    {
      "id": "note-styles.p-active",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which revision method uses active recall?",
      "options": [
        {
          "text": "Looking at the cover",
          "feedback": "No."
        },
        {
          "text": "Covering your notes and testing yourself",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Copying notes neatly",
          "feedback": "Mostly passive."
        },
        {
          "text": "Rereading highlighted pages",
          "feedback": "Passive."
        }
      ]
    },
    {
      "id": "note-styles.p-tap-effect",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the part of the quotation-bank entry that explains the effect.",
      "text": "\"a cage of silence\" (ch. 4) → [isolation; she feels trapped]",
      "explanation": "The note explains the effect.",
      "form": "tap"
    },
    {
      "id": "note-styles.p-sort-style",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which style suits each job?",
      "columns": [
        "Comparison grid",
        "Quotation bank",
        "Cornell notes"
      ],
      "rows": [
        {
          "label": "Self-testing on key terms",
          "answer": [
            2
          ]
        },
        {
          "label": "Comparing three characters",
          "answer": [
            0
          ]
        },
        {
          "label": "Gathering evidence for a theme essay",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Match style to job.",
      "form": "table"
    },
    {
      "id": "note-styles.p-fix-quote",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Format as a quotation-bank entry: the quotation *a cage of silence* from chapter 4, theme isolation. Use: \"quote\" (ch. X) → theme",
      "fields": [
        {
          "answers": [
            "\"a cage of silence\" (ch. 4) → isolation",
            "\"a cage of silence\" (ch.4) → isolation",
            "\"A cage of silence\" (ch. 4) → isolation"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Exact quotation, source and theme.",
      "form": "fix"
    },
    {
      "id": "note-styles.p-short-toolkit",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is it useful to have several note-taking styles? [2]",
      "modelAnswer": "Different styles suit different jobs, such as sequences, comparisons or evidence.\nThe right style makes information easier to find and revise.",
      "form": "short"
    },
    {
      "id": "note-styles.p-write-plan",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Plan revision notes for a novel: name three note styles you'd use and what each would contain. [4]",
      "modelAnswer": "Names a style for the plot (e.g. flow chart) and its content.\nNames a style for characters (e.g. comparison grid) and its content.\nNames a style for themes or evidence (e.g. quotation bank) and its content.\nExplains how you'd use them for active recall.",
      "form": "writing"
    },
    {
      "id": "note-styles.p-st-notes",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Read the notes.\n\"Plot: 1. arrives at farm 2. finds letter 3. storm 4. leaves.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "note-styles.p-st-notes-1",
          "question": "Which style is this?",
          "options": [
            {
              "text": "Cornell notes",
              "feedback": "No."
            },
            {
              "text": "A flow chart or numbered sequence",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "A quotation bank",
              "feedback": "No."
            },
            {
              "text": "A comparison grid",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "note-styles.p-st-notes-2",
          "question": "Tap the turning point most likely to be key.",
          "text": "1. arrives at farm 2. [finds letter] 3. storm 4. leaves.",
          "explanation": "Finding the letter changes things.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "note-styles.p-st-notes-3",
          "question": "Suggest one more note style to add for themes. [1]",
          "modelAnswer": "E.g. a mind map of themes with a mini quotation bank on each branch.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
