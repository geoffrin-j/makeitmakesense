import type { Topic } from "../../schema";

export const textOrganisation: Topic = {
  id: "text-organisation",
  title: "How texts are organised",
  summary: "The structures writers choose: chronological, problem–solution, cause–effect, compare–contrast and argument; how a story's structure shifts focus (flashback, zooming in, a cyclical ending); and how to comment on structure.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A news article opens with the most dramatic fact, then gives background. A story about the same event begins quietly, the night before."],
      question: {
        kind: "mcq",
        id: "text-organisation.hook",
        question: "Why do they start so differently?",
        options: [
          { text: "Each structure suits its purpose: the news informs quickly; the story builds tension", correct: true, feedback: "Yes. Structure is a choice, just like word choice." },
          { text: "One of them is wrong", feedback: "Both are deliberate." },
          { text: "It's random", feedback: "Writers plan structure for effect." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Non-fiction structures:** chronological (time order: recounts, biographies); problem–solution (a leaflet about bullying and what to do); cause–effect (why floods happen and what follows); compare–contrast (two phones); argument (points for and against, then a conclusion).",
        "**News** often uses an inverted pyramid: the most important facts first, then detail, then background.",
      ],
    },
    {
      type: "name-it",
      term: "Text structure",
      statement: "Text structure is how a whole text is organised and sequenced to suit its purpose: chronological, problem–solution, cause–effect, compare–contrast or argument in non-fiction; and in fiction, choices such as where to begin, flashbacks, shifts in focus and the type of ending.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "text-organisation.which",
        question: "A leaflet first describes the dangers of dehydration, then lists ways to drink more water. Which structure?",
        options: [
          { text: "Problem–solution", correct: true, feedback: "Yes. The problem is dehydration; the solutions are the tips." },
          { text: "Chronological", feedback: "It isn't in time order." },
          { text: "Compare–contrast", feedback: "It doesn't compare two things." },
          { text: "Argument", feedback: "There are no points against." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Fiction structures:** linear (start to end), **flashback** (jumping back in time), **in medias res** (starting in the middle of the action), a **cyclical** ending that returns to the opening, and shifts in **focus**: from a wide view of a setting down to one small detail, or from outside to a character's thoughts.",
        "**Commenting on structure:** say what the writer does at that point, and why. *The writer begins in the middle of the chase to grab attention, then flashes back to explain how it started.*",
      ],
    },
    {
      type: "trap",
      messages: ["Asked about structure, a student writes: \"The writer uses the metaphor 'a sea of faces'.\""],
      question: {
        kind: "mcq",
        id: "text-organisation.not-language",
        question: "What's the problem?",
        options: [
          { text: "That's language, not structure: structure is about order, focus and shape across the text", correct: true, feedback: "Yes. A structure point would be: \"The focus narrows from the crowd to one face.\"" },
          { text: "Nothing", feedback: "Metaphors are language features." },
          { text: "They should have quoted more", feedback: "The issue is answering the wrong question." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Comment on the structure of a short story that opens with a girl standing at a grave, then goes back a year to show her friendship with the person who died, and ends at the grave again.",
      steps: [
        "Opening: in the present, with a mystery (whose grave?).",
        "Flashback: the past explains the relationship and builds sympathy.",
        "Cyclical ending: returning to the grave, now with full understanding.",
      ],
      answer: "The story uses a flashback inside a cyclical structure. Opening at the grave creates mystery; the flashback shows the friendship, so when we return to the grave at the end, the loss feels much more moving.",
    },
    {
      type: "explain-it",
      id: "text-organisation.teach",
      prompt: "Teach it: what is text structure, and how should you write about it?",
      modelAnswer:
        "Text structure is how a writer organises and sequences a whole text, such as chronological order, problem and solution, or in stories a flashback or a cyclical ending. To write about it, identify what the writer does at a particular point, such as where the text begins, a shift in focus, or a change in time, and explain why, linking it to the effect on the reader.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "text-organisation.exam-sort",
          question: "Which structure suits each text?",
          columns: ["Chronological", "Problem–solution", "Compare–contrast", "Argument"],
          rows: [
            { label: "A review weighing up two games consoles", answer: [2] },
            { label: "A biography of an athlete", answer: [0] },
            { label: "An essay on whether homework should be banned", answer: [3] },
            { label: "A guide to beating exam stress", answer: [1] },
          ],
          explanation: "Match the structure to the purpose.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "text-organisation.exam-tap",
          question: "Tap the phrase that signals a flashback.",
          text: "Jaya stared at the medal. [Ten years earlier], she had been too afraid to swim.",
          explanation: "Ten years earlier moves the story back in time.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "text-organisation.exam-short",
          question: "A story begins: \"The car was upside down, and its wheels were still spinning.\" Explain why a writer might open in the middle of the action. [2]",
          modelAnswer: "It grabs the reader's attention immediately with drama.\nIt raises questions (what happened? is anyone hurt?) that make the reader want to read on.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Flashback", meaning: "A scene that jumps back to an earlier time." },
        { term: "In medias res", meaning: "Starting a story in the middle of the action." },
        { term: "Cyclical structure", meaning: "An ending that returns to the opening." },
      ],
      points: [
        "Non-fiction: chronological, problem–solution, cause–effect, compare–contrast, argument.",
        "News: the inverted pyramid (key facts first).",
        "Fiction: where it starts, flashbacks, shifts in focus, the ending.",
        "Comment: what the writer does at that point + why.",
      ],
      mistakes: ["Don't answer a structure question with language features."],
      examTips: ["Useful structure words: opens, shifts, narrows, returns, contrasts, builds to, ends with."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "text-organisation.p-chrono",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which text is most likely to be in chronological order?",
      "options": [
        {
          "text": "A dictionary",
          "feedback": "That's alphabetical."
        },
        {
          "text": "A for-and-against essay",
          "feedback": "That's organised by argument."
        },
        {
          "text": "A biography",
          "correct": true,
          "feedback": "Yes. Life events in time order."
        },
        {
          "text": "A product comparison",
          "feedback": "That's compare–contrast."
        }
      ]
    },
    {
      "id": "text-organisation.p-pyramid",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why do news reports put the key facts first?",
      "options": [
        {
          "text": "Readers get the most important information even if they stop early",
          "correct": true,
          "feedback": "Yes. That's the inverted pyramid."
        },
        {
          "text": "To build suspense",
          "feedback": "That's a story technique."
        },
        {
          "text": "Because the background is unimportant",
          "feedback": "Background still matters, just less."
        },
        {
          "text": "By accident",
          "feedback": "It's a deliberate structure."
        }
      ]
    },
    {
      "id": "text-organisation.p-medias",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A story begins: \"I was halfway down the cliff when the rope snapped.\" What structure is this?",
      "options": [
        {
          "text": "Chronological from birth",
          "feedback": "No."
        },
        {
          "text": "A cyclical structure",
          "feedback": "We don't know yet if it returns to the opening."
        },
        {
          "text": "Problem–solution",
          "feedback": "That's a non-fiction structure."
        },
        {
          "text": "Starting in the middle of the action (in medias res)",
          "correct": true,
          "feedback": "Yes. It drops the reader straight into the drama."
        }
      ]
    },
    {
      "id": "text-organisation.p-tap-flashback",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase that signals a flashback.",
      "text": "Now, standing on the stage, Leila remembered [that cold morning six years ago] when she first sang.",
      "explanation": "It moves the story back in time.",
      "form": "tap"
    },
    {
      "id": "text-organisation.p-sort-structures",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which structure fits each text?",
      "columns": [
        "Problem–solution",
        "Cause–effect",
        "Compare–contrast"
      ],
      "rows": [
        {
          "label": "Why rivers flood and what happens next",
          "answer": [
            1
          ]
        },
        {
          "label": "Two holiday destinations side by side",
          "answer": [
            2
          ]
        },
        {
          "label": "Cyberbullying and how to deal with it",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Match the structure to the purpose.",
      "form": "table"
    },
    {
      "id": "text-organisation.p-short-purpose",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why is a leaflet about road safety often organised as problem–solution? [2]",
      "modelAnswer": "It first shows the dangers, so readers understand why it matters.\nIt then gives clear advice or solutions readers can act on.",
      "form": "short"
    },
    {
      "id": "text-organisation.p-short-cyclical",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A story begins and ends with a girl staring at the same empty swing. Explain the effect of this structure. [3]",
      "modelAnswer": "It's a cyclical structure: the ending returns to the opening image.\nThe repetition makes the reader notice what has changed since the start.\nIt gives the story a sense of completeness, and can make the ending more moving.",
      "form": "short"
    },
    {
      "id": "text-organisation.p-st-news",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Read the opening of a news report.\n\"A 12-year-old girl rescued her neighbour's dog from a frozen pond yesterday. Mia Osei, who lives in Hillside, heard barking on her way home from school.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "text-organisation.p-st-news-1",
          "question": "Which structure does the report use?",
          "options": [
            {
              "text": "Flashback",
              "feedback": "Not really: it's straight news."
            },
            {
              "text": "Inverted pyramid: key facts first",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Cyclical",
              "feedback": "No."
            },
            {
              "text": "For and against",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "text-organisation.p-st-news-2",
          "question": "Tap the word that tells you when it happened.",
          "text": "rescued her neighbour's dog from a frozen pond [yesterday]",
          "explanation": "When: yesterday.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "text-organisation.p-st-news-3",
          "question": "Why does the second sentence give background detail? [2]",
          "modelAnswer": "The first sentence gives the main event; the second adds detail about who and how.\nThis follows the inverted pyramid, adding information in order of importance.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
    {
      "id": "text-organisation.p-st-story",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the summary of a short story.\n\"It opens with an old man throwing away a medal. It then goes back sixty years to a battle where he saved a friend. It ends with a child finding the medal in the bin.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "text-organisation.p-st-story-1",
          "question": "Which structural feature is each?",
          "columns": [
            "Opening hook",
            "Flashback",
            "Ending with a new perspective"
          ],
          "rows": [
            {
              "label": "The man throws away a medal",
              "answer": [
                0
              ]
            },
            {
              "label": "Sixty years earlier, the battle",
              "answer": [
                1
              ]
            },
            {
              "label": "A child finds the medal",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Structure features.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "text-organisation.p-st-story-2",
          "question": "Why open with the medal being thrown away?",
          "options": [
            {
              "text": "It's the end of the story",
              "feedback": "It's the opening."
            },
            {
              "text": "To confuse the reader for no reason",
              "feedback": "It's deliberate."
            },
            {
              "text": "To give facts about medals",
              "feedback": "No."
            },
            {
              "text": "It raises a question: why would he throw it away?",
              "correct": true,
              "feedback": "Yes. Mystery makes us read on."
            }
          ]
        },
        {
          "kind": "written",
          "id": "text-organisation.p-st-story-3",
          "question": "Explain the effect of ending with the child finding the medal. [2]",
          "modelAnswer": "It shifts the focus to a new character and a new generation.\nIt suggests the story or memory might be rediscovered, which gives the ending hope or poignancy.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
