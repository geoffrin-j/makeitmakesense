import type { Topic } from "../../schema";

export const meaningFromContext: Topic = {
  id: "meaning-from-context",
  title: "Meaning from context",
  summary: "Work out a word you've never seen from the words around it: definition, synonym, contrast and example clues, plus the check that stops you guessing wrong.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["You're reading and hit this: \"The land was arid; nothing had grown there for years.\" You don't know *arid*, and there's no dictionary."],
      question: {
        kind: "mcq",
        id: "meaning-from-context.hook",
        question: "What does *arid* most likely mean?",
        options: [
          { text: "Very dry", correct: true, feedback: "Yes. \"Nothing had grown there for years\" is your clue: land where nothing grows is usually very dry." },
          { text: "Very large", feedback: "Size doesn't explain why nothing grew. Look at the second half of the sentence." },
          { text: "Very cold", feedback: "Possible, but the sentence gives no hint of cold. Dry fits the clue about nothing growing." },
          { text: "Beautiful", feedback: "Nothing in the sentence suggests beauty; it points to a harsh place." },
        ],
      },
      after: ["The words around a word are its **context**. Skilled readers use it all the time, usually without noticing."],
    },
    {
      type: "chat",
      messages: [
        "Writers leave four common kinds of clue:",
        "**Definition:** the meaning is given. \"She was a botanist, a scientist who studies plants.\"\n**Synonym or restatement:** a similar word nearby, often after *or* or a dash. \"The path was treacherous, or dangerous, after the rain.\"",
        "**Contrast:** an opposite is nearby, signalled by *but, unlike, although, however*. \"Unlike his timid brother, Raj was bold.\"\n**Example:** examples show the meaning. \"Citrus fruits, such as lemons, limes and oranges, grow well here.\"",
      ],
    },
    {
      type: "name-it",
      term: "Context clues",
      statement: "Context clues are hints in the surrounding words that help you work out an unfamiliar word: a definition, a synonym, a contrast or examples.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "meaning-from-context.gregarious",
        question: "\"Unlike her gregarious sister, Ama was quiet and liked to be alone.\" What does *gregarious* mean?",
        options: [
          { text: "Sociable: enjoying other people's company", correct: true, feedback: "Yes. Unlike signals a contrast, so gregarious is the opposite of quiet and liking to be alone." },
          { text: "Quiet and shy", feedback: "Unlike tells you the sister is the opposite of Ama, and Ama is quiet." },
          { text: "Older", feedback: "Nothing in the sentence is about age; the contrast is about being quiet." },
          { text: "Clever", feedback: "The contrast is with \"quiet and liked to be alone\", not with intelligence." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Combine context with word parts from Chapter 1.2: a root or prefix gets you close, and the sentence makes it exact.",
        "Then **check**: put your meaning in place of the word. \"The land was very dry; nothing had grown there for years.\" If the sentence still makes sense, you're probably right.",
      ],
    },
    {
      type: "trap",
      messages: ["Some words you *do* know have several meanings. Read this: \"After weeks of testing, the engineers said the bridge was sound.\""],
      question: {
        kind: "mcq",
        id: "meaning-from-context.sound",
        question: "What does *sound* mean here?",
        options: [
          { text: "Safe and in good condition", correct: true, feedback: "Yes. After weeks of testing, engineers would report on whether it's strong and safe." },
          { text: "A noise", feedback: "That's the most common meaning, but it doesn't fit: the bridge wasn't a noise. Context decides." },
          { text: "Asleep", feedback: "\"Sound asleep\" uses it that way, but a bridge doesn't sleep." },
          { text: "A narrow stretch of sea", feedback: "That's a real meaning too (Puget Sound), but it doesn't fit a bridge being tested." },
        ],
      },
      after: ["Even familiar words need checking against the context. In reading exams, questions often target exactly these words."],
    },
    {
      type: "worked",
      problem: "Work out *audible*: \"The speaker's voice was barely audible over the roar of the crowd.\"",
      steps: [
        "Word parts: aud = hear, -ible = able to be. So audible probably means able to be heard.",
        "Context: \"barely\" and \"over the roar of the crowd\" suggest it was hard to hear her. That fits.",
        "Check by swapping: \"The speaker's voice could barely be heard over the roar of the crowd.\" It makes sense.",
      ],
      answer: "audible = able to be heard",
    },
    {
      type: "explain-it",
      id: "meaning-from-context.teach",
      prompt: "Teach it: describe two kinds of context clue, with an example sentence for each.",
      modelAnswer:
        "A contrast clue gives an opposite, often after unlike, but or although: in \"Unlike his timid brother, Raj was bold\", timid must mean the opposite of bold. An example clue lists examples that show the meaning: in \"Citrus fruits such as lemons and limes\", citrus must be the family of sharp, juicy fruits. Afterwards, swap in your meaning to check it fits.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "meaning-from-context.exam-tap",
          question: "Tap the word that tells you what *fatigued* means.",
          text: "After the marathon she was fatigued, so [exhausted] that she slept for twelve hours.",
          explanation: "\"So exhausted that…\" restates fatigued: it means extremely tired.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "meaning-from-context.exam-frugal",
          question: "\"Leo was frugal: he mended his clothes, cooked at home and never wasted money.\" What does *frugal* mean?",
          options: [
            { text: "Careful not to waste money", correct: true, feedback: "Yes. The examples after the colon (mending, cooking at home, never wasting) explain it." },
            { text: "Very poor", feedback: "He might be, but the examples show careful choices, not a lack of money." },
            { text: "Lazy", feedback: "Mending and cooking take effort: the opposite of lazy." },
            { text: "Generous", feedback: "Never wasting money points the other way." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "meaning-from-context.exam-explain",
          question: "\"The once-bustling market was now desolate; not a single stall remained.\" Explain what *desolate* means and which clue helps you. [2]",
          modelAnswer: "Desolate means empty and deserted (bleak, with nobody there).\nThe clue is the contrast with once-bustling (busy) and the detail that not a single stall remained.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Context", meaning: "The words and sentences around a word, which help show its meaning." }],
      points: [
        "Definition clue: the meaning is given. Synonym clue: a similar word nearby (or, a dash).",
        "Contrast clue: an opposite nearby (but, unlike, although, however). Example clue: such as, for example, like.",
        "Combine context with word parts (prefix, root, suffix).",
        "Check: swap your meaning in. If it still makes sense, you're probably right.",
      ],
      mistakes: ["Don't assume the most common meaning: context decides (a sound bridge is a safe one)."],
      examTips: ["When asked what a word means, give a meaning that fits the sentence, not just the dictionary's first meaning."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "meaning-from-context.p-context-timid",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"Unlike his bold sister, Ravi was timid and hid behind his mum.\" What does *timid* mean?",
      "options": [
        {
          "text": "Shy and easily frightened",
          "correct": true,
          "feedback": "Yes. Unlike signals the opposite of bold, and hiding behind his mum confirms it."
        },
        {
          "text": "Angry",
          "feedback": "Hiding suggests fear, not anger."
        },
        {
          "text": "Brave",
          "feedback": "Unlike tells you he's the opposite of his bold sister."
        },
        {
          "text": "Tall",
          "feedback": "Nothing in the sentence is about height."
        }
      ]
    },
    {
      "id": "meaning-from-context.p-context-sound",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"The doctor said his heart was sound.\" What does *sound* mean here?",
      "options": [
        {
          "text": "Healthy and in good condition",
          "correct": true,
          "feedback": "Yes. A doctor reporting on a heart means it's healthy."
        },
        {
          "text": "Asleep",
          "feedback": "\"Sound asleep\" uses that meaning, but not here."
        },
        {
          "text": "Loud",
          "feedback": "The sentence isn't about volume."
        },
        {
          "text": "Making a noise",
          "feedback": "Context rules that out: the doctor is giving a verdict on its health."
        }
      ]
    },
    {
      "id": "meaning-from-context.p-tap-clue",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that helps you work out what *parched* means.",
      "text": "After hours in the sun without water, the hikers were parched and desperately [thirsty].",
      "explanation": "Thirsty restates parched: extremely dry and thirsty. \"Without water\" supports it.",
      "form": "tap"
    },
    {
      "id": "meaning-from-context.p-short-clue",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "\"The path was treacherous, or dangerous, after the storm.\" What does *treacherous* mean, and what clue tells you? [2]",
      "modelAnswer": "Treacherous means dangerous (unsafe).\nThe clue is the synonym given straight after it: \"or dangerous\".",
      "form": "short"
    },
    {
      "id": "meaning-from-context.p-short-strategies",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe the steps you would take to work out an unfamiliar word in a reading exam. [3]",
      "modelAnswer": "Look for context clues in the sentence and nearby (definition, synonym, contrast or examples).\nUse word parts (prefix, root, suffix) to get close to the meaning.\nCheck by putting your meaning in place of the word to see if the sentence still makes sense.",
      "form": "short"
    },
    {
      "id": "meaning-from-context.p-st-cave",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the passage.\n\"The cave was murky, so dark that we could barely see our hands. A faint, musty smell, like old wet clothes, hung in the air.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "meaning-from-context.p-st-cave-1",
          "question": "What does *murky* mean?",
          "options": [
            {
              "text": "Warm",
              "feedback": "Nothing is said about temperature."
            },
            {
              "text": "Wide",
              "feedback": "Nothing is said about size."
            },
            {
              "text": "Dark and hard to see through",
              "correct": true,
              "feedback": "Yes. \"So dark that we could barely see\" explains it."
            },
            {
              "text": "Bright",
              "feedback": "The sentence says they could barely see."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "meaning-from-context.p-st-cave-2",
          "question": "Tap the word that shows what *musty* smells like.",
          "text": "A faint, musty smell, like old wet [clothes], hung in the air.",
          "explanation": "\"Like old wet clothes\" is an example clue: musty means stale and damp.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "meaning-from-context.p-st-cave-3",
          "question": "Name the kind of context clue used for *murky* and explain how it helps.",
          "modelAnswer": "It is a restatement (definition) clue: the words after it explain it.\n\"So dark that we could barely see our hands\" tells you murky means very dark.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
