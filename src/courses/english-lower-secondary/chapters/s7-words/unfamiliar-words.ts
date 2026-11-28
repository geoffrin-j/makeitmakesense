import type { Topic } from "../../schema";

export const unfamiliarWords: Topic = {
  id: "unfamiliar-words",
  title: "Working out unfamiliar words",
  summary: "Strategies for words you don't know: context clues (definition, example, contrast, mood), word parts, word class, and when and how to use a dictionary or thesaurus.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["\"After three days without food, the explorers were ravenous, and they devoured the stale bread in seconds.\""],
      question: {
        kind: "mcq",
        id: "unfamiliar-words.hook",
        question: "Without a dictionary, what does ravenous probably mean?",
        options: [
          { text: "Extremely hungry", correct: true, feedback: "Yes. Three days without food and devouring bread in seconds both point to it." },
          { text: "Very tired", feedback: "Possible after three days, but the eating clue points to hunger." },
          { text: "Angry", feedback: "Nothing in the sentence suggests anger." },
          { text: "Lost", feedback: "The sentence is about food." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Context clues** are hints in the words around. A **definition** clue explains the word (\"an archipelago, a group of islands\"). An **example** clue lists cases (\"reptiles such as lizards and snakes\"). A **contrast** clue gives an opposite (\"unlike his gregarious sister, Leo was shy\"). A **mood** clue comes from the feeling of the passage.",
        "**Word parts** help too: *mal*- means bad, so *malfunction* is a bad working, a fault.",
      ],
    },
    {
      type: "name-it",
      term: "Context clues",
      statement: "Context clues are hints in the surrounding text (a definition, examples, a contrast, or the mood) that help you work out an unfamiliar word. Combine them with word parts and word class, then check that your meaning makes sense in the sentence.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "unfamiliar-words.contrast",
        question: "\"Unlike his gregarious sister, who loved parties, Leo preferred his own company.\" Gregarious means:",
        options: [
          { text: "sociable", correct: true, feedback: "Yes. Unlike signals the contrast with Leo, and \"loved parties\" confirms it." },
          { text: "shy", feedback: "That describes Leo: unlike tells you the sister is the opposite." },
          { text: "older", feedback: "Nothing suggests age." },
          { text: "angry", feedback: "Loving parties suggests the opposite of shy, not anger." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Word class** narrows it down. In \"She spoke *tersely*\", the -ly and its position tell you it's an adverb describing how she spoke.",
        "**Dictionary last, not never.** When the clues aren't enough, or the exact meaning matters, check a dictionary. Choose the definition that fits your sentence: many words have several meanings.",
      ],
    },
    {
      type: "trap",
      messages: ["A student looks up *bank* and writes: \"The boat drifted towards the bank (a place that keeps money).\""],
      question: {
        kind: "mcq",
        id: "unfamiliar-words.multiple",
        question: "What went wrong?",
        options: [
          { text: "They took the first definition instead of the one that fits the context: the side of a river", correct: true, feedback: "Yes. Always test the definition in the sentence." },
          { text: "Dictionaries are always wrong", feedback: "The dictionary was right; the choice wasn't." },
          { text: "Nothing", feedback: "A boat drifting towards a building that stores money doesn't make sense." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Work out *arid*: \"The arid plain had not seen rain for months; the ground was cracked and nothing grew.\"",
      steps: [
        "Word class: it describes the plain, so it's an adjective.",
        "Clues: no rain for months, cracked ground, nothing grew.",
        "Try a meaning and test it: \"The dry plain had not seen rain for months.\" It fits.",
      ],
      answer: "Arid means very dry, with little or no rain.",
    },
    {
      type: "explain-it",
      id: "unfamiliar-words.teach",
      prompt: "Teach it: describe a step-by-step method for working out a word you don't know.",
      modelAnswer:
        "First, look at the word class from its position and ending. Next, look for context clues around it: a definition, examples, a contrast or the mood. Then break the word into parts to see if a root or prefix helps. Make a guess and test it by putting it in the sentence. If it still isn't clear, check a dictionary and choose the meaning that fits the context.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "unfamiliar-words.exam-sort",
          question: "Which kind of context clue helps with the word in bold?",
          columns: ["Definition", "Example", "Contrast"],
          rows: [
            { label: "The **nocturnal** animals, such as owls and bats, woke at dusk.", answer: [1] },
            { label: "She was **frugal**, a person who never wastes money.", answer: [0] },
            { label: "The first test was easy, but the second was **arduous**.", answer: [2] },
          ],
          explanation: "Such as gives examples; a person who… defines; but signals a contrast.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "unfamiliar-words.exam-tap",
          question: "Tap the word that signals a contrast clue for *timid*.",
          text: "The older puppy was bold, [whereas] the younger one was timid and hid behind the sofa.",
          explanation: "Whereas sets timid against bold.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "unfamiliar-words.exam-short",
          question: "\"The speaker's voice was so monotonous that half the audience fell asleep.\" What does *monotonous* mean? Give two clues that helped you. [3]",
          modelAnswer: "Monotonous means dull and unchanging in tone.\nA context clue: half the audience fell asleep, so it was boring.\nA word-part clue: mono means one, so one unchanging tone.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Context clue", meaning: "A hint in the surrounding text that helps you work out a word." }],
      points: [
        "Clues: definition, example (such as), contrast (unlike, whereas, but), mood.",
        "Use word parts and word class too.",
        "Guess, then test the meaning in the sentence.",
        "Dictionary: choose the definition that fits the context.",
      ],
      mistakes: ["Don't take a dictionary's first meaning without checking it fits."],
      examTips: ["When asked for a word's meaning, give a short synonym or phrase that would fit in the sentence."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "unfamiliar-words.p-contrast",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Unlike the noisy city, the village was tranquil.\" What does *tranquil* mean?",
      "options": [
        {
          "text": "dangerous",
          "feedback": "Nothing suggests danger."
        },
        {
          "text": "old-fashioned",
          "feedback": "The clue is about noise."
        },
        {
          "text": "busy",
          "feedback": "That's like the city, not unlike it."
        },
        {
          "text": "calm and quiet",
          "correct": true,
          "feedback": "Yes. Unlike signals a contrast with noisy."
        }
      ]
    },
    {
      "id": "unfamiliar-words.p-multiple",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"The judge will *sentence* him tomorrow.\" Which meaning of sentence fits?",
      "options": [
        {
          "text": "a group of words with a verb",
          "feedback": "That's the grammar meaning: it doesn't fit a judge."
        },
        {
          "text": "a short period of time",
          "feedback": "No."
        },
        {
          "text": "to give a punishment in court",
          "correct": true,
          "feedback": "Yes. Here it's a verb in a legal context."
        },
        {
          "text": "to write quickly",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "unfamiliar-words.p-tap-clue",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that gives an example clue for *amphibians*.",
      "text": "Amphibians, [such as] frogs and newts, can live on land and in water.",
      "explanation": "Such as introduces examples.",
      "form": "tap"
    },
    {
      "id": "unfamiliar-words.p-sort-clues",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which clue helps with the bold word?",
      "columns": [
        "Definition",
        "Example",
        "Contrast",
        "Word parts"
      ],
      "rows": [
        {
          "label": "The **biennial** festival, held every two years, was crowded.",
          "answer": [
            0
          ]
        },
        {
          "label": "Instead of being **lethargic**, she was full of energy.",
          "answer": [
            2
          ]
        },
        {
          "label": "**Antiseptic** (anti = against) stops infection.",
          "answer": [
            3
          ]
        },
        {
          "label": "**Citrus** fruits, like lemons and limes, are sour.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Spot the kind of clue.",
      "form": "table"
    },
    {
      "id": "unfamiliar-words.p-short-method",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two strategies for working out an unfamiliar word without a dictionary. [2]",
      "modelAnswer": "Use context clues in the surrounding text (a definition, example, contrast or mood).\nBreak the word into parts (prefix, root, suffix) or think about its word class.",
      "form": "short"
    },
    {
      "id": "unfamiliar-words.p-write-context",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a short passage (3–4 sentences) that uses the word *ominous* and includes enough context clues for a reader to guess its meaning. [4]",
      "modelAnswer": "Uses ominous correctly (threatening, suggesting something bad will happen).\nIncludes at least one clear context clue, e.g. dark clouds or a sense of danger.\nThe clues make the meaning guessable without a dictionary.\nWritten in accurate, linked sentences.",
      "form": "writing"
    },
    {
      "id": "unfamiliar-words.p-st-passage",
      "kind": "case",
      "marks": 5,
      "level": "average",
      "passage": "Read the passage.\n\"The hikers were famished. They had eaten nothing since dawn, and when they reached the hut they devoured every crumb.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "unfamiliar-words.p-st-passage-1",
          "question": "What does *famished* mean?",
          "options": [
            {
              "text": "Happy",
              "feedback": "No."
            },
            {
              "text": "Lost",
              "feedback": "No."
            },
            {
              "text": "Very hungry",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Very cold",
              "feedback": "The clues are about food."
            }
          ]
        },
        {
          "kind": "grid",
          "id": "unfamiliar-words.p-st-passage-2",
          "question": "Which clue is which?",
          "columns": [
            "Context clue",
            "Not a clue"
          ],
          "rows": [
            {
              "label": "eaten nothing since dawn",
              "answer": [
                0
              ]
            },
            {
              "label": "they reached the hut",
              "answer": [
                1
              ]
            },
            {
              "label": "devoured every crumb",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "Food clues point to hunger.",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "unfamiliar-words.p-st-passage-3",
          "question": "What word class is *famished* here? [1]",
          "modelAnswer": "An adjective: it describes the hikers.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
