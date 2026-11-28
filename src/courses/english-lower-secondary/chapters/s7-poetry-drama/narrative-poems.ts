import type { Topic } from "../../schema";

export const narrativePoems: Topic = {
  id: "narrative-poems",
  title: "Narrative poems",
  summary: "Poems that tell stories: the features of ballads and other narrative poems (characters, plot, dialogue, a refrain, a strong rhythm), how they build suspense, and how they differ from prose stories.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["\"The rider came at midnight,\nHis horse as black as coal;\nHe knocked upon the cottage door,\nBut found no living soul.\""],
      question: {
        kind: "mcq",
        id: "narrative-poems.hook",
        question: "What does this stanza do?",
        options: [
          { text: "It tells the start of a story, with a character, a setting and a mystery", correct: true, feedback: "Yes. A narrative poem tells a story, but uses verse: rhythm, rhyme and stanzas." },
          { text: "It describes a feeling only", feedback: "Events happen: a rider arrives, knocks, finds no one." },
          { text: "It's a list poem", feedback: "It follows events in order." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Narrative poems** have story elements (characters, setting, plot, often dialogue) plus poetic ones (rhythm, rhyme, imagery, stanzas).",
        "**Ballads** are the classic form: four-line stanzas (quatrains), often rhyming ABCB, a strong regular beat, a **refrain** (a repeated line or chorus), and dramatic subjects such as love, death, betrayal or the supernatural. They began as songs passed on by word of mouth.",
      ],
    },
    {
      type: "name-it",
      term: "Narrative poem",
      statement: "A narrative poem tells a story in verse, with characters, setting and plot, shaped by poetic features such as rhythm, rhyme, stanzas and a refrain. A ballad is a narrative poem in quatrains with a strong beat, often with a refrain and a dramatic subject.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "narrative-poems.refrain",
        question: "A ballad repeats \"And the river kept on flowing\" at the end of each stanza. What's the effect?",
        options: [
          { text: "It creates a song-like pattern and suggests time and nature go on, whatever happens to the characters", correct: true, feedback: "Yes. A refrain gives rhythm and can carry a theme." },
          { text: "It's a mistake: the poet forgot", feedback: "Refrains are deliberate." },
          { text: "It tells us the river is a character", feedback: "Not necessarily; its effect is about pattern and meaning." },
          { text: "It shows the poem is a sonnet", feedback: "Sonnets don't usually have refrains." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Suspense in narrative poems:** stanza breaks act like cliffhangers; rhetorical questions; delayed revelations; a fast rhythm for action.",
        "**Compared with prose:** poems compress the story, so they skip and leave gaps for readers to fill, and every word, sound and line break carries more weight.",
      ],
    },
    {
      type: "trap",
      messages: ["A student says: \"Narrative poems don't have dialogue because they're poems.\""],
      question: {
        kind: "mcq",
        id: "narrative-poems.dialogue",
        question: "Is that right?",
        options: [
          { text: "No: many ballads include dialogue, often in speech marks, to bring characters alive", correct: true, feedback: "Yes. Dialogue in verse is common." },
          { text: "Yes", feedback: "Plenty of narrative poems use dialogue." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Explain how this stanza builds suspense: \"She climbed the tower, step by step, / The candle burning low; / And at the top, behind the door, / A voice said: 'Go.'\"",
      steps: [
        "Pace: \"step by step\" slows the climb.",
        "Imagery: the candle burning low suggests time or safety running out.",
        "Structure: the final short line delays the shock until the very end of the stanza.",
      ],
      answer: "The slow \"step by step\" and the dying candle build tension, and the short final line \"A voice said: 'Go.'\" delivers a sudden, chilling twist at the stanza break, making us desperate to know who spoke.",
    },
    {
      type: "explain-it",
      id: "narrative-poems.teach",
      prompt: "Teach it: what are the features of a ballad?",
      modelAnswer:
        "A ballad is a narrative poem that tells a story, usually in four-line stanzas called quatrains, often rhyming ABCB with a strong, regular beat. Ballads often have a refrain, a repeated line or chorus, and dramatic subjects such as love, death, betrayal or the supernatural. They began as songs, so they are designed to be read or sung aloud.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "narrative-poems.exam-sort",
          question: "Story feature or poetic feature?",
          columns: ["Story feature", "Poetic feature"],
          rows: [
            { label: "A character's journey", answer: [0] },
            { label: "A repeated refrain", answer: [1] },
            { label: "A plot with a twist", answer: [0] },
            { label: "An ABCB rhyme scheme", answer: [1] },
          ],
          explanation: "Narrative poems combine both.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "narrative-poems.exam-tap",
          question: "Tap the two words that rhyme in this ABCB quatrain.",
          text: "The sailor left at sunrise, / His ship was strong and [new]; / He promised he'd return by spring, / But no one knew if it was [true].",
          explanation: "Lines 2 and 4 rhyme (new/true): ABCB.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "narrative-poems.exam-short",
          question: "Give two differences between telling a story in a ballad and in prose. [2]",
          modelAnswer: "A ballad uses verse features such as rhythm, rhyme, stanzas and a refrain; prose uses sentences and paragraphs.\nA ballad compresses the story and leaves gaps, while prose usually gives more detail and explanation.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Narrative poem", meaning: "A poem that tells a story." },
        { term: "Ballad", meaning: "A narrative poem in quatrains with a strong beat, often with a refrain." },
        { term: "Refrain", meaning: "A line or lines repeated through a poem or song." },
      ],
      points: [
        "Story features + poetic features.",
        "Ballads: quatrains, ABCB, strong beat, refrain, dramatic subjects.",
        "Suspense: stanza breaks, delayed reveals, pace.",
      ],
      mistakes: ["Don't treat a narrative poem as only a story: discuss its poetic features too."],
      examTips: ["Read it aloud in your head: ballads are written to be heard."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "narrative-poems.p-ballad",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which feature is typical of a ballad?",
      "options": [
        {
          "text": "It never rhymes",
          "feedback": "Ballads usually rhyme."
        },
        {
          "text": "It tells a story in quatrains, often with a refrain",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It has exactly three lines",
          "feedback": "That's a haiku."
        },
        {
          "text": "It is always funny",
          "feedback": "Ballads are often tragic."
        }
      ]
    },
    {
      "id": "narrative-poems.p-tap-refrain",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap both lines that form the refrain.",
      "text": "The miller worked from dawn to night, / [and still the river ran]; / his sons grew tall, his hair grew white, / [and still the river ran].",
      "explanation": "A line repeated through a poem is a refrain.",
      "form": "tap"
    },
    {
      "id": "narrative-poems.p-sort-features",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Story feature or poetic feature?",
      "columns": [
        "Story feature",
        "Poetic feature"
      ],
      "rows": [
        {
          "label": "A twist at the end",
          "answer": [
            0
          ]
        },
        {
          "label": "A strong regular beat",
          "answer": [
            1
          ]
        },
        {
          "label": "Dialogue between two characters",
          "answer": [
            0
          ]
        },
        {
          "label": "Quatrains rhyming ABCB",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Narrative poems combine both.",
      "form": "table"
    },
    {
      "id": "narrative-poems.p-short-ballad",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two differences between a ballad and a prose short story. [2]",
      "modelAnswer": "A ballad uses verse features: rhythm, rhyme, stanzas and often a refrain.\nA ballad compresses the story and leaves gaps; prose usually gives more detail.",
      "form": "short"
    },
    {
      "id": "narrative-poems.p-write-stanza",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write one ballad stanza (four lines, rhyming ABCB) that begins a story about a lost traveller. [4]",
      "modelAnswer": "Writes four lines.\nLines 2 and 4 rhyme (ABCB).\nIntroduces a character and situation (the lost traveller).\nHas a regular, song-like rhythm.",
      "form": "writing"
    },
    {
      "id": "narrative-poems.p-st-ballad",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the stanza.\n\"She waited on the harbour wall\nfor ships that never came;\nand every night, as darkness fell,\nshe called her sailor's name.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "narrative-poems.p-st-ballad-1",
          "question": "Which feature is each?",
          "columns": [
            "Rhyme",
            "Repetition of time"
          ],
          "rows": [
            {
              "label": "came / name",
              "answer": [
                0
              ]
            },
            {
              "label": "every night",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Ballad features.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "narrative-poems.p-st-ballad-2",
          "question": "What is the rhyme scheme?",
          "options": [
            {
              "text": "No rhyme",
              "feedback": "Lines 2 and 4 rhyme."
            },
            {
              "text": "AABB",
              "feedback": "Wall and came don't rhyme."
            },
            {
              "text": "ABAB",
              "feedback": "Wall and fell don't rhyme."
            },
            {
              "text": "ABCB",
              "correct": true,
              "feedback": "Yes. Came and name rhyme."
            }
          ]
        },
        {
          "kind": "written",
          "id": "narrative-poems.p-st-ballad-3",
          "question": "What does \"every night\" suggest about the woman? [2]",
          "modelAnswer": "She waits again and again, so she is loyal or refuses to give up.\nIt suggests sadness and hopelessness, as the ships \"never came\".",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
