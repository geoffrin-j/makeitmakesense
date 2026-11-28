import type { Topic } from "../../schema";

export const plotStructure: Topic = {
  id: "plot-structure",
  title: "Plot and structure",
  summary: "How stories are built: opening, build-up, problem, climax and resolution, plus the structural choices writers make (flashbacks, cliffhangers, pace) and how to write about them.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Most stories you know follow a shape: a calm start, trouble builds, a big moment, then things settle."],
      question: {
        kind: "mcq",
        id: "plot-structure.hook",
        question: "What's the most exciting point of a story called?",
        options: [
          { text: "The climax", correct: true, feedback: "Yes. The climax is the turning point where tension is highest." },
          { text: "The resolution", feedback: "The resolution comes after: problems are sorted out." },
          { text: "The opening", feedback: "The opening introduces characters and setting." },
          { text: "The build-up", feedback: "The build-up leads to the climax." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Plot and structure",
      statement: "The plot is the sequence of events in a story. Structure is how the writer arranges them: often opening → build-up → problem → climax → resolution (the story mountain), but writers can change the order for effect.",
    },
    {
      type: "chat",
      messages: [
        "**Opening:** introduces characters, setting and often a hook. **Build-up:** things start to happen. **Problem (conflict):** something goes wrong. **Climax:** the tensest moment. **Resolution:** how it's sorted, or not.",
        "Writers play with structure: a **flashback** jumps back in time; a story can **start in the middle of the action** (in medias res); a **cliffhanger** stops at a tense moment; **short sentences** speed up the pace, long ones slow it down.",
      ],
    },
    {
      type: "visual",
      visual: "story-mountain",
      caption: "Step through the stages of a short story and see what each one does.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "plot-structure.flashback",
        question: "A story opens with a girl in hospital, then the next section begins: \"Three days earlier, Mira had been laughing on the beach.\" What structural technique is this?",
        options: [
          { text: "A flashback", correct: true, feedback: "Yes. It jumps back in time, making the reader wonder how she ended up in hospital." },
          { text: "A cliffhanger", feedback: "A cliffhanger stops at a tense moment; this jumps back in time." },
          { text: "The resolution", feedback: "This is near the start." },
          { text: "A simile", feedback: "That's a language technique, not structure." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["A student writes about structure: \"The writer uses the word 'gloomy' to describe the house.\""],
      question: {
        kind: "mcq",
        id: "plot-structure.language",
        question: "Why isn't this about structure?",
        options: [
          { text: "It's about a single word (language); structure is about order, focus and shifts across the text", correct: true, feedback: "Yes. Structure: \"The writer opens with a calm description, then shifts suddenly to danger.\" Language: individual words and techniques." },
          { text: "It is about structure", feedback: "One adjective is a language choice." },
        ],
      },
      after: ["Structure questions ask about the order of events, where the focus shifts, how the opening and ending connect, and changes in pace."],
    },
    {
      type: "worked",
      problem: "A story opens with a peaceful village festival, then a stranger arrives at night, then the village well is poisoned, then the stranger is unmasked in a chase, and finally the village celebrates again. Label the structure and comment on the ending.",
      steps: [
        "Opening: the peaceful festival. Build-up: the stranger arrives. Problem: the well is poisoned.",
        "Climax: the chase and unmasking. Resolution: the village celebrates.",
        "Comment: the ending mirrors the opening (a festival), giving a satisfying, circular structure that shows peace restored.",
      ],
      answer: "Opening → build-up → problem → climax → resolution, with a circular ending that echoes the opening festival.",
    },
    {
      type: "explain-it",
      id: "plot-structure.teach",
      prompt: "Teach it: what is the difference between commenting on language and commenting on structure? Give an example of each.",
      modelAnswer:
        "Language is about individual words and techniques, such as the verb \"crept\" suggesting fear. Structure is about how the whole text is organised: the order of events, where the focus shifts, changes in pace, and how the opening and ending connect, such as a story that opens calmly and then shifts suddenly to danger to shock the reader.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "plot-structure.exam-sort",
          question: "Which stage of the story mountain is each event?",
          columns: ["Opening", "Problem", "Climax", "Resolution"],
          rows: [
            { label: "Sam moves to a new town and meets his neighbours.", answer: [0] },
            { label: "Sam's dog goes missing.", answer: [1] },
            { label: "Sam finds the dog trapped on a cliff ledge during a storm.", answer: [2] },
            { label: "Sam and the dog are safe at home, and his neighbours become friends.", answer: [3] },
          ],
          explanation: "Introduce, complicate, peak, settle.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "plot-structure.exam-cliff",
          question: "A chapter ends: \"She turned the handle. The door was already unlocked.\" What is the effect of ending here?",
          options: [
            { text: "A cliffhanger: the reader wants to read on to find out who unlocked it", correct: true, feedback: "Yes. Ending at a tense moment builds suspense." },
            { text: "It resolves the story", feedback: "It raises a question rather than answering one." },
            { text: "It's a flashback", feedback: "It doesn't jump back in time." },
            { text: "It slows the pace", feedback: "It increases tension." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "plot-structure.exam-short",
          question: "Explain why a writer might start a story in the middle of the action. [2]",
          modelAnswer: "It grabs the reader's attention immediately with something exciting or dramatic.\nIt raises questions (what's happening, how did we get here?), so the reader wants to read on to find out."
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Plot", meaning: "The sequence of events in a story." },
        { term: "Structure", meaning: "How the writer arranges events and focus across a text." },
        { term: "Climax", meaning: "The point of highest tension." },
        { term: "Flashback", meaning: "A scene from an earlier time." },
        { term: "Cliffhanger", meaning: "Ending a section at a tense, unresolved moment." },
      ],
      points: [
        "Story mountain: opening → build-up → problem → climax → resolution.",
        "Structural choices: flashback, in medias res, cliffhanger, circular ending, shifts in focus, changes of pace.",
        "Short sentences speed up the pace; long ones slow it down.",
      ],
      mistakes: ["Don't answer a structure question with only single-word language points."],
      examTips: ["For structure, use words like opens with, then shifts to, builds up, ends with, contrasts with."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "plot-structure.p-climax",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is the climax of a story?",
      "options": [
        {
          "text": "The title",
          "feedback": "No."
        },
        {
          "text": "The ending",
          "feedback": "The resolution comes after."
        },
        {
          "text": "The first page",
          "feedback": "That's the opening."
        },
        {
          "text": "The point of highest tension",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "plot-structure.p-flashback",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why might a writer use a flashback?",
      "options": [
        {
          "text": "To end the story",
          "feedback": "That's a resolution."
        },
        {
          "text": "To confuse the reader for no reason",
          "feedback": "It's purposeful."
        },
        {
          "text": "To describe the weather",
          "feedback": "Not its purpose."
        },
        {
          "text": "To reveal something from the past that explains the present",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "plot-structure.p-sort-stage",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Which stage?",
      "columns": [
        "Opening",
        "Problem",
        "Climax",
        "Resolution"
      ],
      "rows": [
        {
          "label": "We meet Kemi on her farm.",
          "answer": [
            0
          ]
        },
        {
          "label": "A fire breaks out in the barn.",
          "answer": [
            1
          ]
        },
        {
          "label": "Kemi races in to rescue the goats.",
          "answer": [
            2
          ]
        },
        {
          "label": "The animals are safe; neighbours rebuild the barn.",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Story mountain.",
      "form": "table"
    },
    {
      "id": "plot-structure.p-fix-term",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the name for the part of a story where problems are sorted out.",
      "fields": [
        {
          "answers": [
            "resolution"
          ],
          "format": "text"
        }
      ],
      "explanation": "The resolution.",
      "form": "fix"
    },
    {
      "id": "plot-structure.p-short-mountain",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Name the five stages of the story mountain in order. [2]",
      "modelAnswer": "Opening, build-up, problem.\nClimax, resolution.",
      "form": "short"
    },
    {
      "id": "plot-structure.p-write-opening",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write the opening of a story (5–6 sentences) that starts in the middle of the action, then includes a short flashback. [5]",
      "modelAnswer": "Opens in the middle of exciting action.\nHooks the reader with a question or tension.\nIncludes a clearly signalled flashback (e.g. \"Three hours earlier…\").\nUses the past perfect or a time marker to show the jump.\nThe structure makes the reader want to read on.",
      "form": "writing"
    },
    {
      "id": "plot-structure.p-st-story",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "Read the summary.\n\"Ali finds a map in his grandfather's attic. He follows it into the hills, where he falls into a hidden cave. Trapped as night falls, he spots a tiny light. Following it, he finds a tunnel to the village and returns home a hero.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "plot-structure.p-st-story-1",
          "question": "Which stage?",
          "columns": [
            "Opening",
            "Problem",
            "Climax",
            "Resolution"
          ],
          "rows": [
            {
              "label": "Ali finds a map.",
              "answer": [
                0
              ]
            },
            {
              "label": "He falls into a hidden cave.",
              "answer": [
                1
              ]
            },
            {
              "label": "Trapped as night falls, he spots a light.",
              "answer": [
                2
              ]
            },
            {
              "label": "He returns home a hero.",
              "answer": [
                3
              ]
            }
          ],
          "explanation": "Story mountain.",
          "marks": 4
        },
        {
          "kind": "mcq",
          "id": "plot-structure.p-st-story-2",
          "question": "Which moment has the most tension?",
          "options": [
            {
              "text": "Finding the map",
              "feedback": "The opening."
            },
            {
              "text": "Being trapped as night falls",
              "correct": true,
              "feedback": "Yes: the climax."
            },
            {
              "text": "Returning home",
              "feedback": "The resolution."
            },
            {
              "text": "Following the map",
              "feedback": "Build-up."
            }
          ]
        },
        {
          "kind": "written",
          "id": "plot-structure.p-st-story-3",
          "question": "Why does the writer end with Ali as a hero?",
          "modelAnswer": "It gives a satisfying resolution in which his courage is rewarded.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
