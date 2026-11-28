import type { Topic } from "../../schema";

export const noteTaking: Topic = {
  id: "note-taking",
  title: "Note-taking",
  summary: "Notes for research and revision: Cornell notes, mind maps and tables; taking notes while listening; combining several sources; recording sources and avoiding plagiarism.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A student researching coral reefs copies a paragraph from a website into a project and doesn't say where it came from."],
      question: {
        kind: "mcq",
        id: "note-taking.hook",
        question: "What is the problem?",
        options: [
          { text: "It's plagiarism: presenting someone else's words as your own", correct: true, feedback: "Yes. Notes in your own words, with the source recorded, prevent it." },
          { text: "Websites are always wrong", feedback: "Many are reliable; the problem is copying." },
          { text: "Nothing: it's on the internet", feedback: "Online text still belongs to its writer." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Cornell notes:** divide the page. Notes on the right; key questions or words on the left; a short summary at the bottom. Great for revision: cover the right side and test yourself.",
        "**Mind map:** one topic in the centre, branches for subtopics. **Table:** for comparing sources or ideas.",
        "**Listening notes:** you can't pause a speaker, so write key words, numbers and names; use symbols; tidy them up straight afterwards.",
      ],
    },
    {
      type: "name-it",
      term: "Research notes",
      statement: "Research notes record key information from one or more sources in your own words, organised for a purpose (Cornell notes, mind maps, tables). Always record each source (title, author or website, date) and put any exact words you copy in quotation marks.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "note-taking.cornell",
        question: "In Cornell notes, what goes at the bottom of the page?",
        options: [
          { text: "A short summary of the page in your own words", correct: true, feedback: "Yes. Summarising checks you've understood." },
          { text: "A copied paragraph", feedback: "Never copy without quotation marks." },
          { text: "Your name only", feedback: "The bottom section is the summary." },
          { text: "Drawings", feedback: "The bottom is for the summary." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Combining sources:** use one heading per subtopic and add points from each source under it, marking which source each came from (A, B, C). Note where sources agree or disagree.",
        "**Check reliability:** who wrote it, when, and why? Prefer sources you can confirm elsewhere.",
      ],
    },
    {
      type: "trap",
      messages: ["During a talk, a student tries to write down every word the speaker says, falls behind, and misses the main points."],
      question: {
        kind: "mcq",
        id: "note-taking.listening",
        question: "What should they do instead?",
        options: [
          { text: "Listen for main points and signposts (firstly, the key thing is), and write key words only", correct: true, feedback: "Yes. Speakers signal the important parts." },
          { text: "Write faster", feedback: "Nobody can write every word." },
          { text: "Stop taking notes", feedback: "Selective notes are still valuable." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Make combined notes on \"threats to coral reefs\": Source A: \"Rising sea temperatures cause bleaching.\" Source B: \"Pollution and overfishing damage reefs; warmer water is the biggest threat.\"",
      steps: [
        "One heading: Threats to coral reefs.",
        "List each threat with its source label.",
        "Note where the sources agree.",
      ],
      answer: "Threats to coral reefs\n• warmer seas → bleaching (A, B: biggest threat)\n• pollution (B)\n• overfishing (B)\nSources: A = …, B = … (title, site, date)",
    },
    {
      type: "explain-it",
      id: "note-taking.teach",
      prompt: "Teach it: how can you take research notes from several sources without plagiarising?",
      modelAnswer:
        "Write notes in your own words as key words and phrases, not copied sentences. Organise them under subtopic headings and label which source each point came from. Record every source's title, author or website and date, and if you do copy exact words, put them in quotation marks and note where they came from.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "note-taking.exam-sort",
          question: "Which note-taking method suits each job?",
          columns: ["Cornell notes", "Mind map", "Table"],
          rows: [
            { label: "Revising a history lesson by testing yourself", answer: [0] },
            { label: "Comparing three sources' views", answer: [2] },
            { label: "Brainstorming everything about volcanoes", answer: [1] },
          ],
          explanation: "Cornell for revision; tables for comparison; mind maps for brainstorming.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "note-taking.exam-tap",
          question: "Tap the signpost phrase that tells a listener a main point is coming.",
          text: "There are many reasons, but [the most important] is cost.",
          explanation: "The most important signals a key point.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "note-taking.exam-short",
          question: "What is plagiarism, and give two ways to avoid it. [3]",
          modelAnswer: "Plagiarism is presenting someone else's words or ideas as your own.\nWrite notes and final work in your own words.\nRecord your sources and use quotation marks for any exact words you copy.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Cornell notes", meaning: "Notes with a cue column, a notes column and a summary at the bottom." },
        { term: "Plagiarism", meaning: "Presenting someone else's words or ideas as your own." },
      ],
      points: [
        "Methods: Cornell (revision), mind map (brainstorm), table (compare).",
        "Listening: key words, numbers, names; listen for signposts.",
        "Several sources: headings + source labels; note agreement.",
        "Record sources; quotation marks for copied words.",
      ],
      mistakes: ["Don't copy without quotation marks and a source."],
      examTips: ["Good notes make summary and comparison questions much easier."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "note-taking.p-plagiarism",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is plagiarism?",
      "options": [
        {
          "text": "Making notes",
          "feedback": "Notes are fine."
        },
        {
          "text": "Presenting someone else's words or ideas as your own",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Writing a summary",
          "feedback": "Not if it's in your own words."
        },
        {
          "text": "Quoting with a source",
          "feedback": "That's correct practice."
        }
      ]
    },
    {
      "id": "note-taking.p-cornell",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is the left-hand column of Cornell notes for?",
      "options": [
        {
          "text": "Key questions or cue words to test yourself",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The date",
          "feedback": "Not mainly."
        },
        {
          "text": "Drawings only",
          "feedback": "No."
        },
        {
          "text": "Copied paragraphs",
          "feedback": "Never copy without quotation marks."
        }
      ]
    },
    {
      "id": "note-taking.p-tap-signpost",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the signpost that shows a key point is coming.",
      "text": "There are several causes, but [the main one] is pollution.",
      "explanation": "The main one signals the key point.",
      "form": "tap"
    },
    {
      "id": "note-taking.p-sort-methods",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which note-taking method suits each job?",
      "columns": [
        "Cornell notes",
        "Mind map",
        "Table"
      ],
      "rows": [
        {
          "label": "Comparing two websites' claims",
          "answer": [
            2
          ]
        },
        {
          "label": "Revising by covering and testing",
          "answer": [
            0
          ]
        },
        {
          "label": "Brainstorming a topic",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Match the method to the job.",
      "form": "table"
    },
    {
      "id": "note-taking.p-fix-quote",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Punctuate the copied words correctly: According to the website, bees are vital to farming.",
      "fields": [
        {
          "answers": [
            "According to the website, \"bees are vital to farming\".",
            "According to the website, \"bees are vital to farming.\""
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Exact copied words go in quotation marks.",
      "form": "fix"
    },
    {
      "id": "note-taking.p-short-sources",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why should you record your sources when taking notes? Give two reasons. [2]",
      "modelAnswer": "So you can find the information again or check it.\nSo you can credit the source and avoid plagiarism.",
      "form": "short"
    },
    {
      "id": "note-taking.p-write-notes",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Make Cornell-style notes (cue words, notes and a one-sentence summary) on: \"Volcanoes form where plates meet. Magma rises through cracks and erupts as lava. Eruptions can create new land.\" [4]",
      "modelAnswer": "Includes cue words or questions (e.g. Where? How? Effects?).\nNotes the location of volcanoes at plate boundaries.\nNotes the process (magma rising, lava erupting) and the result (new land).\nAdds a one-sentence summary in own words.",
      "form": "writing"
    },
    {
      "id": "note-taking.p-st-source",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Read the student's notes.\n\"Rainforests: home to 50% of species (website: WildWorld, 2024). 'The lungs of the planet' (quote from same site).\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "note-taking.p-st-source-1",
          "question": "What has the student done well?",
          "options": [
            {
              "text": "Written in full sentences",
              "feedback": "They used brief notes."
            },
            {
              "text": "Copied a whole page",
              "feedback": "They didn't."
            },
            {
              "text": "Ignored the source",
              "feedback": "They recorded it."
            },
            {
              "text": "Recorded the source and used quotation marks for copied words",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "note-taking.p-st-source-2",
          "question": "Tap the copied phrase.",
          "text": "['The lungs of the planet'] (quote from same site)",
          "explanation": "Copied words are in quotation marks.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "note-taking.p-st-source-3",
          "question": "Why are notes like these helpful later? [1]",
          "modelAnswer": "They're short and organised, and the source can be found and credited.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
