import type { Topic } from "../../schema";

export const experimentingStructure: Topic = {
  id: "experimenting-structure",
  title: "Experimenting with structure",
  summary: "Using bold structures in your own writing: starting at the end, telling a story through letters or diary entries, single-moment narratives, a story in reverse, and cross-cutting between two scenes, while keeping the reader oriented.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A story is told entirely through text messages between two friends over one night."],
      question: {
        kind: "mcq",
        id: "experimenting-structure.hook",
        question: "What does this form allow?",
        options: [
          { text: "Immediacy and gaps: readers infer what happens between messages, which builds tension", correct: true, feedback: "Yes. An unusual structure can create effects a normal narrative can't." },
          { text: "Nothing different", feedback: "The form changes how we read." },
          { text: "It removes characters", feedback: "Characters come through their messages." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Structures to try:** **epistolary** (letters, emails, diary entries); **single moment** (a whole story in ten seconds, slowed down); **reverse chronology** (the story told backwards); **cross-cutting** (alternating two scenes that come together); **circular** (end exactly where you began, changed).",
        "**Choose for a reason:** the structure should create an effect (suspense, irony, intimacy), not just be different.",
      ],
    },
    {
      type: "name-it",
      term: "Experimental structure",
      statement: "Experimental structures (epistolary, single-moment, reverse chronology, cross-cutting, circular) can create suspense, irony or intimacy. They work when chosen for a clear effect and when the reader stays oriented through clear signals of time, place and voice.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "experimenting-structure.single",
        question: "A story describes only the three seconds before a penalty kick, in slow detail. What's the main effect?",
        options: [
          { text: "Time stretches, so the reader feels the unbearable tension of the moment", correct: true, feedback: "Yes. Slowing a single moment intensifies it." },
          { text: "It becomes boring", feedback: "Done well, it's gripping." },
          { text: "It skips the important part", feedback: "It focuses on it." },
          { text: "It becomes a poem", feedback: "It's still prose." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Keep the reader oriented:** use clear dates or headings in diaries, a consistent marker when cross-cutting (*Meanwhile, on the bridge…*), and a strong hook so the reader trusts the unusual form.",
        "**In exams:** a bold structure can stand out, but only if it's controlled. A clear circular or single-moment story is safer than a confusing reverse timeline.",
      ],
    },
    {
      type: "trap",
      messages: ["A student cross-cuts between five characters in a one-page story without any signals of who or where."],
      question: {
        kind: "mcq",
        id: "experimenting-structure.confusing",
        question: "What's the problem?",
        options: [
          { text: "Too many strands without orientation: the reader gets lost and the effect is lost", correct: true, feedback: "Yes. Fewer strands, clear signals." },
          { text: "Cross-cutting is never allowed", feedback: "It's a valid technique." },
          { text: "It needs more characters", feedback: "It needs fewer." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Plan a short story about a lost dog using cross-cutting between two scenes.",
      steps: [
        "Scene A: a girl searching the town at dusk, growing desperate.",
        "Scene B: the dog, lost, following a familiar smell through the streets.",
        "Alternate short sections, each ending on a small cliffhanger, until both arrive at the same bakery door.",
      ],
      answer: "Alternate between the girl's search and the dog's journey, each section ending with a hook, so the reader knows both are getting closer. The two strands meet at the bakery, making the reunion feel earned and suspenseful.",
    },
    {
      type: "explain-it",
      id: "experimenting-structure.teach",
      prompt: "Teach it: how can an experimental structure improve a story, and what must you be careful of?",
      modelAnswer:
        "An experimental structure, such as diary entries, a single slowed-down moment, cross-cutting or a circular ending, can create effects like suspense, irony or intimacy that a straightforward structure can't. It must be chosen for a clear effect, and the reader must stay oriented, with clear signals of time, place and voice. Fewer strands and strong control work better than a confusing form.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "experimenting-structure.exam-sort",
          question: "Which experimental structure is described?",
          columns: ["Epistolary", "Single moment", "Reverse chronology", "Cross-cutting"],
          rows: [
            { label: "Ten seconds on a cliff edge, in slow detail", answer: [1] },
            { label: "A story told through a soldier's letters home", answer: [0] },
            { label: "Scenes alternate between a thief and a detective", answer: [3] },
            { label: "Chapter 1 is the wedding; the last chapter is the first meeting", answer: [2] },
          ],
          explanation: "Bold structures, each with a purpose.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "experimenting-structure.exam-tap",
          question: "Tap the signal that keeps the reader oriented when the scene switches.",
          text: "Sana pushed through the crowd. [Meanwhile, across the river], the boat began to sink.",
          explanation: "It shows a switch of place at the same time.",
        },
        {
          format: "writing",
          kind: "written",
          id: "experimenting-structure.exam-write",
          question: "Write the opening of a story (5–6 sentences) told as two short diary entries on different dates. [5]",
          modelAnswer: "Uses a diary form with dates or headings.\nThe first entry establishes the narrator and situation.\nThe second entry, on a later date, shows a change or development.\nThe gap between entries creates curiosity or suspense.\nThe voice is consistent and the writing is controlled."
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Epistolary", meaning: "Told through letters, diaries, emails or messages." },
        { term: "Cross-cutting", meaning: "Alternating between two scenes or strands." },
      ],
      points: [
        "Options: epistolary, single moment, reverse, cross-cutting, circular.",
        "Choose the structure for a clear effect.",
        "Keep readers oriented: dates, headings, signals.",
        "Fewer strands, more control.",
      ],
      mistakes: ["Don't experiment so much that the reader gets lost."],
      examTips: ["A controlled single-moment or circular story can stand out in IGCSE composition."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "experimenting-structure.p-epistolary",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A story told through letters is called:",
      "options": [
        {
          "text": "cyclical",
          "feedback": "That returns to the start."
        },
        {
          "text": "chronological",
          "feedback": "Time order."
        },
        {
          "text": "in medias res",
          "feedback": "Starting mid-action."
        },
        {
          "text": "epistolary",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "experimenting-structure.p-single",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What is the main effect of a story describing only a few seconds in slow detail?",
      "options": [
        {
          "text": "Time stretches, intensifying the tension of the moment",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It confuses the reader",
          "feedback": "Not if controlled."
        },
        {
          "text": "It skips the action",
          "feedback": "It focuses on it."
        },
        {
          "text": "It removes characters",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "experimenting-structure.p-tap-signal",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the signal that orients the reader when the scene switches.",
      "text": "Ravi ran for the gate. [Meanwhile, at the station], the train doors closed.",
      "explanation": "It shows a switch of place.",
      "form": "tap"
    },
    {
      "id": "experimenting-structure.p-sort-exp",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which experimental structure?",
      "columns": [
        "Reverse chronology",
        "Cross-cutting",
        "Single moment"
      ],
      "rows": [
        {
          "label": "The story begins at a funeral and ends at a first meeting.",
          "answer": [
            0
          ]
        },
        {
          "label": "Scenes alternate between a lost child and a searching parent.",
          "answer": [
            1
          ]
        },
        {
          "label": "Thirty seconds on a diving board, described in slow detail.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Bold structures.",
      "form": "table"
    },
    {
      "id": "experimenting-structure.p-fix-signal",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Add an orienting signal at the start of the second sentence: \"Ana searched the market. The dog followed a smell down the alley.\"",
      "fields": [
        {
          "answers": [
            "Ana searched the market. Meanwhile, the dog followed a smell down the alley.",
            "Ana searched the market. Meanwhile the dog followed a smell down the alley.",
            "Ana searched the market. At the same time, the dog followed a smell down the alley."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Meanwhile signals a switch.",
      "form": "fix"
    },
    {
      "id": "experimenting-structure.p-short-orient",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three ways to keep readers oriented in a cross-cut story. [3]",
      "modelAnswer": "Limit the number of strands.\nUse clear signals (headings, names, Meanwhile…).\nGive each strand a distinctive voice, setting or detail.",
      "form": "short"
    },
    {
      "id": "experimenting-structure.p-write-diary",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write two short diary entries (2–3 sentences each, dated) that tell a story through the gap between them. [4]",
      "modelAnswer": "Uses dated diary entries.\nThe first entry sets up a situation.\nThe second shows a change.\nThe gap creates curiosity or meaning.",
      "form": "writing"
    },
    {
      "id": "experimenting-structure.p-st-plan",
      "kind": "case",
      "marks": 4,
      "level": "difficult",
      "passage": "Read the plan.\n\"A story told backwards: last scene a wedding; first scene two strangers bumping into each other at a bus stop.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "experimenting-structure.p-st-plan-1",
          "question": "What structure is planned?",
          "options": [
            {
              "text": "Frame narrative",
              "feedback": "No."
            },
            {
              "text": "Epistolary",
              "feedback": "No."
            },
            {
              "text": "Cross-cutting",
              "feedback": "No."
            },
            {
              "text": "Reverse chronology",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "experimenting-structure.p-st-plan-2",
          "question": "Tap the scene that would come first in the reader's experience.",
          "text": "last scene a [wedding]",
          "explanation": "In reverse chronology, the wedding is read first.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "experimenting-structure.p-st-plan-3",
          "question": "Explain one effect of telling the story backwards. [2]",
          "modelAnswer": "The reader knows the outcome, so interest shifts to how it came about.\nThe final scene (the first meeting) gains poignancy because the reader knows what it leads to.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
