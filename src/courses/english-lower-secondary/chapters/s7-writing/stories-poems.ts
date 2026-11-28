import type { Topic } from "../../schema";

export const storiesPoems: Topic = {
  id: "stories-poems",
  title: "Writing stories and poems",
  summary: "Writing imaginative texts with deliberate choices: a focused plot with one turning point, structural choices (flashback, a cyclical ending), and poems built from a central image, learning from texts you've read.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A student's story covers a whole holiday: the flight, the hotel, every meal, ten days of events, and coming home."],
      question: {
        kind: "mcq",
        id: "stories-poems.hook",
        question: "What would make it stronger?",
        options: [
          { text: "Focusing on one key moment or event and developing it in detail", correct: true, feedback: "Yes. Short stories work best with a narrow focus: one incident, one change." },
          { text: "Adding more days", feedback: "That would make it thinner still." },
          { text: "Writing it as a list", feedback: "A list isn't a story." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Short stories:** few characters, one setting or two, one central problem, and a **turning point** where something changes. Start close to the action and end soon after the turning point.",
        "**Structural choices:** open in the middle of the action; use a flashback to reveal the past; a cyclical ending; a twist that's been hinted at.",
        "**Learn from reading:** borrow a technique from a story you admire (an opening line style, a repeated image), not its plot.",
      ],
    },
    {
      type: "name-it",
      term: "Crafting imaginative writing",
      statement: "Strong imaginative writing makes deliberate choices: a narrow focus with a clear turning point, a structure chosen for effect, characters revealed through detail, and for poems, a central image or idea developed with precise language, sound and form.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "stories-poems.turning",
        question: "Which is a turning point?",
        options: [
          { text: "The girl finally opens the letter and learns her brother is alive.", correct: true, feedback: "Yes. A moment that changes everything." },
          { text: "The girl walks to school.", feedback: "Routine, not a turning point." },
          { text: "It was sunny.", feedback: "Setting detail." },
          { text: "She had brown hair.", feedback: "Description." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Poems:** start from one image or moment (a grandmother's hands, a bus at dawn). Develop it through precise images, sound and line breaks. Choose a form deliberately: free verse for natural speech, a regular pattern for order or song.",
        "**Endings in poems** often shift: a new thought, a small surprise, or a return to the opening image, now seen differently.",
      ],
    },
    {
      type: "trap",
      messages: ["A story ends: \"And then I woke up. It was all a dream.\""],
      question: {
        kind: "mcq",
        id: "stories-poems.dream",
        question: "Why is this ending usually weak?",
        options: [
          { text: "It cancels everything that happened, so the reader feels cheated", correct: true, feedback: "Yes. Endings should resolve or reflect on the story's events, not erase them." },
          { text: "It's too short", feedback: "The problem is that it undoes the story." },
          { text: "Dreams are banned", feedback: "Not banned, but this ending is a cliché." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Plan a short story with a cyclical structure about a lost dog.",
      steps: [
        "Opening: an empty dog bowl by the back door, untouched for a week.",
        "Middle: the search; a turning point when a stranger calls about a dog found far away.",
        "Ending: return to the bowl, now with the dog eating from it: the same image, changed.",
      ],
      answer: "Open and close on the dog bowl: empty and untouched at the start, scraped clean at the end. The repeated image shows the change and makes the ending satisfying.",
    },
    {
      type: "explain-it",
      id: "stories-poems.teach",
      prompt: "Teach it: give three ways to make a short story more effective.",
      modelAnswer:
        "Keep a narrow focus on one key event with a clear turning point, rather than covering a long time. Make a deliberate structural choice, such as opening in the middle of the action or using a cyclical ending that returns to the opening image. Reveal characters through actions and details, and avoid weak endings like 'it was all a dream'.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "stories-poems.exam-sort",
          question: "Strong or weak choice for a short story?",
          columns: ["Strong", "Weak"],
          rows: [
            { label: "One afternoon, one problem, one change", answer: [0] },
            { label: "Ten characters introduced in the first paragraph", answer: [1] },
            { label: "A twist hinted at earlier in the story", answer: [0] },
            { label: "\"It was all a dream\"", answer: [1] },
          ],
          explanation: "Focus, foreshadowing and earned endings are strong.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "stories-poems.exam-tap",
          question: "Tap the word that signals a flashback.",
          text: "Ana held the trophy. She [remembered] the first race, when she had fallen at the start.",
          explanation: "Remembered takes the story back in time.",
        },
        {
          format: "writing",
          kind: "written",
          id: "stories-poems.exam-write",
          question: "Write a short poem (6–8 lines) built around one central image of your choice. [5]",
          modelAnswer: "Focuses on one clear central image or moment.\nDevelops the image with precise vocabulary.\nUses at least one figurative device (simile, metaphor or personification).\nUses sound or line breaks deliberately.\nEnds with a shift, surprise or return to the image.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Turning point", meaning: "The moment in a story when something important changes." }],
      points: [
        "Narrow focus: few characters, one problem, one change.",
        "Structure: in the middle of the action, flashback, cyclical, foreshadowed twist.",
        "Poems: one central image, precise language, deliberate form, a shift at the end.",
        "Borrow techniques from your reading, not plots.",
      ],
      mistakes: ["Don't end with \"it was all a dream\".", "Don't cover too much time."],
      examTips: ["In the exam, a well-crafted short story beats a long, rambling one."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "stories-poems.p-focus",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why do short stories work best with a narrow focus?",
      "options": [
        {
          "text": "To make them boring",
          "feedback": "No."
        },
        {
          "text": "To avoid characters",
          "feedback": "They need characters."
        },
        {
          "text": "Because long stories are banned",
          "feedback": "No."
        },
        {
          "text": "There's room to develop one event and change in detail",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "stories-poems.p-dream",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why is \"It was all a dream\" a weak ending?",
      "options": [
        {
          "text": "It cancels the story's events, so the reader feels cheated",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's too long",
          "feedback": "It's very short."
        },
        {
          "text": "It uses the past tense",
          "feedback": "No."
        },
        {
          "text": "Dreams are boring",
          "feedback": "Not the main reason."
        }
      ]
    },
    {
      "id": "stories-poems.p-sort-structure",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which structural choice is described?",
      "columns": [
        "Flashback",
        "Cyclical ending",
        "In medias res"
      ],
      "rows": [
        {
          "label": "The story begins mid-chase.",
          "answer": [
            2
          ]
        },
        {
          "label": "It ends where it started, at the old well.",
          "answer": [
            1
          ]
        },
        {
          "label": "The narrator recalls her first day at school.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Know the structural choices.",
      "form": "table"
    },
    {
      "id": "stories-poems.p-short-turning",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is a turning point in a story, and why does a story need one? [2]",
      "modelAnswer": "A turning point is the moment when something important changes.\nIt creates drama and gives the story a shape and purpose.",
      "form": "short"
    },
    {
      "id": "stories-poems.p-short-poem",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three pieces of advice for writing a strong poem. [3]",
      "modelAnswer": "Build the poem around one central image or moment.\nUse precise language and figurative devices instead of vague words.\nChoose line breaks, sound and form deliberately, and don't force rhyme.",
      "form": "short"
    },
    {
      "id": "stories-poems.p-st-story",
      "kind": "case",
      "marks": 4,
      "level": "average",
      "passage": "Read the opening of a student's story.\n\"I woke up. I had breakfast. I brushed my teeth. I went to school. At school, something strange happened.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "stories-poems.p-st-story-1",
          "question": "What is the main weakness?",
          "options": [
            {
              "text": "It starts too far from the action, with routine events",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "It's in the past tense",
              "feedback": "That's fine."
            },
            {
              "text": "It's too exciting",
              "feedback": "No."
            },
            {
              "text": "It uses dialogue",
              "feedback": "There's none."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "stories-poems.p-st-story-2",
          "question": "Tap the sentence where the story really begins.",
          "text": "I woke up. I had breakfast. I brushed my teeth. I went to school. [At school, something strange happened.]",
          "explanation": "The story starts with the strange event.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "stories-poems.p-st-story-3",
          "question": "Rewrite the opening so it starts closer to the action. [2]",
          "modelAnswer": "Begins at or near the strange event, cutting the routine.\nUses a hook, such as action, dialogue or a striking detail, e.g. \"The moment I walked into the classroom, every clock stopped.\"",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
