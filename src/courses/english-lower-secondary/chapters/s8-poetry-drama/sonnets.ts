import type { Topic } from "../../schema";

export const sonnets: Topic = {
  id: "sonnets",
  title: "Sonnets",
  summary: "The sonnet in depth: 14 lines in iambic pentameter, the Petrarchan (octave and sestet) and Shakespearean (three quatrains and a couplet) patterns, the volta or turn, and how poets use and break the form.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A sonnet spends twelve lines praising the beauty of summer, then its final two lines say the poet's words will keep the loved one alive longer than any summer."],
      question: {
        kind: "mcq",
        id: "sonnets.hook",
        question: "What happens in the last two lines?",
        options: [
          { text: "A turn: the poem shifts to a new idea or conclusion", correct: true, feedback: "Yes. That turn is called the volta, and it's central to the sonnet." },
          { text: "The poem repeats itself", feedback: "It moves to a new idea." },
          { text: "Nothing changes", feedback: "The final couplet shifts the argument." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Iambic pentameter:** ten syllables a line in five pairs, each an unstressed then stressed beat: *da-DUM da-DUM da-DUM da-DUM da-DUM*. It sounds like natural speech with a steady heartbeat.",
        "**Petrarchan (Italian) sonnet:** an **octave** (8 lines, ABBAABBA) presents a problem or idea; a **sestet** (6 lines) responds, after a volta at line 9.",
        "**Shakespearean (English) sonnet:** three **quatrains** (ABAB CDCD EFEF) develop the idea; a final **rhyming couplet** (GG) turns or concludes it.",
      ],
    },
    {
      type: "name-it",
      term: "Sonnet",
      statement: "A sonnet is a 14-line poem, traditionally in iambic pentameter and about love, with a volta (turn) where the thought shifts. Petrarchan sonnets divide into an octave and sestet; Shakespearean sonnets into three quatrains and a rhyming couplet.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "sonnets.couplet",
        question: "In a Shakespearean sonnet, where does the volta usually come?",
        options: [
          { text: "At the final rhyming couplet", correct: true, feedback: "Yes. The couplet often turns or sums up the argument." },
          { text: "At line 1", feedback: "That's the start." },
          { text: "There is no turn", feedback: "The volta is a key feature." },
          { text: "In the middle of every line", feedback: "That's a caesura." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Why choose a sonnet?** Its tight, traditional form suits intense feelings held under control, and arguments that build to a conclusion.",
        "**Breaking the form:** modern poets use sonnets for war, politics or grief, or break the rhyme or metre. A broken pattern can mirror a broken feeling; using a love form for a non-love subject can be ironic.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says any 14-line poem is automatically about love."],
      question: {
        kind: "mcq",
        id: "sonnets.love",
        question: "Is that right?",
        options: [
          { text: "No: love is traditional, but sonnets cover many subjects, and that choice can be meaningful", correct: true, feedback: "Yes. Ask why this poet chose the love form for their subject." },
          { text: "Yes, always", feedback: "Many sonnets are about war, faith, nature or politics." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Explain the effect of form: a modern sonnet about a refugee's journey follows the Shakespearean pattern, but its final couplet doesn't rhyme.",
      steps: [
        "Expectation: a Shakespearean sonnet ends with a neat, rhyming couplet that resolves.",
        "The poet breaks it: no rhyme, so no neat resolution.",
        "Effect: the journey (and the poem) doesn't reach a comfortable ending; the broken pattern mirrors an unresolved, unsettled life.",
      ],
      answer: "By denying the reader the expected rhyming couplet, the poet refuses a neat resolution: the broken form mirrors a journey that hasn't ended and a life that remains unsettled.",
    },
    {
      type: "explain-it",
      id: "sonnets.teach",
      prompt: "Teach it: compare the Petrarchan and Shakespearean sonnet.",
      modelAnswer:
        "Both have 14 lines, usually in iambic pentameter, and a volta where the thought turns. A Petrarchan sonnet splits into an octave of eight lines that presents a problem and a sestet of six that responds, with the volta at line 9. A Shakespearean sonnet has three quatrains rhyming ABAB CDCD EFEF that develop an idea, and a final rhyming couplet that turns or concludes it.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "sonnets.exam-sort",
          question: "Petrarchan or Shakespearean?",
          columns: ["Petrarchan", "Shakespearean"],
          rows: [
            { label: "Octave and sestet", answer: [0] },
            { label: "Ends with a rhyming couplet", answer: [1] },
            { label: "Volta at line 9", answer: [0] },
            { label: "Three quatrains", answer: [1] },
          ],
          explanation: "Two traditions, two shapes.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "sonnets.exam-tap",
          question: "Tap the word that most often signals a volta.",
          text: "For years I thought that love was only pain; [But] now I see it was the pain that taught.",
          explanation: "But (or yet) often marks the turn.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "sonnets.exam-short",
          question: "Why might a poet write about grief in a strict sonnet form? [2]",
          modelAnswer: "The tight, controlled form can show the speaker trying to contain or order overwhelming feelings.\nThe volta can mark a shift in the grief, such as from despair to acceptance.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Iambic pentameter", meaning: "Ten syllables per line in five da-DUM beats." },
        { term: "Volta", meaning: "The turn in a sonnet where the thought shifts." },
        { term: "Octave / sestet", meaning: "The 8-line and 6-line sections of a Petrarchan sonnet." },
      ],
      points: [
        "14 lines; traditionally about love.",
        "Petrarchan: octave (ABBAABBA) + sestet; volta at line 9.",
        "Shakespearean: ABAB CDCD EFEF GG; volta at the couplet.",
        "Breaking the form can mirror meaning.",
      ],
      mistakes: ["Don't assume every sonnet is about love."],
      examTips: ["Always ask: why this form for this subject?"],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "sonnets.p-lines",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many lines are in a sonnet?",
      "options": [
        {
          "text": "14",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "10",
          "feedback": "That's the syllables per line in iambic pentameter."
        },
        {
          "text": "16",
          "feedback": "No."
        },
        {
          "text": "12",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "sonnets.p-volta",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is a volta?",
      "options": [
        {
          "text": "The turn in a sonnet where the thought shifts",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A type of rhyme",
          "feedback": "No."
        },
        {
          "text": "A stage direction",
          "feedback": "No."
        },
        {
          "text": "A ten-syllable line",
          "feedback": "That's iambic pentameter."
        }
      ]
    },
    {
      "id": "sonnets.p-shakespearean",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which rhyme scheme belongs to a Shakespearean sonnet?",
      "options": [
        {
          "text": "No rhyme",
          "feedback": "Sonnets traditionally rhyme."
        },
        {
          "text": "ABAB CDCD EFEF GG",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "ABBAABBA CDECDE",
          "feedback": "That's a Petrarchan pattern."
        },
        {
          "text": "AABB AABB AABB",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "sonnets.p-tap-turn",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that signals the volta.",
      "text": "I thought all hope had gone; [yet] now I see the spring.",
      "explanation": "Yet often marks the turn.",
      "form": "tap"
    },
    {
      "id": "sonnets.p-sort-type",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Petrarchan or Shakespearean?",
      "columns": [
        "Petrarchan",
        "Shakespearean"
      ],
      "rows": [
        {
          "label": "Octave and sestet",
          "answer": [
            0
          ]
        },
        {
          "label": "Final rhyming couplet",
          "answer": [
            1
          ]
        },
        {
          "label": "Three quatrains",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Two sonnet forms.",
      "form": "table"
    },
    {
      "id": "sonnets.p-fix-count",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the number of syllables in a line of iambic pentameter.",
      "fields": [
        {
          "answers": [
            "10",
            "ten"
          ],
          "format": "text"
        }
      ],
      "explanation": "Five pairs of syllables = ten.",
      "form": "fix"
    },
    {
      "id": "sonnets.p-fix-scheme",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the rhyme scheme of the final two lines of a Shakespearean sonnet (two letters).",
      "fields": [
        {
          "answers": [
            "GG"
          ],
          "format": "text"
        }
      ],
      "explanation": "The final couplet rhymes GG.",
      "form": "fix"
    },
    {
      "id": "sonnets.p-short-form",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why might a poet use the strict sonnet form to write about grief? [2]",
      "modelAnswer": "The controlled form can show the speaker trying to contain overwhelming feelings.\nThe volta can mark a shift, such as from despair to acceptance.",
      "form": "short"
    },
    {
      "id": "sonnets.p-write-couplet",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a rhyming couplet that could end a sonnet about a friendship that survived an argument. [3]",
      "modelAnswer": "Writes exactly two lines, like a sonnet's final couplet.\nThe two lines rhyme with each other.\nThe couplet concludes or turns the idea (the friendship surviving).",
      "form": "writing"
    },
    {
      "id": "sonnets.p-st-sonnet",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Read the description of a poem.\n\"Fourteen lines. Three quatrains describe a storm; the final rhyming couplet says the storm has made the speaker stronger.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "sonnets.p-st-sonnet-1",
          "question": "Which kind of sonnet is it?",
          "options": [
            {
              "text": "Shakespearean",
              "correct": true,
              "feedback": "Yes. Three quatrains and a couplet."
            },
            {
              "text": "Petrarchan",
              "feedback": "That has an octave and sestet."
            },
            {
              "text": "Ballad",
              "feedback": "No."
            },
            {
              "text": "Haiku",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "sonnets.p-st-sonnet-2",
          "question": "Tap where the volta comes.",
          "text": "Three quatrains describe a storm; [the final rhyming couplet] says the storm has made the speaker stronger.",
          "explanation": "The couplet turns the idea.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "sonnets.p-st-sonnet-3",
          "question": "What is the effect of the turn? [1]",
          "modelAnswer": "It shifts from describing the storm to a hopeful conclusion about the speaker's strength.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
