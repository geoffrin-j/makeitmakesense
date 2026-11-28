import type { Topic } from "../../schema";

export const dictionaryThesaurus: Topic = {
  id: "dictionary-thesaurus",
  title: "Using a dictionary and thesaurus",
  summary: "Finding words fast with alphabetical order and guide words, reading a dictionary entry, picking the meaning that fits, and using a thesaurus without making your writing sound strange.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["You look up *bear* in a dictionary and find two separate entries: one is an animal, the other means to carry or put up with."],
      question: {
        kind: "mcq",
        id: "dictionary-thesaurus.hook",
        question: "\"I can't bear the noise.\" Which meaning is it?",
        options: [
          { text: "To put up with", correct: true, feedback: "Yes. A dictionary lists every meaning; context tells you which one you need." },
          { text: "The animal", feedback: "\"I can't animal the noise\" makes no sense: here bear is a verb." },
          { text: "To carry", feedback: "Close (it's the same entry), but here it means to tolerate." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Dictionaries are in **alphabetical order**, letter by letter: compare the first letters, then the second, and so on. Practical comes before practise because c comes before s at the seventh letter.",
        "**Guide words** at the top of each page show the first and last words on it. If you're looking for *landscape* and the page says *lamp — lantern*, it's on that page: l-a-n-d comes after l-a-m-p and before l-a-n-t.",
      ],
    },
    {
      type: "name-it",
      term: "Dictionary and thesaurus",
      statement: "A dictionary gives a word's spelling, pronunciation, word class, meanings and often its origin. A thesaurus groups words with similar meanings (synonyms), and often opposites.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "dictionary-thesaurus.order",
        question: "Which comes first in a dictionary?",
        options: [
          { text: "practical", correct: true, feedback: "Yes. p-r-a-c-t-i then c beats s (practise) and the rest; prawn's w comes later still." },
          { text: "practice", feedback: "Practical and practice match up to practic; then a (practical) comes before e (practice)." },
          { text: "practise", feedback: "At the seventh letter, s comes after c." },
          { text: "prawn", feedback: "p-r-a-w: w comes after c, so prawn is last." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "A dictionary **entry** usually shows: the word, how to say it, its word class (n., v., adj.), numbered meanings with examples, and sometimes where it comes from.",
        "Read all the meanings, then choose the one that fits your sentence. Also check the word class: *record* as a noun (a world record) and as a verb (record a song) are said differently.",
      ],
    },
    {
      type: "trap",
      messages: ["You write \"It was a hot day\" and want something more interesting. A thesaurus lists for *hot*: boiling, scorching, spicy, fiery, popular."],
      question: {
        kind: "mcq",
        id: "dictionary-thesaurus.thesaurus",
        question: "Which works in your sentence?",
        options: [
          { text: "scorching", correct: true, feedback: "Yes. A scorching day is a very hot one: same meaning, stronger." },
          { text: "spicy", feedback: "That's hot as in food (a hot curry). A thesaurus mixes different meanings of the word." },
          { text: "popular", feedback: "That's hot as in fashionable (a hot new band). Wrong meaning for weather." },
          { text: "fiery", feedback: "Fiery suits temper or flames, not usually weather." },
        ],
      },
      after: ["A thesaurus gives options, not answers. If you aren't sure what a new word means, look it up in a dictionary before using it."],
    },
    {
      type: "worked",
      problem: "The page's guide words are *meadow — medal*. Which of these are on the page: *meat*, *mechanic*, *media*, *melon*?",
      steps: [
        "Meat: m-e-a-t comes after m-e-a-d (meadow) and before m-e-d (medal). On the page.",
        "Mechanic: m-e-c comes after m-e-a and before m-e-d. On the page.",
        "Media: m-e-d-i comes after m-e-d-a (medal). Not on the page.",
        "Melon: m-e-l comes after m-e-d. Not on the page.",
      ],
      answer: "meat and mechanic",
    },
    {
      type: "explain-it",
      id: "dictionary-thesaurus.teach",
      prompt: "Teach it: explain why you should check a dictionary before using a word you found in a thesaurus.",
      modelAnswer:
        "A thesaurus lists words with similar meanings, but it mixes the different meanings of a word and doesn't explain the differences in strength, feeling or formality. A word that looks right might mean something else in your sentence, like spicy for a hot day. Checking the dictionary shows the word's exact meaning, so you can be sure it fits.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "dictionary-thesaurus.exam-sort",
          question: "Which would you use for each job?",
          columns: ["Dictionary", "Thesaurus"],
          rows: [
            { label: "Check what a word means", answer: [0] },
            { label: "Find a more precise word than *nice*", answer: [1] },
            { label: "Find out how to pronounce a word", answer: [0] },
            { label: "Find an opposite for *brave*", answer: [1] },
          ],
          explanation: "Dictionaries give meanings and pronunciation; a thesaurus gives synonyms and often antonyms.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "dictionary-thesaurus.exam-guide",
          question: "The guide words on a page are *castle — catch*. Which word would be on that page?",
          options: [
            { text: "casual", correct: true, feedback: "Yes. Casual (c-a-s-u) comes after castle (c-a-s-t), because u comes after t, and before catch (c-a-t)." },
            { text: "cash", feedback: "c-a-s-h: h comes before t, so cash is before castle." },
            { text: "cattle", feedback: "c-a-t-t comes after c-a-t-c (catch)." },
            { text: "carpet", feedback: "c-a-r comes before c-a-s." },
          ],
        },
        {
          format: "short-answer",
          kind: "written",
          id: "dictionary-thesaurus.exam-record",
          question: "Explain how a dictionary entry would help you with the word *record* in \"They will record a new song\". [2]",
          modelAnswer: "It shows that record can be a noun or a verb, with a different meaning (and pronunciation) for each.\nHere it is a verb, so you would choose the meaning \"to store sound or pictures so they can be played later\" (stress on the second syllable).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Dictionary", meaning: "Gives spelling, pronunciation, word class, meanings (with examples) and often a word's origin." },
        { term: "Thesaurus", meaning: "Lists synonyms (and often antonyms), grouped by meaning." },
        { term: "Guide words", meaning: "The first and last words on a dictionary page, shown at the top." },
      ],
      points: [
        "Alphabetical order goes letter by letter: practical, practice, practise, prawn.",
        "Read all the meanings; choose the one that fits the sentence and the word class.",
        "A thesaurus mixes meanings (hot: scorching, spicy, popular): pick the one for your sense.",
      ],
      mistakes: ["Don't use a thesaurus word you don't know without checking its meaning in a dictionary."],
      examTips: ["Dictionaries aren't allowed in Cambridge English exams, so practise context clues for the real thing."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "dictionary-thesaurus.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which word comes first in a dictionary?",
      "options": [
        {
          "text": "absolute",
          "feedback": "a-b-s-o comes after a-b-s-e (absent) and a-b-r."
        },
        {
          "text": "abroad",
          "correct": true,
          "feedback": "Yes. a-b-r comes before a-b-s (absent, absolute) and a-c (accent)."
        },
        {
          "text": "accent",
          "feedback": "a-c comes after a-b."
        },
        {
          "text": "absent",
          "feedback": "a-b-s comes after a-b-r (abroad)."
        }
      ]
    },
    {
      "id": "dictionary-thesaurus.p-thesaurus-bright",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You want a synonym for *bright* in \"She is a bright student.\" A thesaurus offers: shining, vivid, clever, sunny. Which fits?",
      "options": [
        {
          "text": "clever",
          "correct": true,
          "feedback": "Yes. Here bright means intelligent; the others are about light or colour."
        },
        {
          "text": "vivid",
          "feedback": "That's bright as in colour (vivid red)."
        },
        {
          "text": "sunny",
          "feedback": "That's bright as in weather, or a cheerful mood."
        },
        {
          "text": "shining",
          "feedback": "That's bright as in light (a shining lamp)."
        }
      ]
    },
    {
      "id": "dictionary-thesaurus.p-short-thesaurus",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain one danger of choosing a word from a thesaurus without checking it. [2]",
      "modelAnswer": "A thesaurus lists words for every meaning of a word (and doesn't explain differences in feeling or formality).\nSo you might choose a word with the wrong meaning or tone for your sentence, e.g. spicy for a hot day.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
