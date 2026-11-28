import type { Topic } from "../../schema";

export const poemsCultures: Topic = {
  id: "poems-cultures",
  title: "Poems from different times and cultures",
  summary: "Reading poems shaped by their place and time: how context (history, culture, the poet's experience) informs meaning, how poets use their own varieties of English, and how to bring context into analysis without retelling history.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A poem describes a grandmother's hands grinding spices and folding cloth. The poet grew up in one country and now lives in another."],
      question: {
        kind: "mcq",
        id: "poems-cultures.hook",
        question: "How might knowing the poet's background deepen your reading?",
        options: [
          { text: "The hands may stand for a heritage and home the poet misses or wants to hold on to", correct: true, feedback: "Yes. Context can turn a simple image into a symbol of identity and memory." },
          { text: "It doesn't matter at all", feedback: "Context often adds layers of meaning." },
          { text: "It tells you the poem is about cooking only", feedback: "The literal subject can carry deeper meaning." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Context** includes when and where a poem was written, events of the time, the poet's culture and experience, and the attitudes of the period.",
        "**Common themes** in poems from different cultures: identity, belonging between two cultures, memory of home, language itself, injustice, and family traditions.",
        "**Language as identity:** some poets mix Standard English with a home language or dialect. The switch can show pride, two identities, or a tension between them.",
      ],
    },
    {
      type: "name-it",
      term: "Context in poetry",
      statement: "Context is the background a poem was written in: time, place, culture and the poet's experience. Use it to illuminate meaning: link a contextual point to a specific image or choice in the poem, rather than writing a history lesson.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "poems-cultures.switch",
        question: "A poem is mostly in Standard English, but the grandmother's words are in Jamaican Creole. What might the switch suggest?",
        options: [
          { text: "Her voice and culture are distinct and valued; it may show the speaker's two worlds", correct: true, feedback: "Yes. The language choice carries identity." },
          { text: "The poet made mistakes in her lines", feedback: "It's a deliberate choice." },
          { text: "The grandmother is not important", feedback: "Giving her a distinct voice suggests the opposite." },
          { text: "Nothing", feedback: "Language switches are meaningful." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Older poems:** poems from earlier centuries may reflect attitudes to war, nature, duty or class that differ from ours. Note them, and consider how a reader then and a reader now might respond differently.",
        "**Good use of context:** *The image of the locked suitcase, written by a poet who left her country as a child, may suggest memories she can carry but never fully open.* Context is tied to the image.",
      ],
    },
    {
      type: "trap",
      messages: ["Asked to analyse a war poem, a student writes two paragraphs about the dates and causes of the war, then one line about the poem."],
      question: {
        kind: "mcq",
        id: "poems-cultures.history",
        question: "What's wrong?",
        options: [
          { text: "Context should support analysis of the poem, not replace it", correct: true, feedback: "Yes. A sentence of context linked to an image is worth more than a page of history." },
          { text: "Nothing: history is important", feedback: "It matters only as it illuminates the poem." },
          { text: "They should add more dates", feedback: "That would make it worse." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Use context in analysis: a poem by a poet who moved countries as a child ends: \"I speak two tongues, and dream in neither.\"",
      steps: [
        "The image: speaking two languages but dreaming in neither.",
        "Context: the poet grew up between two countries and languages.",
        "Link: the line suggests not fully belonging to either culture, a sense of being in between.",
      ],
      answer: "Written by a poet who moved countries as a child, the line \"I speak two tongues, and dream in neither\" suggests that knowing two languages hasn't brought belonging in either world; the paradox of dreaming \"in neither\" captures a feeling of being caught in between.",
    },
    {
      type: "explain-it",
      id: "poems-cultures.teach",
      prompt: "Teach it: how should you use context when analysing a poem?",
      modelAnswer:
        "Use context, such as when and where the poem was written and the poet's culture or experience, only where it helps explain the poem. Link each contextual point to a specific image, word or choice, showing how it deepens the meaning, rather than retelling history. Consider language choices, such as switching between Standard English and a home language, as expressions of identity.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "poems-cultures.exam-sort",
          question: "Good or poor use of context?",
          columns: ["Good", "Poor"],
          rows: [
            { label: "Linking the poet's migration to the image of an empty suitcase", answer: [0] },
            { label: "A paragraph listing the poet's birthplace and schools", answer: [1] },
            { label: "Explaining how a 19th-century reader might view the soldier's duty differently from us", answer: [0] },
            { label: "Retelling the causes of a war without mentioning the poem", answer: [1] },
          ],
          explanation: "Context must illuminate the poem.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "poems-cultures.exam-tap",
          question: "Tap the paradox that suggests the speaker belongs nowhere.",
          text: "I have two homes and [I am a guest in both].",
          explanation: "Having two homes but being a guest in both suggests not truly belonging to either.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "poems-cultures.exam-short",
          question: "Why might a poet write some lines in a home language or dialect and others in Standard English? [2]",
          modelAnswer: "To show the speaker's two cultures or identities and the movement between them.\nTo give a voice (often a family member's) authenticity and value, or to show pride in their heritage.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Context", meaning: "The time, place, culture and experience a text was written in." }],
      points: [
        "Themes: identity, belonging, memory, language, injustice, tradition.",
        "Language switches can express identity.",
        "Link context to a specific image or choice.",
        "Consider readers then and now.",
      ],
      mistakes: ["Don't write a history lesson instead of analysis."],
      examTips: ["One linked sentence of context beats a paragraph of facts."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "poems-cultures.p-context",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is the best way to use context in poetry analysis?",
      "options": [
        {
          "text": "Link it to a specific image or choice in the poem",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Only give dates",
          "feedback": "Dates alone don't help."
        },
        {
          "text": "Write a separate history essay",
          "feedback": "That replaces analysis."
        },
        {
          "text": "Ignore it completely",
          "feedback": "It can add meaning."
        }
      ]
    },
    {
      "id": "poems-cultures.p-tap-paradox",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the paradox that suggests the speaker belongs nowhere.",
      "text": "I carry two passports and [I am a stranger in both].",
      "explanation": "Being a stranger in both countries suggests not truly belonging to either.",
      "form": "tap"
    },
    {
      "id": "poems-cultures.p-sort-context",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Good or poor use of context?",
      "columns": [
        "Good",
        "Poor"
      ],
      "rows": [
        {
          "label": "Linking a poet's exile to the image of a locked door",
          "answer": [
            0
          ]
        },
        {
          "label": "A paragraph on the poet's schools",
          "answer": [
            1
          ]
        },
        {
          "label": "Considering how readers then and now might react",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Context must illuminate the poem.",
      "form": "table"
    },
    {
      "id": "poems-cultures.p-short-language",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why might a poet mix Standard English with a home language or dialect? [2]",
      "modelAnswer": "To show the speaker's two cultures or identities.\nTo give a voice authenticity and express pride in their heritage.",
      "form": "short"
    },
    {
      "id": "poems-cultures.p-write-poem",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a short poem (6–8 lines) about a place that feels like home, using one image linked to culture or memory. [5]",
      "modelAnswer": "Focuses on a place that feels like home.\nIncludes an image linked to culture, family or memory.\nUses precise, vivid language.\nUses line breaks or form deliberately.\nCreates a clear mood or feeling.",
      "form": "writing"
    },
    {
      "id": "poems-cultures.p-st-poem",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the lines.\n\"My mother's kitchen speaks in two tongues:\none for the spices, one for the school forms.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "poems-cultures.p-st-poem-1",
          "question": "What does \"two tongues\" suggest?",
          "options": [
            {
              "text": "Two languages and two cultures in the family's life",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "The kitchen is noisy",
              "feedback": "Too literal."
            },
            {
              "text": "The mother is unkind",
              "feedback": "No."
            },
            {
              "text": "Cooking is difficult",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "grid",
          "id": "poems-cultures.p-st-poem-2",
          "question": "Which world does each belong to?",
          "columns": [
            "Home culture",
            "New country"
          ],
          "rows": [
            {
              "label": "spices",
              "answer": [
                0
              ]
            },
            {
              "label": "school forms",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Two worlds.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "poems-cultures.p-st-poem-3",
          "question": "How might context deepen your reading of these lines? [2]",
          "modelAnswer": "If the poet's family migrated, the lines may show them living between two cultures.\nThe kitchen becomes a symbol of identity, with heritage and new life side by side.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
