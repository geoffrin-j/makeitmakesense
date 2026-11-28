import type { Topic } from "../../schema";

export const readingPoem: Topic = {
  id: "reading-poem",
  title: "Reading a poem",
  summary: "A step-by-step way into any poem: what it's about, who's speaking, the mood and how it changes, and the language and sound that create it.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["Read this short poem (written for this lesson):\n\n*Grandad's Shed*\nThe door still sticks. The hinges groan.\nHis tools hang, waiting, row on row;\nthe chisel sharp, the hammer worn,\nthe smell of sawdust, oil and home.\nI lift his apron from the nail\nand breathe him in. The light goes pale."],
      question: {
        kind: "mcq",
        id: "reading-poem.hook",
        question: "What is the poem really about?",
        options: [
          { text: "Missing a grandfather who has died or gone", correct: true, feedback: "Yes. The tools are \"waiting\", the speaker breathes in his apron, and \"the light goes pale\": it's about loss and memory." },
          { text: "How to use woodworking tools", feedback: "The tools matter because of what they remind the speaker of." },
          { text: "A broken door", feedback: "The sticking door is a small detail of the setting." },
          { text: "Cleaning a shed", feedback: "The speaker isn't tidying; they're remembering." },
        ],
      },
      after: ["Poems often say a lot in a small space. A few questions help you unlock them."],
    },
    {
      type: "name-it",
      term: "Reading a poem",
      statement: "To understand a poem, ask: What is it about? Who is speaking (the speaker)? What is the mood, and does it change? Which images, words and sounds create that mood?",
    },
    {
      type: "chat",
      messages: [
        "**1 Literal meaning:** what happens or is described? (The speaker visits Grandad's shed.)",
        "**2 Deeper meaning (theme):** what's it really about? (Loss, memory, love.)",
        "**3 Speaker and tone:** who's speaking, and how do they feel? (A grandchild: sad, tender.)",
        "**4 Language and sound:** which details carry the feeling? \"Tools hang, waiting\" personifies the tools as if expecting Grandad back; \"breathe him in\" shows how close the speaker feels to him through smell.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "reading-poem.waiting",
        question: "Why does the poet describe the tools as \"waiting\"?",
        options: [
          { text: "It suggests they're expecting Grandad to come back, which makes his absence more painful", correct: true, feedback: "Yes. Personification turns the tools into reminders of loss." },
          { text: "It shows the tools are new", feedback: "The hammer is \"worn\": they're old." },
          { text: "It means someone is about to use them", feedback: "The point is that he won't." },
          { text: "It's describing a shop", feedback: "It's Grandad's own shed." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student writes: \"The poet feels sad about the shed.\""],
      question: {
        kind: "mcq",
        id: "reading-poem.speaker",
        question: "What could be more precise?",
        options: [
          { text: "Call them the speaker, and say why they feel sad: grief for their grandad, shown through the shed", correct: true, feedback: "Yes. The voice in a poem is the speaker, who may not be the poet. And the sadness is about the person, not the building." },
          { text: "Nothing: it's accurate", feedback: "It misses who is speaking and what the sadness is really about." },
          { text: "Say the poet is happy", feedback: "The tone is clearly sad." },
        ],
      },
    },
    {
      type: "worked",
      problem: "How does the ending (\"I lift his apron from the nail / and breathe him in. The light goes pale.\") affect the reader?",
      steps: [
        "\"Breathe him in\": the smell of the apron brings Grandad close, showing deep love and longing.",
        "The short sentence \"The light goes pale\" slows the ending and creates a quiet, sad pause.",
        "Pale light suggests fading: the day ending, the memory fading, or the sense of loss settling.",
      ],
      answer: "The ending moves from closeness (\"breathe him in\") to fading (\"the light goes pale\"), leaving the reader with a quiet sense of grief.",
    },
    {
      type: "explain-it",
      id: "reading-poem.teach",
      prompt: "Teach it: describe a step-by-step way to approach a poem you've never seen.",
      modelAnswer:
        "First read it through and work out the literal meaning: what is happening or being described. Next think about the deeper meaning or theme, such as loss or friendship. Then identify the speaker and the tone, and whether the mood changes. Finally, pick out key images, words and sounds and explain how they create that mood and meaning.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "reading-poem.exam-tap",
          question: "In the poem, tap the word that suggests Grandad used the tools for a long time.",
          text: "the chisel sharp, the hammer [worn],",
          explanation: "Worn suggests years of use: the hammer carries the marks of his work.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "reading-poem.exam-tone",
          question: "Which word best describes the tone of \"Grandad's Shed\"?",
          options: [
            { text: "Tender and sorrowful", correct: true, feedback: "Yes. Love and grief run through it." },
            { text: "Angry", feedback: "There's sadness, not anger." },
            { text: "Comic", feedback: "Nothing is played for laughs." },
            { text: "Excited", feedback: "It's quiet and reflective." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "reading-poem.exam-short",
          question: "Explain the effect of the line \"the smell of sawdust, oil and home\". [2]",
          modelAnswer: "The list of smells appeals to the senses, making the shed vivid and real.\nEnding with \"home\" shows the shed meant comfort and belonging, because of Grandad, which makes his absence feel more painful.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Speaker", meaning: "The voice in a poem (not always the poet)." },
        { term: "Theme", meaning: "The big idea a text explores (loss, love, nature, identity)." },
        { term: "Tone", meaning: "The attitude or feeling in the voice (tender, bitter, joyful)." },
      ],
      points: [
        "1 Literal meaning → 2 theme → 3 speaker and tone → 4 language and sound.",
        "Look for shifts in mood, often near the end.",
        "Short lines and sentences slow the pace and add weight.",
      ],
      mistakes: ["Don't write \"the poet\" when you mean the speaker.", "Don't stay at the literal level."],
      examTips: ["Pick two or three short quotations and explain them closely, rather than retelling the whole poem."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "reading-poem.p-speaker",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The voice in a poem is called:",
      "options": [
        {
          "text": "The speaker",
          "correct": true,
          "feedback": "Yes: not always the poet."
        },
        {
          "text": "The author always",
          "feedback": "Not always."
        },
        {
          "text": "The chorus",
          "feedback": "No."
        },
        {
          "text": "The narrator only",
          "feedback": "Speaker is the usual term."
        }
      ]
    },
    {
      "id": "reading-poem.p-shift",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A poem is joyful for three stanzas, then the last stanza is about loss. What should you comment on?",
      "options": [
        {
          "text": "The shift in mood and why it comes at the end",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Only the first stanza",
          "feedback": "Miss the turn."
        },
        {
          "text": "The number of words",
          "feedback": "Not meaningful."
        },
        {
          "text": "The font",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "reading-poem.p-tap-image",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that suggests the old tools are waiting for their owner.",
      "text": "His tools hang, [waiting], row on row;",
      "explanation": "Waiting personifies the tools.",
      "form": "tap"
    },
    {
      "id": "reading-poem.p-sort-tone",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which tone fits each line?",
      "columns": [
        "Joyful",
        "Sorrowful",
        "Angry"
      ],
      "rows": [
        {
          "label": "Bells rang out and children danced",
          "answer": [
            0
          ]
        },
        {
          "label": "The empty chair still waits for you",
          "answer": [
            1
          ]
        },
        {
          "label": "How dare they tear our forest down!",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Tone from word choice.",
      "form": "table"
    },
    {
      "id": "reading-poem.p-short-steps",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two questions to ask when reading a new poem. [2]",
      "modelAnswer": "What is the poem about, literally and more deeply (its theme)?\nWho is the speaker and what is the tone (or which images create the mood)?",
      "form": "short"
    },
    {
      "id": "reading-poem.p-write-poem-analysis",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Re-read \"Grandad's Shed\" from the lesson. Write a paragraph explaining how the poet presents memory and loss. [5]",
      "modelAnswer": "Identifies the theme of memory and loss of a grandfather.\nAnalyses the tools \"waiting\" (personification, his absence).\nAnalyses the senses (smell of \"sawdust, oil and home\", \"breathe him in\").\nComments on the ending (\"The light goes pale\") and its quiet, sad effect.\nUses embedded quotations.",
      "form": "writing"
    },
    {
      "id": "reading-poem.p-st-poem",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Read the poem (written for this question).\n\"Morning Bus\"\nThe bus is late, the rain is cold,\nmy shoes are wet, my coat is old.\nBut then my best friend waves hello,\nand suddenly the sun says go.",
      "parts": [
        {
          "kind": "mcq",
          "id": "reading-poem.p-st-poem-1",
          "question": "How does the mood change?",
          "options": [
            {
              "text": "From angry to calm",
              "feedback": "Not quite."
            },
            {
              "text": "From happy to sad",
              "feedback": "The opposite."
            },
            {
              "text": "From gloomy to happy",
              "correct": true,
              "feedback": "Yes. The friend's wave lifts the mood."
            },
            {
              "text": "It stays the same",
              "feedback": "It changes."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "reading-poem.p-st-poem-2",
          "question": "Tap the word that begins the change of mood.",
          "text": "[But] then my best friend waves hello,",
          "explanation": "But signals the turn.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "reading-poem.p-st-poem-3",
          "question": "What is the rhyme scheme of the poem?",
          "modelAnswer": "AABB (cold/old, hello/go).",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
