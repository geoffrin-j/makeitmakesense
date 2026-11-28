import type { Topic } from "../../schema";

export const newParagraph: Topic = {
  id: "new-paragraph",
  title: "When to start a new paragraph",
  summary: "TiPToP: start a new paragraph for a new time, place, topic or person speaking. Why a wall of text loses readers, and how long a paragraph should be.",
  minutes: 11,
  screens: [
    {
      type: "hook",
      messages: ["Imagine a whole page of writing with no breaks: one block of text from top to bottom."],
      question: {
        kind: "mcq",
        id: "new-paragraph.hook",
        question: "Why is that hard to read?",
        options: [
          { text: "There's nothing to show where one idea ends and the next begins", correct: true, feedback: "Yes. Paragraphs are signposts: each new one tells the reader something has changed." },
          { text: "The words are too long", feedback: "The words might be fine. The problem is that nothing is grouped." },
          { text: "It has too many full stops", feedback: "Full stops end sentences; paragraphs group sentences into ideas." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Paragraph",
      statement: "A paragraph is a group of sentences about one main idea. Start a new paragraph when the time, place, topic or speaker changes (TiPToP).",
    },
    {
      type: "chat",
      messages: [
        "**TiPToP** sums up when to start a new paragraph:\n**Ti**me: \"The next morning…\"\n**P**lace: \"Back at the camp…\"\n**To**pic: a new idea or point in an argument\n**P**erson: a new speaker in dialogue, or a new character in focus",
        "Show a new paragraph by starting a new line, either indented or with a blank line before it. Be consistent.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "new-paragraph.where",
        question: "\"…We packed the tent and fell asleep. Three days later, we reached the summit.\" Should there be a new paragraph?",
        options: [
          { text: "Yes, at \"Three days later\": the time changes", correct: true, feedback: "Yes. A jump in time is a clear signal for a new paragraph." },
          { text: "No: it's the same trip", feedback: "Same trip, but a new time. TiPToP says new paragraph." },
          { text: "Yes, at \"fell asleep\"", feedback: "The change comes with \"Three days later\"." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "How long? Usually three to six sentences in an essay or article: long enough to develop one idea, short enough to read easily.",
        "A **one-sentence paragraph** can be powerful in a story for a dramatic moment: \"Then the lights went out.\" Use it rarely.",
      ],
    },
    {
      type: "trap",
      messages: ["A student starts a new paragraph after every sentence \"to make it easy to read\"."],
      question: {
        kind: "mcq",
        id: "new-paragraph.too-many",
        question: "What's the problem?",
        options: [
          { text: "Ideas aren't developed or grouped, so the writing feels disjointed", correct: true, feedback: "Yes. A paragraph should develop an idea with several sentences. Breaking every sentence hides the structure." },
          { text: "Nothing: more paragraphs are always clearer", feedback: "Too many breaks are as unhelpful as none." },
          { text: "It uses too much paper", feedback: "The real issue is structure, not space." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Where should the new paragraphs go? \"Ama arrived at the station at dawn. The platform was empty and cold. Meanwhile, in the city, her brother was still asleep. He had no idea she was coming. \"Ama!\" a voice shouted. She spun round.\"",
      steps: [
        "\"Meanwhile, in the city\" changes the place and person in focus: new paragraph.",
        "\"Ama!\" is a new speaker's words: new paragraph for the speech.",
        "\"She spun round\" is Ama's reaction to the shout; it can stay with the speech or start a short new paragraph.",
      ],
      answer: "New paragraphs at \"Meanwhile, in the city\" and at the speech \"Ama!\".",
    },
    {
      type: "explain-it",
      id: "new-paragraph.teach",
      prompt: "Teach it: explain TiPToP and give an example of each change.",
      modelAnswer:
        "TiPToP is a reminder to start a new paragraph when the Time changes (\"The next day…\"), the Place changes (\"Back at school…\"), the Topic changes (a new point in an argument, such as moving from cost to safety), or the Person changes (a new speaker in dialogue, or the story switching to another character).",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "new-paragraph.exam-sort",
          question: "Which TiPToP change does each opening show?",
          columns: ["Time", "Place", "Topic", "Person"],
          rows: [
            { label: "Two weeks later, …", answer: [0] },
            { label: "Across the river, …", answer: [1] },
            { label: "Another reason to ban phones is…", answer: [2] },
            { label: "\"I'm not going,\" said Leo.", answer: [3] },
          ],
          explanation: "A time jump, a new place, a new point in an argument and a new speaker each start a new paragraph.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "new-paragraph.exam-tap",
          question: "Tap the first word of the sentence that should start a new paragraph.",
          text: "The match ended in a draw. Both teams were exhausted. [Later] that evening, the coach called a meeting.",
          explanation: "Later that evening changes the time: new paragraph.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "new-paragraph.exam-why",
          question: "Explain why writers use paragraphs. [2]",
          modelAnswer: "Paragraphs group sentences about one idea, making the writing organised and easy to follow.\nA new paragraph signals a change of time, place, topic or speaker, guiding the reader through the text.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Paragraph", meaning: "A group of sentences about one main idea." }],
      points: [
        "TiPToP: new paragraph for a new Time, Place, Topic or Person.",
        "In dialogue, each new speaker gets a new paragraph.",
        "Essays and articles: usually 3–6 sentences per paragraph.",
        "A one-sentence paragraph can create drama in a story; use it rarely.",
      ],
      mistakes: ["Don't write one long block.", "Don't break after every sentence."],
      examTips: ["Examiners reward clear paragraphing: plan one paragraph per main idea before you write."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "new-paragraph.p-tiptop",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What does TiPToP stand for?",
      "options": [
        {
          "text": "Time, Place, Topic, Person",
          "correct": true,
          "feedback": "Yes. Start a new paragraph when any of these changes."
        },
        {
          "text": "Tense, Punctuation, Tone, Purpose",
          "feedback": "Not quite: Time, Place, Topic, Person."
        },
        {
          "text": "Text, Plot, Theme, Pace",
          "feedback": "Time, Place, Topic, Person."
        },
        {
          "text": "Title, Paragraph, Topic, Point",
          "feedback": "TiPToP is about what changes: time, place, topic, person."
        }
      ]
    },
    {
      "id": "new-paragraph.p-speaker",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In a story, when should a new paragraph start in dialogue?",
      "options": [
        {
          "text": "Never in dialogue",
          "feedback": "Dialogue needs paragraphs to show who's speaking."
        },
        {
          "text": "Each time a new person speaks",
          "correct": true,
          "feedback": "Yes. New speaker, new line."
        },
        {
          "text": "Only at the end of the conversation",
          "feedback": "Each new speaker needs a new paragraph."
        },
        {
          "text": "Every three lines",
          "feedback": "It depends on speakers, not length."
        }
      ]
    },
    {
      "id": "new-paragraph.p-tap-new",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the first word of the sentence that should start a new paragraph.",
      "text": "We reached the campsite at dusk and lit a fire. [The] next morning, we woke to snow.",
      "explanation": "The next morning is a change of time: new paragraph.",
      "form": "tap"
    },
    {
      "id": "new-paragraph.p-sort-tiptop",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Which change starts a new paragraph?",
      "columns": [
        "Time",
        "Place",
        "Topic",
        "Person"
      ],
      "rows": [
        {
          "label": "Later that night…",
          "answer": [
            0
          ]
        },
        {
          "label": "Inside the cave…",
          "answer": [
            1
          ]
        },
        {
          "label": "A second reason is cost.",
          "answer": [
            2
          ]
        },
        {
          "label": "\"Run!\" shouted Tia.",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Time jump, new place, new point, new speaker.",
      "form": "table"
    },
    {
      "id": "new-paragraph.p-short-why",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain why writers use paragraphs. [2]",
      "modelAnswer": "Paragraphs group sentences about one idea, so the writing is organised and easy to follow.\nA new paragraph signals a change of time, place, topic or person.",
      "form": "short"
    },
    {
      "id": "new-paragraph.p-write-story",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write the start of a story in three short paragraphs, changing time, place or person at each new paragraph. [4]",
      "modelAnswer": "Writes three paragraphs that tell the start of a story.\nEach new paragraph begins at a clear change of time, place, topic or person.\nUses a time or place phrase to signal the change.\nThe story is coherent across the paragraphs.",
      "form": "writing"
    },
    {
      "id": "new-paragraph.p-st-para",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Read the passage.\n\"Leo arrived at the beach early. The sand was still cold. Meanwhile, at home, his sister was searching for her phone. She had no idea Leo had borrowed it.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "new-paragraph.p-st-para-1",
          "question": "Tap the first word of the sentence that should start a new paragraph.",
          "text": "Leo arrived at the beach early. The sand was still cold. [Meanwhile], at home, his sister was searching for her phone.",
          "explanation": "Meanwhile, at home changes place and person.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "new-paragraph.p-st-para-2",
          "question": "Which TiPToP changes happen at that point?",
          "options": [
            {
              "text": "Only topic",
              "feedback": "It's a story: place and person change."
            },
            {
              "text": "Place and person",
              "correct": true,
              "feedback": "Yes. From the beach to home, and from Leo to his sister."
            },
            {
              "text": "Only time",
              "feedback": "The place and person change."
            },
            {
              "text": "None",
              "feedback": "Something clearly changes."
            }
          ]
        },
        {
          "kind": "written",
          "id": "new-paragraph.p-st-para-3",
          "question": "Explain why starting a new paragraph here helps the reader.",
          "modelAnswer": "It signals that the story has moved to a different place and character, so the reader can follow the change.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
