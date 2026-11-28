import type { Topic } from "../../schema";

export const poeticForms: Topic = {
  id: "poetic-forms",
  title: "Poetic forms",
  summary: "Stanzas, rhyme schemes, rhythm, free verse, haiku, sonnets and narrative poems: what each form is, and how form and structure add to meaning.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["An original haiku:\n*Old pond at first light —*\n*a frog's sudden leap: ripples*\n*spreading into calm.*"],
      question: {
        kind: "mcq",
        id: "poetic-forms.hook",
        question: "What do you notice about its shape?",
        options: [
          { text: "Three short lines capturing one moment in nature", correct: true, feedback: "Yes. That's a haiku: a tiny, precise snapshot, traditionally 5–7–5 syllables." },
          { text: "It rhymes in every line", feedback: "Haiku don't usually rhyme." },
          { text: "It tells a long story", feedback: "It captures one moment." },
          { text: "It has fourteen lines", feedback: "That's a sonnet." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Poetic form",
      statement: "Form is the shape and pattern of a poem: its line and stanza lengths, rhyme scheme and rhythm, or the type of poem (haiku, sonnet, narrative, free verse). Poets choose form to support meaning.",
    },
    {
      type: "chat",
      messages: [
        "**Stanza:** a group of lines, like a paragraph. **Rhyme scheme:** the pattern of end rhymes, labelled with letters: night/light/day/way = AABB. **Rhythm:** the beat of the stressed syllables.",
        "**Free verse:** no regular rhyme or rhythm; it can sound natural, like thought or speech. **Narrative poem:** tells a story, often with a regular rhythm. **Sonnet:** fourteen lines, often about love, with a set rhyme scheme and a turn in thought (the volta). **Haiku:** three lines, often 5–7–5 syllables, a moment in nature.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "poetic-forms.scheme",
        question: "Line endings: sea / free / sky / high. What's the rhyme scheme?",
        options: [
          { text: "AABB", correct: true, feedback: "Yes. Sea/free rhyme (A), sky/high rhyme (B)." },
          { text: "ABAB", feedback: "That would need sea to rhyme with sky." },
          { text: "ABBA", feedback: "That would need sea and high to rhyme." },
          { text: "No rhyme", feedback: "Two pairs rhyme." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Form can **match meaning**: a steady rhyme and rhythm can feel calm, orderly or song-like; a poem that breaks its pattern can show something going wrong.",
        "**Enjambment** (a sentence running over the end of a line) can create flow or surprise; a **caesura** (a pause mid-line, often a full stop) can create a sudden stop: \"and breathe him in. The light goes pale.\"",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"Free verse is just lazy poetry because it doesn't rhyme.\""],
      question: {
        kind: "mcq",
        id: "poetic-forms.free",
        question: "What's a better view?",
        options: [
          { text: "Free verse is a deliberate choice: it can sound natural, like real speech or thought", correct: true, feedback: "Yes. Poets choose it for effect, just as others choose strict forms." },
          { text: "All good poems rhyme", feedback: "Many powerful poems don't." },
          { text: "Free verse has no rules at all, so it can't be analysed", feedback: "You can still analyse its line breaks, imagery and sound." },
        ],
      },
    },
    {
      type: "worked",
      problem: "A poem about a chaotic city uses long lines with no rhyme, then ends with one short, rhymed couplet about a quiet park. Comment on the form.",
      steps: [
        "Long, unrhymed lines match the city's sprawl and noise: no order.",
        "The final rhymed couplet brings sudden order and calm, like the park itself.",
        "The change in form mirrors the change in setting and mood.",
      ],
      answer: "The sprawling free-verse lines reflect the chaotic city, while the closing rhymed couplet creates order and calm, matching the peace of the park.",
    },
    {
      type: "explain-it",
      id: "poetic-forms.teach",
      prompt: "Teach it: explain how a poet's choice of form can add to a poem's meaning. Give an example.",
      modelAnswer:
        "Form is the poem's shape: its lines, stanzas, rhyme and rhythm. Poets choose it to match their meaning. For example, a regular rhyme scheme and steady rhythm can make a poem feel calm or like a song, while breaking the pattern at a key moment can show shock or something going wrong. A haiku's short form suits capturing a single quick moment.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "poetic-forms.exam-sort",
          question: "Match each form to its feature.",
          columns: ["Haiku", "Sonnet", "Free verse", "Narrative poem"],
          rows: [
            { label: "Fourteen lines, often about love", answer: [1] },
            { label: "Three lines capturing a moment", answer: [0] },
            { label: "Tells a story", answer: [3] },
            { label: "No regular rhyme or rhythm", answer: [2] },
          ],
          explanation: "Each form has its own shape and purpose.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "poetic-forms.exam-scheme",
          question: "Line endings: rain / door / again / floor. What's the rhyme scheme?",
          options: [
            { text: "ABAB", correct: true, feedback: "Yes. Rain/again (A), door/floor (B)." },
            { text: "AABB", feedback: "Rain and door don't rhyme." },
            { text: "ABBA", feedback: "Rain and floor don't rhyme." },
            { text: "AAAA", feedback: "Only alternate lines rhyme." },
          ],
        },
        {
          format: "tap",
          kind: "tap",
          id: "poetic-forms.exam-tap",
          question: "Tap the punctuation mark that creates a caesura (a pause in the middle of the line).",
          text: "I lift his apron from the nail, and breathe him in[.] The light goes pale.",
          explanation: "The full stop mid-line creates a sudden pause before the final image.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Stanza", meaning: "A group of lines in a poem." },
        { term: "Rhyme scheme", meaning: "The pattern of end rhymes (AABB, ABAB)." },
        { term: "Free verse", meaning: "Poetry with no regular rhyme or rhythm." },
        { term: "Enjambment", meaning: "A sentence running over the end of a line." },
        { term: "Caesura", meaning: "A pause in the middle of a line." },
      ],
      points: [
        "Haiku: 3 lines (5–7–5), a moment. Sonnet: 14 lines, often love, with a turn. Narrative poem: tells a story.",
        "Form supports meaning: regular = calm or ordered; broken pattern = disruption.",
      ],
      mistakes: ["Don't just label the form: say what it adds."],
      examTips: ["Comment on form with \"this reflects…\" or \"this mirrors…\" to link it to meaning."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "poetic-forms.p-haiku",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many lines does a traditional haiku have?",
      "options": [
        {
          "text": "Three",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Two",
          "feedback": "No."
        },
        {
          "text": "Any number",
          "feedback": "Three."
        },
        {
          "text": "Fourteen",
          "feedback": "A sonnet."
        }
      ]
    },
    {
      "id": "poetic-forms.p-scheme",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Line endings: bright / night / tree / sea. Rhyme scheme?",
      "options": [
        {
          "text": "AABB",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "ABAB",
          "feedback": "No."
        },
        {
          "text": "No rhyme",
          "feedback": "Two pairs rhyme."
        },
        {
          "text": "ABBA",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "poetic-forms.p-tap-caesura",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the punctuation mark that creates a caesura.",
      "text": "The wind dropped[.] Then silence fell, and all the birds were still.",
      "explanation": "The full stop mid-line creates a pause.",
      "form": "tap"
    },
    {
      "id": "poetic-forms.p-sort-form",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Match the form.",
      "columns": [
        "Haiku",
        "Sonnet",
        "Narrative poem"
      ],
      "rows": [
        {
          "label": "Fourteen lines about love",
          "answer": [
            1
          ]
        },
        {
          "label": "Tells the story of a voyage",
          "answer": [
            2
          ]
        },
        {
          "label": "Three lines about a falling leaf",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Forms and features.",
      "form": "table"
    },
    {
      "id": "poetic-forms.p-fix-term",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the name for a group of lines in a poem.",
      "fields": [
        {
          "answers": [
            "stanza"
          ],
          "format": "text"
        }
      ],
      "explanation": "A stanza.",
      "form": "fix"
    },
    {
      "id": "poetic-forms.p-fix-term-3",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the name for a sentence that runs over the end of a line of poetry.",
      "fields": [
        {
          "answers": [
            "enjambment"
          ],
          "format": "text"
        }
      ],
      "explanation": "Enjambment.",
      "form": "fix"
    },
    {
      "id": "poetic-forms.p-short-form",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how a poet might use form to match meaning, with an example. [3]",
      "modelAnswer": "Form is the poem's shape, rhyme and rhythm, which poets choose deliberately.\nA regular rhyme and rhythm can create calm or order.\nBreaking the pattern at a key moment (or a short final line) can show shock or disruption.",
      "form": "short"
    },
    {
      "id": "poetic-forms.p-write-haiku",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a haiku about rain (three lines, roughly 5–7–5 syllables). [3]",
      "modelAnswer": "Writes three lines.\nRoughly follows the 5–7–5 pattern.\nCaptures one moment or image of rain.",
      "form": "writing"
    },
    {
      "id": "poetic-forms.p-st-forms",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Read the poem (written for this question).\n\"City\"\nHorns, engines, shouting, screens that never sleep,\nsirens that tear the night apart and keep\non running, running —\nThen: the park. Still.",
      "parts": [
        {
          "kind": "mcq",
          "id": "poetic-forms.p-st-forms-1",
          "question": "What does the final short line do?",
          "options": [
            {
              "text": "Starts a list",
              "feedback": "No."
            },
            {
              "text": "Rhymes with every line",
              "feedback": "No."
            },
            {
              "text": "Creates sudden calm and contrast after the busy city",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Continues the noise",
              "feedback": "It brings stillness."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "poetic-forms.p-st-forms-2",
          "question": "Tap the punctuation mark that creates a sudden pause before the park.",
          "text": "on running, running —\nThen[:] the park. Still.",
          "explanation": "The colon creates a dramatic pause.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "poetic-forms.p-st-forms-3",
          "question": "Explain how the poet uses form to contrast the city and the park.",
          "modelAnswer": "The long, crowded first lines with lists and enjambment mirror the city's non-stop noise.\nThe repetition (running, running) suggests endless motion.\nThe short final line and full stops create stillness, matching the calm of the park.",
          "marks": 3
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
