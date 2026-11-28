import type { Topic } from "../../schema";

export const creatingEffects: Topic = {
  id: "creating-effects",
  title: "Creating effects in your writing",
  summary: "Using techniques on purpose in your own writing: deciding the effect first, choosing precise words and fresh images, controlling sound and rhythm, and avoiding clichés and overloaded description.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["\"The beautiful, sparkling, glittering, shining, magnificent lake was as blue as the sky.\""],
      question: {
        kind: "mcq",
        id: "creating-effects.hook",
        question: "What's wrong with it?",
        options: [
          { text: "Too many similar adjectives and a tired simile: the effect is cluttered, not vivid", correct: true, feedback: "Yes. More isn't better. One precise, fresh detail beats five vague ones." },
          { text: "It needs more adjectives", feedback: "It has far too many." },
          { text: "Nothing", feedback: "It overloads the reader." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Decide the effect first:** do you want the reader to feel calm, uneasy, amused? Then choose techniques that create that effect.",
        "**Precise verbs carry more than adjectives:** *the lake glittered* does the work of three adjectives.",
        "**Fresh images, not clichés:** *as blue as the sky*, *as cold as ice* and *heart pounding* have been used so often they no longer create pictures. Try *the lake held the whole sky*.",
      ],
    },
    {
      type: "name-it",
      term: "Crafting effects",
      statement: "Crafting effects means choosing techniques deliberately to create a chosen effect on the reader: precise verbs and nouns, fresh rather than clichéd images, controlled sound and sentence rhythm, and selective detail. Less, chosen well, is usually more.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "creating-effects.cliche",
        question: "Which is the freshest image for a crowded train?",
        options: [
          { text: "We were folded into the carriage like letters in an envelope.", correct: true, feedback: "Yes. An unexpected but fitting comparison." },
          { text: "We were packed like sardines.", feedback: "A cliché." },
          { text: "It was very, very crowded.", feedback: "No image at all." },
          { text: "It was as busy as a beehive.", feedback: "A cliché." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Sound and rhythm:** short sentences for shock; long, flowing ones for calm or a rush of thoughts; sibilance for quiet; plosives for violence.",
        "**Pathetic fallacy and symbolism** can carry mood without stating it: a wilting plant on the windowsill of a lonely flat.",
        "**Restraint:** one striking image per paragraph is often enough.",
      ],
    },
    {
      type: "trap",
      messages: ["A student puts a simile, a metaphor and personification into every sentence of a description \"to get marks\"."],
      question: {
        kind: "mcq",
        id: "creating-effects.overload",
        question: "What's the likely result?",
        options: [
          { text: "Overwritten, tiring prose where the techniques compete and lose their effect", correct: true, feedback: "Yes. Examiners reward controlled, purposeful choices, not quantity." },
          { text: "Full marks", feedback: "Quantity isn't what's rewarded." },
          { text: "A clearer description", feedback: "Usually the opposite." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Improve for an uneasy mood: \"It was a dark and scary night and I was very scared.\"",
      steps: [
        "Cut clichés and repetition (dark and scary night, very scared).",
        "Show fear through a precise detail and a verb.",
        "Control rhythm: end with a short sentence.",
      ],
      answer: "The streetlight flickered, caught its breath, and died. Somewhere behind me, a gate creaked. I didn't turn round.",
    },
    {
      type: "explain-it",
      id: "creating-effects.teach",
      prompt: "Teach it: give advice on using language techniques well in your own writing.",
      modelAnswer:
        "Decide the effect you want first, then choose techniques that create it. Use precise verbs and nouns rather than piling up adjectives, replace clichés with fresh, fitting images, and control sentence length and sound to match the mood. Be selective: one striking image is more powerful than many competing ones.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "creating-effects.exam-sort",
          question: "Cliché or fresh image?",
          columns: ["Cliché", "Fresh"],
          rows: [
            { label: "as cold as ice", answer: [0] },
            { label: "the frost had sugared every leaf", answer: [1] },
            { label: "time flew", answer: [0] },
            { label: "the afternoon melted like butter on toast", answer: [1] },
          ],
          explanation: "Fresh images surprise the reader; clichés don't.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "creating-effects.exam-fix",
          question: "Replace *went very quickly* with one precise verb: \"The fox went very quickly across the field.\"",
          fields: [{ answers: ["The fox raced across the field.", "The fox darted across the field.", "The fox sprinted across the field.", "The fox dashed across the field.", "The fox shot across the field.", "The fox streaked across the field.", "The fox bolted across the field.", "The fox flew across the field.", "The fox hurtled across the field.", "The fox sped across the field."], format: "sentence" }],
          explanation: "One precise verb replaces a weak verb and an adverb.",
        },
        {
          format: "writing",
          kind: "written",
          id: "creating-effects.exam-write",
          question: "Write 3–4 sentences describing an empty playground at night that create an uneasy mood. Use one fresh image and vary your sentence length. [4]",
          modelAnswer: "Creates a clear uneasy mood.\nUses one fresh, original image (not a cliché).\nUses precise verbs and selective detail.\nVaries sentence length for effect, e.g. ending on a short sentence.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Cliché", meaning: "An overused phrase that no longer creates a fresh picture." }],
      points: [
        "Decide the effect first.",
        "Precise verbs beat piled-up adjectives.",
        "Swap clichés for fresh, fitting images.",
        "Control rhythm and sound to match the mood.",
        "Be selective: one striking image per paragraph.",
      ],
      mistakes: ["Don't stack adjectives.", "Don't force techniques into every sentence."],
      examTips: ["IGCSE composition rewards controlled, deliberate language choices."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "creating-effects.p-cliche",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a cliché?",
      "options": [
        {
          "text": "as cold as ice",
          "correct": true,
          "feedback": "Yes. It's been used so often it creates no fresh picture."
        },
        {
          "text": "the wind sharpened its knives",
          "feedback": "That's fresh."
        },
        {
          "text": "the frost had sugared the hedges",
          "feedback": "That's fresh."
        },
        {
          "text": "the pond wore a glass lid",
          "feedback": "That's fresh."
        }
      ]
    },
    {
      "id": "creating-effects.p-restraint",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why can too many images in one paragraph weaken description?",
      "options": [
        {
          "text": "They compete, so none has impact and the writing feels overloaded",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Images are never allowed",
          "feedback": "They are, used selectively."
        },
        {
          "text": "It makes it too short",
          "feedback": "It makes it overloaded."
        },
        {
          "text": "Readers dislike description",
          "feedback": "Good description is valued."
        }
      ]
    },
    {
      "id": "creating-effects.p-tap-weak",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two clichés a writer should replace.",
      "text": "My heart was [pounding like a drum] and I was [as white as a sheet].",
      "explanation": "Both are overused comparisons.",
      "form": "tap"
    },
    {
      "id": "creating-effects.p-fix-verb",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Replace *walked slowly* with one precise verb: \"The old man walked slowly to the bus stop.\"",
      "fields": [
        {
          "answers": [
            "The old man shuffled to the bus stop.",
            "The old man trudged to the bus stop.",
            "The old man plodded to the bus stop.",
            "The old man ambled to the bus stop.",
            "The old man hobbled to the bus stop.",
            "The old man limped to the bus stop.",
            "The old man strolled to the bus stop.",
            "The old man crept to the bus stop.",
            "The old man dawdled to the bus stop."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One precise verb replaces verb + adverb.",
      "form": "fix"
    },
    {
      "id": "creating-effects.p-write-fresh",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Rewrite this using one fresh image instead of the cliché: \"The night was as black as coal.\" [3]",
      "modelAnswer": "Replaces the cliché with an original image.\nThe image fits the mood of a dark night.\nThe sentence is accurate and controlled.",
      "form": "writing"
    },
    {
      "id": "creating-effects.p-st-redraft",
      "kind": "case",
      "marks": 6,
      "level": "difficult",
      "passage": "Read the student's description.\n\"The beautiful, lovely, gorgeous sunset was as red as fire and it was really nice.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "creating-effects.p-st-redraft-1",
          "question": "What's wrong with each part?",
          "columns": [
            "Cliché",
            "Piled-up adjectives",
            "Vague"
          ],
          "rows": [
            {
              "label": "beautiful, lovely, gorgeous",
              "answer": [
                1
              ]
            },
            {
              "label": "as red as fire",
              "answer": [
                0
              ]
            },
            {
              "label": "really nice",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Three problems.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "creating-effects.p-st-redraft-2",
          "question": "Which redraft is strongest?",
          "options": [
            {
              "text": "The sunset was as red as a tomato.",
              "feedback": "Another cliché."
            },
            {
              "text": "The sunset was very, very beautiful.",
              "feedback": "Still vague."
            },
            {
              "text": "The sun bled into the sea, and the sky held its breath.",
              "correct": true,
              "feedback": "Yes. Fresh images and precise verbs."
            },
            {
              "text": "The sunset was red.",
              "feedback": "Plain, no effect."
            }
          ]
        },
        {
          "kind": "written",
          "id": "creating-effects.p-st-redraft-3",
          "question": "Explain why your chosen redraft is more effective. [2]",
          "modelAnswer": "Precise verbs (bled, held) do the work of several adjectives.\nFresh personification creates a vivid, original picture and a mood.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
