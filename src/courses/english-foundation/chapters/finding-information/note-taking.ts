import type { Topic } from "../../schema";

export const noteTaking: Topic = {
  id: "note-taking",
  title: "Note-taking",
  summary: "Turning reading (or listening) into useful notes: key words not sentences, headings and bullets, abbreviations and symbols, your own words, and choosing a layout to suit the purpose.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A student researching volcanoes copies out three whole pages from a website, word for word."],
      question: {
        kind: "mcq",
        id: "note-taking.hook",
        question: "Why are these poor notes?",
        options: [
          { text: "They're too long to use, and copying doesn't show what matters", correct: true, feedback: "Yes. Good notes pick out only the key points, briefly, in your own words." },
          { text: "They're too short", feedback: "The opposite." },
          { text: "Websites can't be used", feedback: "They can; the copying is the problem." },
          { text: "Nothing: more is better", feedback: "Notes should be selective." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Note-taking",
      statement: "Note-taking means recording only the key information from a text or talk, briefly and in your own words, using key words, headings, bullet points, abbreviations and symbols, in a layout that suits your purpose.",
    },
    {
      type: "chat",
      messages: [
        "**Know your purpose first:** what do you need? (\"Causes of eruptions\" means skip the history.)",
        "**Key words, not sentences:** \"lava = melted rock above ground\". **Symbols:** → (leads to), = (means), + (and), ↑ (increase). **Abbreviations:** e.g., approx., temp.",
        "**Layouts:** bullet lists under headings; a spider diagram for one topic; a table for comparing (e.g. two animals); a timeline for events.",
        "**Note the source** (title, website, page) so you can find it again and avoid copying.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "note-taking.best",
        question: "Text: \"Volcanoes erupt when pressure from gas and molten rock builds up beneath the Earth's surface.\" Which is the best note?",
        options: [
          { text: "eruption ← pressure (gas + molten rock) under surface", correct: true, feedback: "Yes. Key words and symbols, in a few seconds." },
          { text: "Volcanoes erupt when pressure from gas and molten rock builds up beneath the Earth's surface.", feedback: "That's copying the whole sentence." },
          { text: "volcanoes are cool", feedback: "An opinion, not the information." },
          { text: "rock", feedback: "Too little to be useful." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Comparing lions and cheetahs, a student writes one long paragraph of notes."],
      question: {
        kind: "mcq",
        id: "note-taking.layout",
        question: "Which layout would work better?",
        options: [
          { text: "A table with a column for each animal and rows for speed, diet and habitat", correct: true, feedback: "Yes. A table suits comparison: similarities and differences jump out." },
          { text: "A longer paragraph", feedback: "Harder to compare." },
          { text: "A poem", feedback: "No." },
          { text: "No notes", feedback: "Notes help you organise the comparison." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Make notes on: \"Bees are vital to farming. They pollinate about a third of the crops we eat. However, bee numbers are falling because of pesticides, habitat loss and disease.\"",
      steps: [
        "Purpose: why bees matter and why they're declining. Two headings.",
        "Under each heading, key words with symbols.",
        "Leave out anything that isn't needed.",
      ],
      answer: "Why bees matter\n• pollinate approx. 1/3 of food crops\nWhy numbers ↓\n• pesticides\n• habitat loss\n• disease",
    },
    {
      type: "explain-it",
      id: "note-taking.teach",
      prompt: "Teach it: give four tips for taking good notes.",
      modelAnswer:
        "Decide your purpose first so you only note what's relevant. Write key words, not full sentences, in your own words. Use headings, bullet points, symbols (→, =) and abbreviations to save time. Choose a layout that suits the purpose, such as a table for comparing, and record the source.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "note-taking.exam-sort",
          question: "Which layout suits each purpose?",
          columns: ["Table", "Timeline", "Spider diagram"],
          rows: [
            { label: "Comparing two countries", answer: [0] },
            { label: "Events in a scientist's life", answer: [1] },
            { label: "Everything you know about the ocean", answer: [2] },
          ],
          explanation: "Comparisons → table; events in order → timeline; one topic brainstorm → spider.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "note-taking.exam-symbol",
          question: "In notes, what does → usually mean?",
          options: [
            { text: "leads to / causes", correct: true, feedback: "Yes." },
            { text: "is the same as", feedback: "That's =." },
            { text: "and", feedback: "That's +." },
            { text: "decreases", feedback: "That's ↓." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "note-taking.exam-short",
          question: "Turn this into brief notes (key words only): \"The Amazon rainforest produces large amounts of oxygen, is home to millions of species, and is threatened by logging and farming.\" [3]",
          modelAnswer: "A note on oxygen, e.g. produces lots of oxygen.\nA note on species, e.g. home to millions of species.\nA note on threats, e.g. threats → logging + farming.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Notes", meaning: "A brief record of key information, in key words and your own words." }],
      points: [
        "Purpose first; note only what's relevant.",
        "Key words, symbols (→ = + ↑ ↓), abbreviations (e.g., approx.).",
        "Layouts: headings + bullets, spider, table (comparing), timeline (events).",
        "Record the source.",
      ],
      mistakes: ["Don't copy whole sentences.", "Don't write notes you can't understand later."],
      examTips: ["Good notes make summaries easy: the key points are already picked out."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "note-taking.p-nt-keywords",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What should good notes mostly contain?",
      "options": [
        {
          "text": "Your opinions",
          "feedback": "Notes record the information."
        },
        {
          "text": "Whole copied sentences",
          "feedback": "Copying is slow and doesn't pick out what matters."
        },
        {
          "text": "Key words and phrases",
          "correct": true,
          "feedback": "Yes. Notes keep only the important words."
        },
        {
          "text": "Every detail",
          "feedback": "Notes are selective."
        }
      ]
    },
    {
      "id": "note-taking.p-nt-equals",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In notes, what does = usually stand for?",
      "options": [
        {
          "text": "means / is the same as",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "leads to",
          "feedback": "That's →."
        },
        {
          "text": "increases",
          "feedback": "That's ↑."
        },
        {
          "text": "and",
          "feedback": "That's +."
        }
      ]
    },
    {
      "id": "note-taking.p-nt-purpose",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You need notes on how plastic harms sea birds. A paragraph describes the history of plastic. What should you do?",
      "options": [
        {
          "text": "Skip it: it isn't relevant to your purpose",
          "correct": true,
          "feedback": "Yes. Your purpose decides what goes in your notes."
        },
        {
          "text": "Note every date",
          "feedback": "Dates in plastic's history don't answer your question."
        },
        {
          "text": "Copy it all in case",
          "feedback": "Notes are selective."
        },
        {
          "text": "Stop reading the text",
          "feedback": "Keep reading: later parts may be relevant."
        }
      ]
    },
    {
      "id": "note-taking.p-short-tips",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two ways to make notes quicker to write. [2]",
      "modelAnswer": "Use abbreviations (e.g. approx., e.g.) or symbols (→, =, +).\nWrite key words instead of full sentences.",
      "form": "short"
    },
    {
      "id": "note-taking.p-short-notes",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Make brief notes on: \"Camels can survive many days without water. Their humps store fat, not water, which they use for energy.\" [2]",
      "modelAnswer": "A note on survival, e.g. camels: many days without water.\nA note on humps, e.g. hump = fat (not water) → energy.",
      "form": "short"
    },
    {
      "id": "note-taking.p-short-layout",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why a table is a good layout for notes comparing two planets, and name the rows you would use. [3]",
      "modelAnswer": "A table puts the two planets side by side, so similarities and differences are easy to see.\nIt keeps the same headings for each planet, so nothing is missed.\nSuitable rows named, e.g. size, distance from the Sun, temperature, number of moons.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
