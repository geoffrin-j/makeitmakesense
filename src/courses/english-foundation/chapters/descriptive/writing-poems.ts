import type { Topic } from "../../schema";

export const writingPoems: Topic = {
  id: "writing-poems",
  title: "Writing poems",
  summary: "Writing your own poems: choosing a form (free verse, haiku, kenning, list poem), using imagery and sound, line breaks for effect, and redrafting to cut weak words.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"The sea was very big and very loud and it was blue.\"\n(b) \"The sea\nshoulders the harbour wall,\ngrumbling.\""],
      question: {
        kind: "mcq",
        id: "writing-poems.hook",
        question: "Why does (b) work better as a poem?",
        options: [
          { text: "Fewer, sharper words, personification and line breaks that make you pause", correct: true, feedback: "Yes. Poems pack meaning into few words; every word and line break is chosen." },
          { text: "It's longer", feedback: "It's shorter: that's part of its strength." },
          { text: "It rhymes", feedback: "It doesn't rhyme. Poems don't need to." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Writing a poem",
      statement: "To write a poem, choose a subject and a form, then build it from precise images (simile, metaphor, personification), sound (alliteration, onomatopoeia, rhythm and, if you like, rhyme) and line breaks placed for effect. Then redraft, cutting any word that isn't working.",
    },
    {
      type: "chat",
      messages: [
        "**Forms to try:** free verse (no fixed rhyme or rhythm); haiku (three lines, 5–7–5 syllables, often nature); kenning (two-word descriptions: \"night-prowler, milk-thief\" for a cat); list poem (a repeated opening, \"I remember…\").",
        "**Line breaks** make the reader pause: end a line on a strong word, or break it to create surprise.",
        "**Rhyme is optional.** Forced rhyme (choosing a word only because it rhymes) weakens a poem; strong images matter more.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "writing-poems.kenning",
        question: "Which is a kenning for a dog?",
        options: [
          { text: "ball-chaser", correct: true, feedback: "Yes. A kenning names something through a two-word description." },
          { text: "The dog runs fast", feedback: "A sentence, not a kenning." },
          { text: "woof", feedback: "Onomatopoeia, not a kenning." },
          { text: "as loyal as a friend", feedback: "A simile." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student writes: \"I saw a cat upon a mat / and it was wearing a funny hat.\" The poem is meant to be about loneliness."],
      question: {
        kind: "mcq",
        id: "writing-poems.forced",
        question: "What's the problem?",
        options: [
          { text: "The rhyme has taken over: the hat is only there because it rhymes, and the mood is lost", correct: true, feedback: "Yes. Choose words for meaning first; rhyme only if it helps." },
          { text: "Poems about cats aren't allowed", feedback: "Any subject works." },
          { text: "It needs more rhymes", feedback: "More forced rhyme would make it worse." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Redraft this line to make it sharper: \"The wind was blowing really strongly through the trees.\"",
      steps: [
        "Cut weak words: really, strongly, was blowing.",
        "Choose a precise verb or personification: the wind as a person or animal.",
        "Break the line where you want a pause.",
      ],
      answer: "The wind\nshoves through the trees,\nshaking them awake.",
    },
    {
      type: "explain-it",
      id: "writing-poems.teach",
      prompt: "Teach it: give three tips for writing a strong poem.",
      modelAnswer:
        "Use precise images such as metaphors and personification instead of general words like big or nice. Choose line breaks carefully so the reader pauses on important words. Don't force a rhyme: choose words for their meaning and sound, then redraft to cut any word that isn't working.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "writing-poems.exam-sort",
          question: "Which form is each example?",
          columns: ["Haiku", "Kenning", "List poem"],
          rows: [
            { label: "leaf-dropper, frost-bringer, sky-greyer", answer: [1] },
            { label: "I remember the smell of rain, / I remember my first bike…", answer: [2] },
            { label: "Morning mist rises / over the silent river, / one heron waiting", answer: [0] },
          ],
          explanation: "Two-word names = kenning; repeated opening = list poem; 5–7–5 syllables = haiku.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "writing-poems.exam-tap",
          question: "Tap the two weak words a redraft should cut.",
          text: "The moon was [very] bright and [really] round tonight.",
          explanation: "Very and really add nothing; a precise image would do more.",
        },
        {
          format: "writing",
          kind: "written",
          id: "writing-poems.exam-write",
          question: "Write a short poem (4–6 lines, any form) about a storm. Use at least one image and one sound device. [4]",
          modelAnswer: "Writes 4–6 lines on the subject of a storm.\nUses at least one image (simile, metaphor or personification).\nUses at least one sound device (alliteration, onomatopoeia, rhythm or rhyme).\nUses precise word choices and line breaks for effect.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Free verse", meaning: "Poetry without a fixed rhyme or rhythm." },
        { term: "Kenning", meaning: "A two-word description that names something (ball-chaser)." },
        { term: "Haiku", meaning: "A three-line poem of 5–7–5 syllables." },
      ],
      points: [
        "Precise images beat general words.",
        "Use sound: alliteration, onomatopoeia, rhythm, rhyme (optional).",
        "Break lines on strong words.",
        "Redraft: cut very, really, nice, and words chosen only to rhyme.",
      ],
      mistakes: ["Don't let a forced rhyme change your meaning."],
      examTips: ["Writing poems sharpens descriptive writing: the same image and sound skills score in prose."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "writing-poems.p-wp-haiku",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many lines does a haiku have?",
      "options": [
        {
          "text": "Four",
          "feedback": "A haiku has three lines."
        },
        {
          "text": "Any number",
          "feedback": "A haiku has a fixed form."
        },
        {
          "text": "Three",
          "correct": true,
          "feedback": "Yes. 5–7–5 syllables."
        },
        {
          "text": "Fourteen",
          "feedback": "That's a sonnet."
        }
      ]
    },
    {
      "id": "writing-poems.p-wp-kenning",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is a kenning for the sun?",
      "options": [
        {
          "text": "The sun is hot",
          "feedback": "A sentence."
        },
        {
          "text": "sky-warmer",
          "correct": true,
          "feedback": "Yes. Two words that describe what it does."
        },
        {
          "text": "as bright as gold",
          "feedback": "A simile."
        },
        {
          "text": "sizzle",
          "feedback": "Onomatopoeia."
        }
      ]
    },
    {
      "id": "writing-poems.p-wp-forced",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why can forced rhyme weaken a poem?",
      "options": [
        {
          "text": "Rhyme is never allowed",
          "feedback": "Rhyme is fine when it helps."
        },
        {
          "text": "Words are chosen to rhyme rather than for their meaning, so the ideas suffer",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It makes poems too short",
          "feedback": "Length isn't the issue."
        },
        {
          "text": "It removes all imagery",
          "feedback": "Not necessarily, but meaning suffers."
        }
      ]
    },
    {
      "id": "writing-poems.p-write-kenning",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a kenning poem of three lines (two kennings per line) about the sea. [3]",
      "modelAnswer": "Writes three lines about the sea.\nEach line uses two-word kennings (e.g. shell-keeper).\nThe kennings show different things the sea does or is.",
      "form": "writing"
    },
    {
      "id": "writing-poems.p-write-free",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a free-verse poem (4–5 lines) about a city at night. Use one metaphor and one sound device. [4]",
      "modelAnswer": "Writes 4–5 lines on a city at night.\nUses a metaphor to describe the city or the night.\nUses a sound device such as alliteration or onomatopoeia.\nUses line breaks for effect.",
      "form": "writing"
    },
    {
      "id": "writing-poems.p-write-redraft",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Redraft this poem to make it sharper, then explain one change: \"The rain was very heavy / it was really really wet / I didn't like it, I was sad / it was the worst I've met.\" [5]",
      "modelAnswer": "Cuts weak words such as very and really.\nReplaces them with a precise image (simile, metaphor or personification).\nRemoves the forced rhyme or fixes the awkward last line.\nShows the mood through images rather than stating it.\nExplains one change and its effect.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
