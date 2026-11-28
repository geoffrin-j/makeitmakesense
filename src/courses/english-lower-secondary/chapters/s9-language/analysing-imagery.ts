import type { Topic } from "../../schema";

export const analysingImagery: Topic = {
  id: "analysing-imagery",
  title: "Analysing imagery",
  summary: "IGCSE-level analysis of images: exploring several connotations of a key word, tracking patterns of imagery (semantic fields) across a passage, and explaining what the imagery suggests about character, setting and mood.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["In one passage, a city is described as having \"arteries of traffic\", \"a pulse of neon\" and \"lungs choked with smoke\"."],
      question: {
        kind: "mcq",
        id: "analysing-imagery.hook",
        question: "What do these images have in common?",
        options: [
          { text: "They all come from the body: the city is presented as a living, struggling organism", correct: true, feedback: "Yes. A pattern of related images (a semantic field) builds one big idea." },
          { text: "They're all similes", feedback: "They're metaphors." },
          { text: "Nothing", feedback: "They share the field of the human body." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Semantic field:** a group of words from the same area of meaning (war, illness, nature, the body). When images cluster in one field, the writer is building a sustained idea.",
        "**Several connotations:** strong answers explore more than one meaning. *\"Lungs choked with smoke\"* suggests pollution, but also illness and struggle to survive, and perhaps that the city is dying.",
      ],
    },
    {
      type: "name-it",
      term: "Analysing imagery",
      statement: "Analysing imagery means zooming in on key words to explore several connotations, noticing patterns (semantic fields) across a passage, and explaining what the imagery suggests about character, setting, mood or the writer's attitude, always linked to the effect on the reader.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "analysing-imagery.field",
        question: "\"The storm launched its attack; rain fired at the windows and the wind laid siege to the house.\" Which semantic field is used?",
        options: [
          { text: "War", correct: true, feedback: "Yes. Attack, fired, siege present the storm as an army." },
          { text: "Food", feedback: "No." },
          { text: "Music", feedback: "No." },
          { text: "School", feedback: "No." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Zoom in on one word:** in *\"the wind laid siege\"*, *siege* suggests not just an attack but a long, trapping assault, so the people inside feel surrounded with no escape.",
        "**Avoid** naming the technique and stopping. The examiner wants: the image → its connotations → what it suggests → its effect.",
      ],
    },
    {
      type: "trap",
      messages: ["A student writes: \"The writer uses a metaphor to make it more descriptive and help the reader imagine it.\""],
      question: {
        kind: "mcq",
        id: "analysing-imagery.generic",
        question: "Why does this score little?",
        options: [
          { text: "It could apply to any image: it doesn't explore what this image specifically suggests", correct: true, feedback: "Yes. Say what the specific words connote." },
          { text: "It's too detailed", feedback: "It's the opposite." },
          { text: "Metaphors don't count", feedback: "They do, when analysed." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Analyse: \"The old woman's hands were roots, gnarled and knotted, gripping the edge of the table.\"",
      steps: [
        "Image: hands as roots.",
        "Connotations: age and toughness (gnarled), deep connection to a place or family, holding on.",
        "Effect: she seems ancient and enduring, but \"gripping\" may also suggest fear of letting go.",
      ],
      answer: "The metaphor of hands as \"roots, gnarled and knotted\" suggests great age and toughness, as well as a deep connection to her home or family. \"Gripping\" adds another layer: she is clinging on, perhaps to life or to the past, which makes her seem both strong and vulnerable.",
    },
    {
      type: "explain-it",
      id: "analysing-imagery.teach",
      prompt: "Teach it: how do you write a high-level analysis of imagery?",
      modelAnswer:
        "Zoom in on the key words of the image and explore more than one connotation. Look for patterns across the passage, such as a semantic field of war or illness, which show the writer building a sustained idea. Explain what the imagery suggests about the character, setting or mood, and link it to the effect on the reader, instead of writing generic comments like 'it helps the reader imagine it'.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "analysing-imagery.exam-sort",
          question: "Which semantic field does each word belong to?",
          columns: ["War", "Illness", "Nature"],
          rows: [
            { label: "feverish", answer: [1] },
            { label: "blossomed", answer: [2] },
            { label: "ambush", answer: [0] },
            { label: "infected", answer: [1] },
          ],
          explanation: "Group words by area of meaning.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "analysing-imagery.exam-tap",
          question: "Tap the two words from the same semantic field (illness).",
          text: "Rumours [infected] the village, and soon a [fever] of panic spread from house to house.",
          explanation: "Infected and fever present the rumours as a disease.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "analysing-imagery.exam-short",
          question: "\"The classroom was a cage, and the clock was its jailer.\" Explore two connotations of the imagery. [3]",
          modelAnswer: "The cage suggests the pupils feel trapped and powerless, like animals.\nThe clock as jailer suggests time controls them and won't let them go.\nTogether the prison imagery creates a sense of boredom and longing for freedom.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Semantic field", meaning: "A group of words from the same area of meaning." }],
      points: [
        "Zoom in on key words; explore several connotations.",
        "Track patterns of imagery across the passage.",
        "Say what it suggests about character, setting, mood or attitude.",
        "Image → connotations → suggestion → effect.",
      ],
      mistakes: ["Don't write generic comments that fit any image."],
      examTips: ["IGCSE Paper 1 language questions reward exactly this kind of close analysis."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "analysing-imagery.p-field",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What is a semantic field?",
      "options": [
        {
          "text": "A farm",
          "feedback": "Not in English analysis."
        },
        {
          "text": "A group of words from the same area of meaning",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A paragraph",
          "feedback": "No."
        },
        {
          "text": "A type of rhyme",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "analysing-imagery.p-connotations",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"The city's veins pulsed with traffic.\" Which connotation is NOT suggested?",
      "options": [
        {
          "text": "The city is alive",
          "feedback": "That is suggested."
        },
        {
          "text": "Traffic flows constantly",
          "feedback": "Suggested."
        },
        {
          "text": "The city is quiet and asleep",
          "correct": true,
          "feedback": "Pulsing veins suggest the opposite."
        },
        {
          "text": "The city has energy",
          "feedback": "Suggested."
        }
      ]
    },
    {
      "id": "analysing-imagery.p-tap-war",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word from the semantic field of war.",
      "text": "The rain [attacked] the windows all night.",
      "explanation": "Attacked presents the rain as an enemy.",
      "form": "tap"
    },
    {
      "id": "analysing-imagery.p-sort-fields",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which semantic field?",
      "columns": [
        "Illness",
        "Nature",
        "War"
      ],
      "rows": [
        {
          "label": "fever",
          "answer": [
            0
          ]
        },
        {
          "label": "blossom",
          "answer": [
            1
          ]
        },
        {
          "label": "siege",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Group by meaning.",
      "form": "table"
    },
    {
      "id": "analysing-imagery.p-fix-field",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Replace *went* with a war-field verb: \"Rain went at the windows.\"",
      "fields": [
        {
          "answers": [
            "Rain attacked the windows.",
            "Rain assaulted the windows.",
            "Rain bombarded the windows.",
            "Rain battered the windows.",
            "Rain fired at the windows.",
            "Rain charged at the windows.",
            "Rain stormed the windows.",
            "Rain besieged the windows.",
            "Rain shelled the windows."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A verb from the field of war.",
      "form": "fix"
    },
    {
      "id": "analysing-imagery.p-short-roots",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "\"Her hands were roots.\" Give two connotations of the image. [2]",
      "modelAnswer": "Age and toughness: gnarled, old, enduring.\nDeep connection or holding on, to a place or family.",
      "form": "short"
    },
    {
      "id": "analysing-imagery.p-write-field",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write two sentences describing a storm using words from the semantic field of war. [3]",
      "modelAnswer": "Describes a storm.\nUses at least two words from the field of war.\nThe field creates a sense of violence or threat.",
      "form": "writing"
    },
    {
      "id": "analysing-imagery.p-st-city",
      "kind": "case",
      "marks": 3,
      "level": "easy",
      "passage": "Read the extract.\n\"The city's arteries were clogged with traffic, and its heart (the old market) beat slowly now.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "analysing-imagery.p-st-city-1",
          "question": "Which semantic field is used?",
          "options": [
            {
              "text": "School",
              "feedback": "No."
            },
            {
              "text": "War",
              "feedback": "No."
            },
            {
              "text": "Food",
              "feedback": "No."
            },
            {
              "text": "The human body",
              "correct": true,
              "feedback": "Yes."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "analysing-imagery.p-st-city-2",
          "question": "Tap the word that suggests the city is unhealthy.",
          "text": "The city's arteries were [clogged] with traffic",
          "explanation": "Clogged arteries suggest illness.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "analysing-imagery.p-st-city-3",
          "question": "What does \"beat slowly now\" suggest about the market? [1]",
          "modelAnswer": "It is declining or dying, with less life and activity than before.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
