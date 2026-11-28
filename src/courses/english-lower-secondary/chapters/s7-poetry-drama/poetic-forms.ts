import type { Topic } from "../../schema";

export const poeticForms: Topic = {
  id: "poetic-forms",
  title: "Poetic forms",
  summary: "How a poem's shape carries meaning: stanzas, rhyme schemes (ABAB), rhythm, enjambment and caesura, and forms such as the sonnet, ballad, ode, elegy, haiku and free verse.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A poem about a chaotic war is written in free verse with broken, uneven lines. Another, about a perfect love, is a neat fourteen-line sonnet that rhymes."],
      question: {
        kind: "mcq",
        id: "poetic-forms.hook",
        question: "Why might the poets have chosen those forms?",
        options: [
          { text: "The form mirrors the subject: broken lines for chaos, a controlled pattern for perfect love", correct: true, feedback: "Yes. Form isn't just a container: it adds to meaning." },
          { text: "It's random", feedback: "Poets choose forms deliberately." },
          { text: "Sonnets are always about war", feedback: "Sonnets are traditionally about love." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Rhyme scheme:** label line endings with letters. *night / day / light / away* = ABAB. Couplets = AABB. A **rhyming couplet** at the end can sound final or conclusive.",
        "**Enjambment:** a sentence runs on past the end of a line, which creates flow or speed. **Caesura:** a pause in the middle of a line (a full stop or comma), which creates hesitation or emphasis.",
      ],
    },
    {
      type: "name-it",
      term: "Poetic form",
      statement: "Form is a poem's shape and pattern: its stanzas, line lengths, rhyme scheme and rhythm, and named forms such as the sonnet (14 lines, often about love), ballad (a story in quatrains with a refrain), ode (praise), elegy (mourning), haiku and free verse.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "poetic-forms.scheme",
        question: "What is the rhyme scheme? \"The cat sat on the wall / Watching the evening fall / The moon rose round and bright / And silvered all the night\"",
        options: [
          { text: "AABB", correct: true, feedback: "Yes. wall/fall (A), bright/night (B): two rhyming couplets." },
          { text: "ABAB", feedback: "Lines 1 and 2 rhyme with each other, not 1 and 3." },
          { text: "ABCD", feedback: "There are two rhyming pairs." },
          { text: "AAAA", feedback: "Wall and bright don't rhyme." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Forms:** **sonnet**, 14 lines, traditionally about love, often ending with a turn (a change of thought); **ballad**, a story told in four-line stanzas, often with a refrain; **ode**, a poem of praise to a person or thing; **elegy**, a poem of mourning; **haiku**, 3 lines of 5–7–5 syllables; **free verse**, no fixed rhyme or rhythm.",
        "**Commenting on form:** say what the form or pattern is, then why it suits the poem's ideas: *the regular rhyme creates a calm, ordered feel, reflecting the speaker's peace*.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes: \"The poem has an ABAB rhyme scheme.\" and stops there."],
      question: {
        kind: "mcq",
        id: "poetic-forms.so-what",
        question: "What's missing?",
        options: [
          { text: "The effect: how the pattern links to the poem's meaning or mood", correct: true, feedback: "Yes. Always add a \"which…\": which creates a steady, song-like rhythm, reflecting…" },
          { text: "Nothing", feedback: "Identifying a pattern earns little on its own." },
          { text: "The rhyme scheme is always wrong", feedback: "Identifying it isn't the problem; stopping there is." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Comment on form: \"I waited by the gate. The train / was late, and late, and late again.\"",
      steps: [
        "Enjambment: \"The train / was late\" runs over the line break.",
        "Caesura and repetition: the commas in \"late, and late, and late again\" create pauses.",
        "Effect: the pauses and repetition slow the reading down, imitating the frustrating, drawn-out wait.",
      ],
      answer: "The enjambment makes us wait to find out about the train, and the caesuras and repetition in \"late, and late, and late again\" slow the line down, so the reader feels the frustration of the endless wait.",
    },
    {
      type: "explain-it",
      id: "poetic-forms.teach",
      prompt: "Teach it: explain enjambment and caesura, and how they can create effects.",
      modelAnswer:
        "Enjambment is when a sentence runs on past the end of a line without punctuation, which can create flow, speed or a sense of something spilling over. A caesura is a pause in the middle of a line, usually created by punctuation, which can create hesitation, emphasis or a broken, emotional feel. Always link the technique to the poem's meaning.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "poetic-forms.exam-sort",
          question: "Which form is described?",
          columns: ["Sonnet", "Ballad", "Elegy", "Ode"],
          rows: [
            { label: "Fourteen lines exploring love, with a turn near the end", answer: [0] },
            { label: "A poem mourning a friend who has died", answer: [2] },
            { label: "A story in four-line stanzas with a repeated refrain", answer: [1] },
            { label: "A poem praising the beauty of autumn", answer: [3] },
          ],
          explanation: "Sonnet (14 lines, love), elegy (mourning), ballad (story + refrain), ode (praise).",
        },
        {
          format: "tap",
          kind: "tap",
          id: "poetic-forms.exam-tap",
          question: "Tap the punctuation mark that creates a caesura.",
          text: "She turned away[.] The door, at last, closed softly behind her.",
          explanation: "The full stop mid-line creates a pause: a caesura.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "poetic-forms.exam-short",
          question: "A poem about a heartbeat uses a strong, regular rhythm. Explain why the poet might have done this. [2]",
          modelAnswer: "The regular rhythm imitates the steady beat of a heart.\nThis makes the reader feel the heartbeat as they read, linking the form to the subject.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Enjambment", meaning: "A sentence running on past the end of a line." },
        { term: "Caesura", meaning: "A pause in the middle of a line." },
        { term: "Rhyme scheme", meaning: "The pattern of line-end rhymes, shown with letters (ABAB)." },
      ],
      points: [
        "Sonnet (14 lines, love, a turn); ballad (story, quatrains, refrain); ode (praise); elegy (mourning); haiku; free verse.",
        "Form can mirror meaning: order vs chaos.",
        "Always explain the effect of a pattern.",
      ],
      mistakes: ["Don't just name a rhyme scheme without its effect."],
      examTips: ["Useful phrase: \"The form reflects…\""],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "poetic-forms.p-sonnet",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many lines does a sonnet usually have?",
      "options": [
        {
          "text": "Three",
          "feedback": "That's a haiku."
        },
        {
          "text": "Any number",
          "feedback": "Sonnets have a fixed length."
        },
        {
          "text": "Four",
          "feedback": "That's a quatrain."
        },
        {
          "text": "Fourteen",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "poetic-forms.p-enjambment",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is enjambment?",
      "options": [
        {
          "text": "A sentence running on past the end of a line",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A rhyming couplet",
          "feedback": "No."
        },
        {
          "text": "A pause in the middle of a line",
          "feedback": "That's a caesura."
        },
        {
          "text": "A repeated line",
          "feedback": "That's a refrain."
        }
      ]
    },
    {
      "id": "poetic-forms.p-elegy",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A poem mourns a grandmother and remembers her garden. Which form is it most likely to be?",
      "options": [
        {
          "text": "A ballad",
          "feedback": "Not necessarily a story."
        },
        {
          "text": "An ode",
          "feedback": "An ode praises, but this one mourns."
        },
        {
          "text": "A limerick",
          "feedback": "Limericks are comic."
        },
        {
          "text": "An elegy",
          "correct": true,
          "feedback": "Yes. A poem of mourning."
        }
      ]
    },
    {
      "id": "poetic-forms.p-tap-caesura",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mark that creates a caesura.",
      "text": "I called her name[.] No answer came, only the wind",
      "explanation": "A full stop mid-line creates a pause.",
      "form": "tap"
    },
    {
      "id": "poetic-forms.p-sort-forms",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which form?",
      "columns": [
        "Haiku",
        "Sonnet",
        "Ode"
      ],
      "rows": [
        {
          "label": "A poem praising the ocean",
          "answer": [
            2
          ]
        },
        {
          "label": "Three lines, 5–7–5 syllables",
          "answer": [
            0
          ]
        },
        {
          "label": "Fourteen lines about love",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Recognise the forms.",
      "form": "table"
    },
    {
      "id": "poetic-forms.p-fix-scheme",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the rhyme scheme of: \"I wandered by the bay / beneath a silver moon / and watched the boats at play / then left the shore too soon\". Use capital letters, e.g. AABB.",
      "fields": [
        {
          "answers": [
            "ABAB"
          ],
          "format": "text"
        }
      ],
      "explanation": "bay/play (A), moon/soon (B).",
      "form": "fix"
    },
    {
      "id": "poetic-forms.p-short-form",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why might a poet write about a chaotic battle in free verse? [2]",
      "modelAnswer": "Free verse has no fixed pattern, so its irregular lines can reflect chaos.\nIt lets the poet speed up, break or stretch lines to match the violence and confusion.",
      "form": "short"
    },
    {
      "id": "poetic-forms.p-write-haiku",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a haiku (5–7–5 syllables) about the sea. [3]",
      "modelAnswer": "Writes exactly three lines.\nThe syllables follow the 5–7–5 pattern.\nCreates a clear, vivid image of the sea.",
      "form": "writing"
    },
    {
      "id": "poetic-forms.p-st-poem",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the poem.\n\"Morning light on snow, (5)\nthe fox's prints lead nowhere: (7)\nsilence fills the field. (5)\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "poetic-forms.p-st-poem-1",
          "question": "What form is it?",
          "options": [
            {
              "text": "A limerick",
              "feedback": "Not comic or five lines."
            },
            {
              "text": "A sonnet",
              "feedback": "Sonnets have 14 lines."
            },
            {
              "text": "A ballad",
              "feedback": "No story in quatrains."
            },
            {
              "text": "A haiku",
              "correct": true,
              "feedback": "Yes. Three lines, 5–7–5."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "poetic-forms.p-st-poem-2",
          "question": "Tap the word that creates a sense of mystery.",
          "text": "the fox's prints lead [nowhere]",
          "explanation": "Prints leading nowhere are puzzling.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "poetic-forms.p-st-poem-3",
          "question": "What mood does the poem create? Give one piece of evidence. [2]",
          "modelAnswer": "A calm, still or mysterious mood.\nEvidence, e.g. \"silence fills the field\" or the prints that \"lead nowhere\".",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
