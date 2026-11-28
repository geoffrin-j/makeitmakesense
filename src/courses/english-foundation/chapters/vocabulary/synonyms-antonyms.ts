import type { Topic } from "../../schema";

export const synonymsAntonyms: Topic = {
  id: "synonyms-antonyms",
  title: "Synonyms and antonyms",
  summary: "Big, large, huge, vast: words with similar meanings, words with opposite ones, why synonyms can't always be swapped, and how to stop writing \"said\" every time.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["Big, large, huge, enormous, vast. All of these mean roughly the same thing."],
      question: {
        kind: "mcq",
        id: "synonyms-antonyms.hook",
        question: "Which fits best: \"The Sahara is a ___ desert\"?",
        options: [
          { text: "vast", correct: true, feedback: "Yes. Vast suggests a huge area stretching into the distance, which suits a desert best." },
          { text: "big", feedback: "Not wrong, but very plain. A more precise word gives a stronger picture." },
          { text: "large", feedback: "Correct but flat. Vast captures the sense of endless space." },
          { text: "huge", feedback: "Fine, but vast is more precise for a wide area." },
        ],
      },
      after: ["Words with similar meanings are **synonyms**, but they're rarely identical. Choosing the best one is a writing skill."],
    },
    {
      type: "name-it",
      term: "Synonym and antonym",
      statement: "A synonym has the same or a similar meaning to another word (big, large). An antonym has the opposite meaning (hot, cold).",
    },
    {
      type: "chat",
      messages: [
        "Antonyms come in kinds. Some sit on a **scale**: freezing, cold, cool, warm, hot, boiling. Others are **either–or**: alive / dead, open / closed.",
        "Many antonyms are made with a prefix (Chapter 1.2): happy / **un**happy, honest / **dis**honest, possible / **im**possible.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "synonyms-antonyms.generous",
        question: "Which is an antonym of *generous*?",
        options: [
          { text: "selfish", correct: true, feedback: "Yes. A generous person gives freely; a selfish person keeps things for themselves." },
          { text: "kind", feedback: "Kind is close to a synonym, not an opposite." },
          { text: "giving", feedback: "That's a synonym." },
          { text: "rich", feedback: "Rich is about how much someone has, not how freely they give." },
        ],
      },
    },
    {
      type: "trap",
      messages: ["Strong and powerful are synonyms. So is this fine? \"I'd like a cup of powerful tea, please.\""],
      question: {
        kind: "mcq",
        id: "synonyms-antonyms.collocation",
        question: "What's the problem?",
        options: [
          { text: "English says strong tea: some words just go together", correct: true, feedback: "Yes. Synonyms can't always be swapped. We say strong tea, heavy rain and a big decision, not powerful tea or weighty rain." },
          { text: "Nothing: synonyms always work", feedback: "Say it aloud: \"powerful tea\" sounds odd, because English pairs tea with strong." },
          { text: "Tea can't be described", feedback: "It can: strong tea, weak tea, sweet tea." },
        ],
      },
      after: ["Before swapping in a synonym, read the sentence aloud. If it sounds odd, it probably is."],
    },
    {
      type: "chat",
      messages: [
        "Synonyms are most useful for the words you overuse. *Said* is the usual suspect in stories.",
        "Choose a synonym that shows *how* something was said: whispered, muttered, snapped, insisted, admitted, pleaded. Each one tells the reader something about the speaker. But don't replace every *said*: in fast dialogue, said is almost invisible, which can be a good thing.",
      ],
    },
    {
      type: "worked",
      problem: "Improve the verbs: \"'Stop,' she said. 'Please don't go,' he said. 'Fine,' she said.\"",
      steps: [
        "Ask how each line is spoken. \"Stop\" could be urgent: she shouted.",
        "\"Please don't go\" is a request from someone upset: he pleaded.",
        "\"Fine\" is short and cold, so it suits a sharp verb: she snapped. Each synonym adds feeling the plain said doesn't.",
      ],
      answer: "'Stop!' she shouted. 'Please don't go,' he pleaded. 'Fine,' she snapped.",
    },
    {
      type: "explain-it",
      id: "synonyms-antonyms.teach",
      prompt: "Teach it: why can't you always swap one synonym for another? Give an example.",
      modelAnswer:
        "Synonyms have similar meanings but not identical ones, and some words are used together by habit. For example, strong and powerful are synonyms, but we say strong tea, not powerful tea. Synonyms can also differ in feeling or formality, like slim and skinny. So you check the new word sounds natural and gives the right meaning in the sentence.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "synonyms-antonyms.exam-sort",
          question: "Is each pair synonyms or antonyms?",
          columns: ["Synonyms", "Antonyms"],
          rows: [
            { label: "ancient / modern", answer: [1] },
            { label: "brave / courageous", answer: [0] },
            { label: "expand / shrink", answer: [1] },
            { label: "error / mistake", answer: [0] },
          ],
          explanation: "Ancient/modern and expand/shrink are opposites; brave/courageous and error/mistake mean the same.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "synonyms-antonyms.exam-tap",
          question: "Tap the word that is an antonym of *noisy*.",
          text: "The classroom was noisy at lunch but completely [silent] during the exam.",
          explanation: "Silent is the opposite of noisy. The contrast word but signals it.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "synonyms-antonyms.exam-fix",
          question: "Correct the word that doesn't sound natural: \"There was powerful rain all night.\"",
          fields: [{ answers: ["There was heavy rain all night."], format: "sentence" }],
          explanation: "English says heavy rain (and strong wind, strong tea).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Synonym", meaning: "A word with the same or a similar meaning (big, large, vast)." },
        { term: "Antonym", meaning: "A word with the opposite meaning (hot, cold)." },
        { term: "Collocation", meaning: "Words that usually go together (strong tea, heavy rain, make a decision)." },
      ],
      points: [
        "Antonyms can be on a scale (cold, cool, warm, hot) or either–or (alive, dead).",
        "Prefixes make many antonyms: unhappy, dishonest, impossible.",
        "Synonyms are rarely identical: choose the most precise one (a vast desert).",
        "Instead of said: whispered, muttered, snapped, pleaded, insisted, admitted.",
      ],
      mistakes: ["Don't swap synonyms without checking they sound natural (strong tea, not powerful tea)."],
      examTips: ["Precise vocabulary earns marks in writing: replace one vague word per sentence when you edit."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "synonyms-antonyms.p-synonym-happy",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which word is a synonym of *happy*?",
      "options": [
        {
          "text": "tired",
          "feedback": "Tired is about energy, not mood."
        },
        {
          "text": "cheerful",
          "correct": true,
          "feedback": "Yes. Cheerful means happy and positive."
        },
        {
          "text": "gloomy",
          "feedback": "Gloomy is an antonym: sad and dark."
        },
        {
          "text": "angry",
          "feedback": "Angry is a different feeling."
        }
      ]
    },
    {
      "id": "synonyms-antonyms.p-tap-antonym",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that is an antonym of *ancient*.",
      "text": "The [modern] stadium stood next to the ruins of an ancient temple.",
      "explanation": "Modern (new) is the opposite of ancient (very old).",
      "form": "tap"
    },
    {
      "id": "synonyms-antonyms.p-sort-pairs",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Synonyms or antonyms?",
      "columns": [
        "Synonyms",
        "Antonyms"
      ],
      "rows": [
        {
          "label": "begin / start",
          "answer": [
            0
          ]
        },
        {
          "label": "cheap / expensive",
          "answer": [
            1
          ]
        },
        {
          "label": "quick / rapid",
          "answer": [
            0
          ]
        },
        {
          "label": "victory / defeat",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Begin/start and quick/rapid mean the same; cheap/expensive and victory/defeat are opposites.",
      "form": "table"
    },
    {
      "id": "synonyms-antonyms.p-fix-collocation",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the word that doesn't sound natural: \"I drink powerful coffee every morning.\"",
      "fields": [
        {
          "answers": [
            "I drink strong coffee every morning."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "English says strong coffee (and strong tea).",
      "form": "fix"
    },
    {
      "id": "synonyms-antonyms.p-fix-said",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Replace *said* with a more precise verb from: whispered, snapped, pleaded. \"'Please let me come too,' she said.\"",
      "fields": [
        {
          "answers": [
            "'Please let me come too,' she pleaded."
          ],
          "format": "sentence"
        },
        {
          "answers": [
            "\"Please let me come too,\" she pleaded."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "\"Please\" shows she is begging, so pleaded fits best.",
      "form": "fix"
    },
    {
      "id": "synonyms-antonyms.p-short-synonym",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain what a synonym is and give an example pair. [2]",
      "modelAnswer": "A synonym is a word with the same or a similar meaning to another word.\nA correct example pair, e.g. big and large.",
      "form": "short"
    },
    {
      "id": "synonyms-antonyms.p-write-market",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write three sentences describing a storm, using a precise synonym instead of each of these plain words: *big*, *loud*, *wet*. [3]",
      "modelAnswer": "Writes three sentences describing a storm.\nReplaces big, loud and wet with precise synonyms (e.g. enormous, deafening, soaked).\nEach synonym is used correctly and sounds natural.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
