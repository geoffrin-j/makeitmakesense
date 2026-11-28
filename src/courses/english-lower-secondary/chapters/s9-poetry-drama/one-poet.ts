import type { Topic } from "../../schema";

export const onePoet: Topic = {
  id: "one-poet",
  title: "Comparing poems by one poet",
  summary: "Reading several poems by the same poet: tracing recurring concerns, images and forms, noticing how the poet's attitude develops or contrasts between poems, and writing a comparison that keeps both poems in view.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A poet writes two poems about her childhood home: one, early in her career, full of warm colour; one, years later, describing the house sold and empty."],
      question: {
        kind: "mcq",
        id: "one-poet.hook",
        question: "What makes comparing them rewarding?",
        options: [
          { text: "The same subject and poet, but a changed attitude: we see how time reshapes memory", correct: true, feedback: "Yes. Comparing one poet's poems reveals development and contrast." },
          { text: "They're identical", feedback: "Their moods differ." },
          { text: "There's nothing to compare", feedback: "There's a clear shift." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Look for recurring elements:** subjects (home, family, nature), images (birds, water, light), forms (sonnets, free verse), and voice.",
        "**Look for shifts:** the same image used differently (light as hope in one poem, as harsh exposure in another), or a changed attitude to the same subject.",
      ],
    },
    {
      type: "name-it",
      term: "Comparing one poet's work",
      statement: "Comparing poems by one poet means identifying recurring concerns, images and techniques, and explaining similarities and differences in how each poem uses them, especially changes in attitude. Integrate both poems in each point, with evidence from each.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "one-poet.image",
        question: "A poet uses birds in two poems: soaring free in one, trapped behind glass in the other. What's the best comparison?",
        options: [
          { text: "The recurring bird image is reversed: from freedom to confinement, reflecting a darker attitude", correct: true, feedback: "Yes. Same image, opposite meaning." },
          { text: "Both poems are about birds", feedback: "Too literal." },
          { text: "The poet likes birds", feedback: "Not analysis." },
          { text: "The second poem is better", feedback: "A judgement without comparison." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Paragraph pattern:** shared element → how Poem A uses it (quotation + effect) → how Poem B uses it differently or similarly (quotation + effect) → what the comparison reveals.",
        "**Context can help:** if the poems were written years apart, the change might reflect the poet's life, but keep the focus on the poems.",
      ],
    },
    {
      type: "trap",
      messages: ["A student compares two poems by the same poet by writing about the poet's biography for three paragraphs."],
      question: {
        kind: "mcq",
        id: "one-poet.biography",
        question: "What's the problem?",
        options: [
          { text: "The comparison should focus on the poems' language, form and ideas; biography only supports", correct: true, feedback: "Yes. Analyse the poems, not the life." },
          { text: "Nothing", feedback: "The poems are barely discussed." },
          { text: "Biography is banned", feedback: "It can support, briefly." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Compare: Poem A describes the poet's home as \"a lantern in the dark\"; Poem B, written after it's sold, calls it \"a shell the tide forgot\".",
      steps: [
        "Shared subject: the childhood home.",
        "Poem A: lantern: warmth, guidance, safety.",
        "Poem B: shell: empty, abandoned, lifeless; reveals grief and loss.",
      ],
      answer: "Both poems centre on the poet's childhood home, but the images reverse: in Poem A it is \"a lantern in the dark\", glowing with safety and guidance, whereas in Poem B it is \"a shell the tide forgot\", empty and abandoned. The contrast shows how loss has turned a source of comfort into a reminder of absence.",
    },
    {
      type: "explain-it",
      id: "one-poet.teach",
      prompt: "Teach it: how do you compare two poems by the same poet?",
      modelAnswer:
        "Identify what the poems share, such as subjects, recurring images, forms or voice, and then how each poem uses them, noting similarities and especially changes in attitude. Keep both poems in each paragraph, with a quotation and its effect from each, and explain what the comparison reveals. Context, like the poems being written years apart, can support the analysis but shouldn't replace it.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "one-poet.exam-sort",
          question: "Recurring element or change between two poems?",
          columns: ["Recurring element", "Change"],
          rows: [
            { label: "Both poems are set by the sea.", answer: [0] },
            { label: "The sea is calm in one and violent in the other.", answer: [1] },
            { label: "Both are written in free verse.", answer: [0] },
            { label: "The speaker moves from hope to despair.", answer: [1] },
          ],
          explanation: "Look for both.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "one-poet.exam-tap",
          question: "Tap the connective that introduces the contrast between the poems.",
          text: "In Poem A the garden blooms, [whereas] in Poem B it lies overgrown.",
          explanation: "Whereas signals the contrast.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "one-poet.exam-short",
          question: "Why can comparing two poems by the same poet be revealing? Give two reasons. [2]",
          modelAnswer: "It shows recurring concerns and images that are central to the poet's work.\nIt reveals how the poet's attitude or style develops or contrasts between poems.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Recurring image", meaning: "An image a poet returns to across different poems." }],
      points: [
        "Find shared subjects, images, forms and voice.",
        "Track changes in attitude or in how an image is used.",
        "Integrate both poems in each point.",
        "Context supports; it doesn't replace analysis.",
      ],
      mistakes: ["Don't write a biography instead of a comparison."],
      examTips: ["The same image used differently is a gift for comparison."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "one-poet.p-recurring",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A poet uses birds in several poems. What should a comparison explore?",
      "options": [
        {
          "text": "How the bird image is used similarly or differently across the poems",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Whether the poet likes birds",
          "feedback": "Not analysis."
        },
        {
          "text": "The species of bird",
          "feedback": "Not the point."
        },
        {
          "text": "How many birds appear",
          "feedback": "Counting isn't analysis."
        }
      ]
    },
    {
      "id": "one-poet.p-biography",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "When comparing two poems by one poet, how should biography be used?",
      "options": [
        {
          "text": "Briefly, only where it illuminates the poems",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "As most of the essay",
          "feedback": "No."
        },
        {
          "text": "Instead of analysis",
          "feedback": "No."
        },
        {
          "text": "Never",
          "feedback": "It can help, briefly."
        }
      ]
    },
    {
      "id": "one-poet.p-tap-contrast",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the connective that introduces the contrast.",
      "text": "In the early poem the house glows, [whereas] in the late poem it stands empty.",
      "explanation": "Whereas signals contrast.",
      "form": "tap"
    },
    {
      "id": "one-poet.p-sort-op",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Recurring element or change?",
      "columns": [
        "Recurring",
        "Change"
      ],
      "rows": [
        {
          "label": "Both poems are set by the sea",
          "answer": [
            0
          ]
        },
        {
          "label": "The sea is calm in one, violent in the other",
          "answer": [
            1
          ]
        },
        {
          "label": "Both use free verse",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Look for both.",
      "form": "table"
    },
    {
      "id": "one-poet.p-fix-compare",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Join with *whereas*: \"In Poem A home is a lantern. In Poem B home is an empty shell.\"",
      "fields": [
        {
          "answers": [
            "In Poem A home is a lantern, whereas in Poem B home is an empty shell.",
            "In Poem A, home is a lantern, whereas in Poem B, home is an empty shell.",
            "In Poem A home is a lantern, whereas in Poem B it is an empty shell."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Integrated comparison.",
      "form": "fix"
    },
    {
      "id": "one-poet.p-short-reveal",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why can comparing two poems by the same poet be revealing? Give three reasons. [3]",
      "modelAnswer": "It shows recurring concerns and images central to the poet's work.\nIt reveals changes in attitude over time.\nThe same image used differently highlights shifts in meaning.",
      "form": "short"
    },
    {
      "id": "one-poet.p-write-compare",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a comparative paragraph (5 sentences) on how a poet might use the image of a door in two poems: one hopeful, one fearful. [5]",
      "modelAnswer": "Identifies the shared image of a door.\nExplains its hopeful use in the first poem.\nExplains its fearful use in the second.\nUses comparative connectives.\nConcludes with what the change reveals.",
      "form": "writing"
    },
    {
      "id": "one-poet.p-st-poems",
      "kind": "case",
      "marks": 5,
      "level": "difficult",
      "passage": "Read the summaries.\nEarly poem: the poet's childhood home is \"a lantern in the dark\".\nLater poem (after it was sold): the home is \"a shell the tide forgot\".",
      "parts": [
        {
          "kind": "grid",
          "id": "one-poet.p-st-poems-1",
          "question": "What does each image suggest?",
          "columns": [
            "Warmth and safety",
            "Emptiness and loss"
          ],
          "rows": [
            {
              "label": "a lantern in the dark",
              "answer": [
                0
              ]
            },
            {
              "label": "a shell the tide forgot",
              "answer": [
                1
              ]
            }
          ],
          "explanation": "Two images, one subject.",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "one-poet.p-st-poems-2",
          "question": "What has changed between the poems?",
          "options": [
            {
              "text": "The poet's attitude to the home: from comfort to loss",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Nothing",
              "feedback": "The attitude changes."
            },
            {
              "text": "The subject",
              "feedback": "It's the same home."
            },
            {
              "text": "The poet",
              "feedback": "Same poet."
            }
          ]
        },
        {
          "kind": "written",
          "id": "one-poet.p-st-poems-3",
          "question": "Write one comparative sentence about the two images. [2]",
          "modelAnswer": "Uses a comparative connective (whereas, while, in contrast).\nExplains how the images reveal a change from comfort to loss.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
