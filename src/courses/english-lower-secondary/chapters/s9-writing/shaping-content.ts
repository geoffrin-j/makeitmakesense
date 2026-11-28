import type { Topic } from "../../schema";

export const shapingContent: Topic = {
  id: "shaping-content",
  title: "Shaping content for impact",
  summary: "Selecting and shaping material for maximum impact: choosing the most telling details and examples, cutting what dilutes, placing the strongest material where it lands hardest, and building to a climax or turning point.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A charity speech has ten statistics. A second version uses one statistic and one story about a single child."],
      question: {
        kind: "mcq",
        id: "shaping-content.hook",
        question: "Which is likely to have more impact?",
        options: [
          { text: "The second: one vivid story and one figure are easier to feel and remember", correct: true, feedback: "Yes. Selection beats accumulation." },
          { text: "The first: more facts are always stronger", feedback: "Too many facts blur together." },
          { text: "No difference", feedback: "Selection changes impact." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Select the telling detail:** one specific detail (*her shoes, two sizes too big*) does more than a list of general facts.",
        "**Cut what dilutes:** if a point repeats or weakens your main effect, remove it, even if it's true.",
        "**Place for impact:** strongest at the start (to hook) or end (to linger); build towards a climax; save a twist for when it matters.",
      ],
    },
    {
      type: "name-it",
      term: "Shaping content",
      statement: "Shaping content means selecting the most telling details and examples, cutting material that dilutes the effect, and arranging what remains so the strongest moments land hardest: a hook, a build, and a climax or final impression placed for maximum impact.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "shaping-content.detail",
        question: "Describing poverty in a story, which detail is most telling?",
        options: [
          { text: "He cut the mouldy corner off the bread and saved the rest for his sister.", correct: true, feedback: "Yes. One specific action reveals hardship and love." },
          { text: "He was very poor.", feedback: "Tells, doesn't show." },
          { text: "Many people are poor.", feedback: "General, not telling." },
          { text: "He had no money and no food and no clothes and no house.", feedback: "A list without focus." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Build to a climax:** order points from least to most powerful, or arrange a story so tension rises to a single turning point.",
        "**Echo for impact:** return at the end to a detail from the start, now changed, for a final resonant image.",
      ],
    },
    {
      type: "trap",
      messages: ["A student includes every idea from their plan in a 400-word description, giving each one sentence."],
      question: {
        kind: "mcq",
        id: "shaping-content.everything",
        question: "What's likely to happen?",
        options: [
          { text: "Nothing is developed, so no moment has impact: fewer ideas, developed, would be stronger", correct: true, feedback: "Yes. Depth over breadth." },
          { text: "It will be very vivid", feedback: "Spread thin, it won't be." },
          { text: "Nothing", feedback: "It loses impact." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Shape a speech arguing for a school mental-health room. You have: 3 statistics, 2 student stories, 1 teacher quote, and 4 minor practical points.",
      steps: [
        "Hook: open with the most moving student story.",
        "Build: one strong statistic, the teacher's quote, then the practical points briefly (only the two most persuasive).",
        "Climax: end with the second story's hopeful outcome and a call to action. Cut the weaker statistics and practical points.",
      ],
      answer: "Open with the most moving story; support with one strong statistic and the teacher's quote; mention only the two most persuasive practical points; end with the hopeful second story and a clear call to action. Cut the rest so every remaining piece has impact.",
    },
    {
      type: "explain-it",
      id: "shaping-content.teach",
      prompt: "Teach it: how do you shape content for maximum impact?",
      modelAnswer:
        "Select the most telling, specific details and examples rather than piling up general facts, and cut anything that repeats or weakens the effect. Arrange what remains for impact: a strong hook, a build towards a climax or turning point, and a final image or point that lingers, possibly echoing the opening. Develop fewer ideas in depth instead of mentioning many briefly.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "shaping-content.exam-sort",
          question: "Keep or cut, for a speech aiming to move the audience to help a flood-hit village?",
          columns: ["Keep", "Cut"],
          rows: [
            { label: "A child's story of losing her school books", answer: [0] },
            { label: "The history of the village's founding in 1820", answer: [1] },
            { label: "One clear figure: 300 homes damaged", answer: [0] },
            { label: "A list of every road name in the village", answer: [1] },
          ],
          explanation: "Keep what serves the effect.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "shaping-content.exam-tap",
          question: "Tap the most telling detail.",
          text: "The flat was cold. [Her coat hung on the back of the door, still damp from yesterday's rain.] It was a Tuesday.",
          explanation: "The damp coat reveals hardship more powerfully than general statements.",
        },
        {
          format: "writing",
          kind: "written",
          id: "shaping-content.exam-write",
          question: "Write a paragraph (5 sentences) describing a busy train station that builds to one striking final detail. [5]",
          modelAnswer: "Describes the station with selected, specific details.\nAvoids listing too many general details.\nBuilds the description in a deliberate order.\nEnds with one striking, telling detail.\nThe final detail leaves an impression or shifts the mood."
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Telling detail", meaning: "A specific detail that reveals much more than it states." }],
      points: [
        "Select: telling details, the best examples.",
        "Cut: repetition and anything that dilutes.",
        "Place: hook, build, climax, lingering end.",
        "Depth over breadth.",
      ],
      mistakes: ["Don't include everything from your plan.", "Don't pile up statistics."],
      examTips: ["In IGCSE composition, selection and control count more than quantity."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "shaping-content.p-telling",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a telling detail about poverty?",
      "options": [
        {
          "text": "He saved the crusts for his little sister.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "He had a shirt.",
          "feedback": "Not telling."
        },
        {
          "text": "Poverty is bad.",
          "feedback": "General."
        },
        {
          "text": "He was poor.",
          "feedback": "Tells."
        }
      ]
    },
    {
      "id": "shaping-content.p-select",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A persuasive speech has ten statistics. What's usually most effective?",
      "options": [
        {
          "text": "Read them all faster",
          "feedback": "No."
        },
        {
          "text": "Keep all ten",
          "feedback": "They blur together."
        },
        {
          "text": "Remove all evidence",
          "feedback": "No."
        },
        {
          "text": "Keep one or two strong ones and a vivid example",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "shaping-content.p-sort-keep",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Keep or cut, for a speech to help a flood-hit village?",
      "columns": [
        "Keep",
        "Cut"
      ],
      "rows": [
        {
          "label": "A child's story of losing her books",
          "answer": [
            0
          ]
        },
        {
          "label": "The village's founding date",
          "answer": [
            1
          ]
        },
        {
          "label": "One clear figure: 300 homes damaged",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Keep what serves the effect.",
      "form": "table"
    },
    {
      "id": "shaping-content.p-fix-detail",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Replace with a telling detail: \"She was very nervous.\" (Show it through an action.)",
      "fields": [
        {
          "answers": [
            "She twisted her ring round and round.",
            "She bit her nails.",
            "Her hands shook.",
            "She tapped her foot.",
            "Her hands trembled.",
            "She chewed her lip.",
            "She twisted her sleeve.",
            "She picked at her nails."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Show, don't tell.",
      "form": "fix"
    },
    {
      "id": "shaping-content.p-short-place",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Where should the strongest material go in a speech, and why? [2]",
      "modelAnswer": "At the start (to hook) or end (to linger).\nReaders and listeners remember beginnings and endings best.",
      "form": "short"
    },
    {
      "id": "shaping-content.p-write-build",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write 3 sentences describing a market that build to one striking final detail. [3]",
      "modelAnswer": "Uses selected, specific details.\nBuilds in a deliberate order.\nEnds with a striking, telling detail.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
