import type { Topic } from "../../schema";

export const comparingThemes: Topic = {
  id: "comparing-themes",
  title: "Comparing themes across texts",
  summary: "Comparing how two texts treat the same theme: similar and different messages, how each writer develops the theme through character, setting and language, and structuring a comparative paragraph.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Story A: a boy leaves his village for the city and feels lost.\nStory B: a girl leaves the city for her grandmother's village and finds where she belongs."],
      question: {
        kind: "mcq",
        id: "comparing-themes.hook",
        question: "How do the two stories treat the theme of belonging?",
        options: [
          { text: "Both explore belonging, but A shows losing it and B shows finding it", correct: true, feedback: "Yes. Same theme, opposite journeys: that's the heart of a comparison." },
          { text: "They have nothing in common", feedback: "They share a theme." },
          { text: "They say exactly the same thing", feedback: "Their messages differ." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Compare on three levels:** (1) the **message**: what each text suggests about the theme; (2) the **methods**: how each develops it (character, setting, symbols, language, structure); (3) the **effect** on the reader.",
        "**Comparative language:** *Both… / Similarly…* for likeness; *Whereas… / In contrast… / However…* for difference; *While A…, B…* to hold both in one sentence.",
      ],
    },
    {
      type: "name-it",
      term: "Comparing themes",
      statement: "Comparing themes means identifying a shared theme, then explaining the similarities and differences in what each text suggests about it and how each writer develops it, with evidence from both. Integrated comparison keeps both texts in play in every paragraph.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "comparing-themes.integrated",
        question: "Which sentence compares most effectively?",
        options: [
          { text: "While the city in Story A is \"a maze of strangers\", the village in Story B feels \"like an open door\", showing opposite experiences of belonging.", correct: true, feedback: "Yes. Both texts, evidence and the idea in one sentence." },
          { text: "Story A is about a city. It is sad.", feedback: "Only one text, no comparison." },
          { text: "Both stories are good.", feedback: "No analysis." },
          { text: "Story B has a girl in it.", feedback: "A detail, not a comparison." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Paragraph pattern:** point of comparison → evidence from text A → evidence from text B → how they're similar or different → effect or meaning.",
        "**Look at methods too:** one writer may use setting as a symbol; the other may use dialogue. Comparing *how* earns more than comparing *what*.",
      ],
    },
    {
      type: "trap",
      messages: ["A comparison essay has four paragraphs about Story A followed by four about Story B, with one sentence linking them at the end."],
      question: {
        kind: "mcq",
        id: "comparing-themes.separate",
        question: "Why is this weaker?",
        options: [
          { text: "The texts are discussed separately, so most of the essay isn't actually comparing", correct: true, feedback: "Yes. Integrate: discuss both texts in each paragraph." },
          { text: "It has too many paragraphs", feedback: "The number isn't the problem." },
          { text: "It's fine", feedback: "Comparison should run throughout." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Write a comparative point on the theme of courage: Poem A shows a firefighter running into a burning house; Poem B shows a shy girl speaking up in class.",
      steps: [
        "Shared theme: courage.",
        "Difference: A shows physical, dramatic courage; B shows quiet, personal courage.",
        "Combined effect: together they suggest courage takes many forms.",
      ],
      answer: "Both poems celebrate courage, but in different forms: whereas the firefighter in Poem A shows dramatic, physical bravery, the girl in Poem B shows a quieter courage in simply raising her voice. Together they suggest that courage can be both public and private.",
    },
    {
      type: "explain-it",
      id: "comparing-themes.teach",
      prompt: "Teach it: how do you compare the way two texts treat the same theme?",
      modelAnswer:
        "Identify the shared theme, then compare what each text suggests about it and how each writer develops it, for example through characters, setting, symbols or language. Use evidence from both texts and comparative connectives like whereas and similarly, and keep both texts in each paragraph rather than writing about them separately. Finish each point by explaining the effect or meaning.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "comparing-themes.exam-sort",
          question: "Similarity or difference?",
          columns: ["Similarity", "Difference"],
          rows: [
            { label: "Both stories are about friendship.", answer: [0] },
            { label: "One friendship survives; the other ends.", answer: [1] },
            { label: "Both use a storm as a turning point.", answer: [0] },
            { label: "One is told in first person, the other in third.", answer: [1] },
          ],
          explanation: "Comparisons need both.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "comparing-themes.exam-tap",
          question: "Tap the connective that introduces a difference.",
          text: "Story A ends in hope, [whereas] Story B ends in loss.",
          explanation: "Whereas contrasts the two endings.",
        },
        {
          format: "writing",
          kind: "written",
          id: "comparing-themes.exam-write",
          question: "Choose two stories, films or poems you know that share a theme. Write a comparative paragraph (4–5 sentences). [4]",
          modelAnswer: "Identifies a shared theme.\nGives a similarity or difference in how each text treats it.\nRefers to specific details from both texts.\nUses comparative connectives and explains the effect or meaning.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Integrated comparison", meaning: "Discussing both texts together in each point, rather than one after the other." }],
      points: [
        "Compare message, methods and effect.",
        "Paragraph: point → A evidence → B evidence → similarity/difference → effect.",
        "Connectives: both, similarly; whereas, in contrast; while A…, B….",
        "Comparing how beats comparing what.",
      ],
      mistakes: ["Don't write about the texts separately."],
      examTips: ["IGCSE tasks often compare or evaluate ideas across two texts."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "comparing-themes.p-connective",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which connective shows a difference between two texts?",
      "options": [
        {
          "text": "similarly",
          "feedback": "That shows likeness."
        },
        {
          "text": "whereas",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "likewise",
          "feedback": "That shows likeness."
        },
        {
          "text": "both",
          "feedback": "That shows likeness."
        }
      ]
    },
    {
      "id": "comparing-themes.p-integrated",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What is integrated comparison?",
      "options": [
        {
          "text": "Comparing only titles",
          "feedback": "No."
        },
        {
          "text": "Listing quotations",
          "feedback": "No."
        },
        {
          "text": "Discussing both texts together within each point",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Writing about one text, then the other",
          "feedback": "That's separate, not integrated."
        }
      ]
    },
    {
      "id": "comparing-themes.p-sort-compare",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Similarity or difference?",
      "columns": [
        "Similarity",
        "Difference"
      ],
      "rows": [
        {
          "label": "Both stories are about loss.",
          "answer": [
            0
          ]
        },
        {
          "label": "One ends in hope, the other in despair.",
          "answer": [
            1
          ]
        },
        {
          "label": "Both use a storm as a symbol.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Comparisons need both.",
      "form": "table"
    },
    {
      "id": "comparing-themes.p-fix-whereas",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Join with *whereas*: \"Story A ends happily. Story B ends sadly.\"",
      "fields": [
        {
          "answers": [
            "Story A ends happily, whereas Story B ends sadly."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Whereas shows contrast.",
      "form": "fix"
    },
    {
      "id": "comparing-themes.p-short-theme",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Two stories explore friendship: in one it survives a betrayal; in the other it ends. Write one comparative sentence. [2]",
      "modelAnswer": "Uses a comparative connective (whereas, while, in contrast).\nClearly identifies the difference in how each story treats friendship.",
      "form": "short"
    },
    {
      "id": "comparing-themes.p-write-compare",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a comparative paragraph (4 sentences) about how two texts you know present courage. [4]",
      "modelAnswer": "Identifies the shared theme of courage.\nGives a similarity or difference.\nRefers to specific details from both texts.\nUses comparative connectives.",
      "form": "writing"
    },
    {
      "id": "comparing-themes.p-st-poems",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the summaries.\nPoem 1: a speaker remembers her grandmother's garden with joy.\nPoem 2: a speaker visits his grandfather's empty house with grief.",
      "parts": [
        {
          "kind": "grid",
          "id": "comparing-themes.p-st-poems-1",
          "question": "Similarity or difference?",
          "columns": [
            "Similarity",
            "Difference"
          ],
          "rows": [
            {
              "label": "Both are about a grandparent",
              "answer": [
                0
              ]
            },
            {
              "label": "One is joyful, one is grieving",
              "answer": [
                1
              ]
            },
            {
              "label": "Both use a place to hold memories",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Compare.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "comparing-themes.p-st-poems-2",
          "question": "Which connective best introduces the difference?",
          "options": [
            {
              "text": "also",
              "feedback": "That adds."
            },
            {
              "text": "similarly",
              "feedback": "That's likeness."
            },
            {
              "text": "both",
              "feedback": "That's likeness."
            },
            {
              "text": "whereas",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "written",
          "id": "comparing-themes.p-st-poems-3",
          "question": "Write one comparative sentence about the poems' moods. [1]",
          "modelAnswer": "E.g. \"Poem 1 remembers with joy, whereas Poem 2 is filled with grief.\"",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
