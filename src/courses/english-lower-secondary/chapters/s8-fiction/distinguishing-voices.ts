import type { Topic } from "../../schema";

export const distinguishingVoices: Topic = {
  id: "distinguishing-voices",
  title: "Distinguishing voices",
  summary: "Telling apart the voices in a text: narrator, author and characters; multiple narrators; free indirect style, where narration slips into a character's thoughts; and how voice shapes the reader's sympathies.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["\"Mrs Okafor looked at the pile of marking. Another weekend gone. Why did she ever become a teacher?\""],
      question: {
        kind: "mcq",
        id: "distinguishing-voices.hook",
        question: "Whose thoughts are \"Another weekend gone\" and the question?",
        options: [
          { text: "Mrs Okafor's: the third-person narration slips into her thoughts", correct: true, feedback: "Yes. There's no \"she thought\", but we hear her voice." },
          { text: "The author's own opinion", feedback: "They belong to the character." },
          { text: "Another character's", feedback: "No one else is present." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Author vs narrator:** the author writes the book; the narrator tells the story. A narrator can have opinions the author doesn't share.",
        "**Free indirect style:** third-person narration that takes on a character's voice and thoughts without speech marks or *she thought*. It brings us close to the character while staying in the third person.",
        "**Multiple narrators:** some novels switch narrators between chapters, letting readers compare perspectives on the same events.",
      ],
    },
    {
      type: "name-it",
      term: "Free indirect style",
      statement: "Free indirect style blends third-person narration with a character's own thoughts and voice, without quotation marks or reporting verbs. Distinguishing voices means recognising whose perspective you're hearing (narrator, character or a blend) and how that shapes the reader's sympathies.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "distinguishing-voices.which",
        question: "Which sentence uses free indirect style?",
        options: [
          { text: "He stared at the test. Brilliant. He hadn't revised a single page.", correct: true, feedback: "Yes. \"Brilliant\" is his sarcastic thought, inside the narration." },
          { text: "\"This is terrible,\" he said.", feedback: "That's direct speech." },
          { text: "He thought that the test was terrible.", feedback: "That's reported thought." },
          { text: "The test was on Monday.", feedback: "Plain narration." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Why it matters:** voice controls sympathy. If we hear events through one character's thoughts, we tend to side with them, even when they're wrong.",
        "**Multiple voices:** when two narrators disagree, the reader has to judge, which can create irony or suspense.",
      ],
    },
    {
      type: "trap",
      messages: ["A first-person narrator describes his classmates as \"boring sheep\". A student writes: \"The author thinks teenagers are boring.\""],
      question: {
        kind: "mcq",
        id: "distinguishing-voices.author",
        question: "What's the error?",
        options: [
          { text: "Confusing narrator and author: the narrator's attitude may be shown so we can judge him", correct: true, feedback: "Yes. Write \"the narrator\" and consider whether the author wants us to agree." },
          { text: "No error", feedback: "Narrator and author are different." },
          { text: "Sheep is a simile", feedback: "It's a metaphor, but that's not the error." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Identify the voices: Chapter 1 is narrated by a girl who thinks her new stepmother is cold. Chapter 2 is narrated by the stepmother, who is nervous and trying hard. What's the effect?",
      steps: [
        "Two first-person narrators with different views of the same relationship.",
        "Chapter 2 shows the reader what the girl can't see.",
        "Effect: dramatic irony and sympathy for both; the reader understands more than either character.",
      ],
      answer: "Using two narrators shows the same relationship from opposite sides. The stepmother's chapter reveals her nervousness, which the girl misreads as coldness, so the reader feels sympathy for both and understands more than either character.",
    },
    {
      type: "explain-it",
      id: "distinguishing-voices.teach",
      prompt: "Teach it: what is free indirect style, and why is it important to distinguish narrator from author?",
      modelAnswer:
        "Free indirect style is third-person narration that slips into a character's own thoughts and voice without speech marks or 'she thought', bringing the reader close to that character. It's important to distinguish narrator from author because a narrator's opinions may not be the author's: the author may want us to question or judge the narrator.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "distinguishing-voices.exam-sort",
          question: "How is the character's thought presented?",
          columns: ["Direct speech/thought", "Reported thought", "Free indirect style"],
          rows: [
            { label: "She wondered whether he would come.", answer: [1] },
            { label: "Would he come? He'd promised, after all.", answer: [2] },
            { label: "\"Will he come?\" she whispered.", answer: [0] },
          ],
          explanation: "Free indirect style has the character's voice without quotation marks or a reporting verb.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "distinguishing-voices.exam-tap",
          question: "Tap the word that is the character's own thought, not the narrator's.",
          text: "Kofi looked at the queue stretching round the block. [Typical]. He'd be here all day.",
          explanation: "Typical is Kofi's exasperated thought.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "distinguishing-voices.exam-short",
          question: "Why might a writer tell a story through two different narrators? Give two reasons. [2]",
          modelAnswer: "To show the same events from different perspectives, so the reader sees what each character misses.\nTo create dramatic irony, suspense or sympathy for more than one character.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Free indirect style", meaning: "Third-person narration that takes on a character's thoughts and voice." },
        { term: "Narrator", meaning: "The voice telling the story (not necessarily the author's view)." },
      ],
      points: [
        "Author ≠ narrator.",
        "Free indirect style: no speech marks, no \"she thought\", but the character's voice.",
        "Multiple narrators let readers compare perspectives.",
        "Voice shapes sympathy.",
      ],
      mistakes: ["Don't write \"the author thinks\" about a narrator's opinion."],
      examTips: ["Spotting a character's voice inside narration shows close reading."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "distinguishing-voices.p-narrator",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The narrator of a story says, \"I hate everyone.\" Does this mean the author hates everyone?",
      "options": [
        {
          "text": "Only in poems",
          "feedback": "No."
        },
        {
          "text": "No: the narrator and the author are different",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Only in diaries",
          "feedback": "No."
        },
        {
          "text": "Yes: the narrator is always the author",
          "feedback": "Not so."
        }
      ]
    },
    {
      "id": "distinguishing-voices.p-fis",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Tom stared at the rain. Brilliant. Another ruined match.\" Whose thoughts are \"Brilliant\" and the last sentence?",
      "options": [
        {
          "text": "The rain's",
          "feedback": "No."
        },
        {
          "text": "The author's",
          "feedback": "They're the character's."
        },
        {
          "text": "Tom's, through free indirect style",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Nobody's",
          "feedback": "They're Tom's."
        }
      ]
    },
    {
      "id": "distinguishing-voices.p-tap-thought",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the character's thought inside the narration.",
      "text": "Leila looked at the long queue. [Typical.] She'd be late again.",
      "explanation": "Typical is her own exasperated thought.",
      "form": "tap"
    },
    {
      "id": "distinguishing-voices.p-sort-thought",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "How is the thought presented?",
      "columns": [
        "Direct thought",
        "Reported thought",
        "Free indirect style"
      ],
      "rows": [
        {
          "label": "He wondered if she would call.",
          "answer": [
            1
          ]
        },
        {
          "label": "Would she call? She'd promised.",
          "answer": [
            2
          ]
        },
        {
          "label": "\"Will she call?\" he thought.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Three ways to present thought.",
      "form": "table"
    },
    {
      "id": "distinguishing-voices.p-fix-narrator",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the error in this analysis: \"The author thinks his classmates are boring.\" (The first-person narrator says it.)",
      "fields": [
        {
          "answers": [
            "The narrator thinks his classmates are boring."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Attribute the opinion to the narrator, not the author.",
      "form": "fix"
    },
    {
      "id": "distinguishing-voices.p-short-two",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain how telling a story through two different narrators can affect the reader. [3]",
      "modelAnswer": "Readers see the same events from different perspectives.\nThey may understand more than either character, creating dramatic irony.\nIt can create sympathy for both characters or make the reader judge who is reliable.",
      "form": "short"
    },
    {
      "id": "distinguishing-voices.p-st-voice",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Read the extract.\n\"Mr Hale counted the coins again. Not enough. It was never enough. He pushed the bills under the clock.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "distinguishing-voices.p-st-voice-1",
          "question": "Whose thoughts are \"Not enough. It was never enough.\"?",
          "options": [
            {
              "text": "Nobody's",
              "feedback": "They're his."
            },
            {
              "text": "The author's",
              "feedback": "They're the character's."
            },
            {
              "text": "Mr Hale's",
              "correct": true,
              "feedback": "Yes. Free indirect style."
            },
            {
              "text": "The clock's",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "distinguishing-voices.p-st-voice-2",
          "question": "Tap the action that suggests he's avoiding a problem.",
          "text": "He [pushed the bills under the clock].",
          "explanation": "Hiding the bills suggests avoidance.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "distinguishing-voices.p-st-voice-3",
          "question": "What can you infer about Mr Hale's situation? [1]",
          "modelAnswer": "He is struggling with money and worried about paying his bills.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
