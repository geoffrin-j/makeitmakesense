import type { Topic } from "../../schema";

export const capitalsEndMarks: Topic = {
  id: "capitals-end-marks",
  title: "Capital letters and end punctuation",
  summary: "Which words take capitals (Monday, Spanish, the Nile, but not summer or maths), how sentences end, and why an indirect question ends with a full stop.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["\"in the summer we studied french and maths with mr diaz in madrid.\""],
      question: {
        kind: "mcq",
        id: "capitals-end-marks.hook",
        question: "Which words need a capital letter?",
        options: [
          { text: "In, French, Mr, Diaz, Madrid", correct: true, feedback: "Yes. The first word, a language, a title and name, and a place. Summer and maths stay lower case." },
          { text: "In, Summer, French, Maths, Mr, Diaz, Madrid", feedback: "Seasons (summer) and most school subjects (maths) don't take capitals. Languages do." },
          { text: "In, Mr, Diaz, Madrid", feedback: "Close, but French is a language, and languages always take a capital." },
          { text: "Only In", feedback: "Names, places, titles and languages take capitals too." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Capital letters",
      statement: "Use a capital letter to start a sentence, for the word I, and for proper nouns: names, places, days, months, languages, nationalities, organisations and the main words of titles.",
    },
    {
      type: "chat",
      messages: [
        "**Capitals:** Amara, Kenya, the Pacific Ocean, Monday, July, English, Japanese (people and language), Ramadan, Diwali, the United Nations, Mr Okafor, Dr Shah.",
        "**No capitals:** seasons (spring, winter), school subjects that aren't languages (science, geography), directions (go north) unless part of a name (North America), and job titles used generally (the doctor, but Doctor Ahmed).",
        "**Titles** of books, films and songs: capitalise the first word and the main words, not short words like *of*, *and*, *the* in the middle: *The Lion and the Jewel*.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "capitals-end-marks.which",
        question: "Which sentence uses capitals correctly?",
        options: [
          { text: "Every winter my aunt flies to Brazil.", correct: true, feedback: "Yes. Winter is a season (lower case); Brazil is a place." },
          { text: "Every Winter my aunt flies to Brazil.", feedback: "Seasons don't take capitals." },
          { text: "Every winter my Aunt flies to brazil.", feedback: "Aunt is general here (my aunt); Brazil, a country, needs a capital." },
          { text: "every winter my aunt flies to Brazil.", feedback: "The first word of a sentence needs a capital." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Every sentence ends with one of three marks: a **full stop** (statements, commands), a **question mark** (direct questions) or an **exclamation mark** (strong feeling or urgency).",
        "Use exclamation marks sparingly, and never stack them (!!!) in formal writing. One well-placed ! has far more effect than ten.",
      ],
    },
    {
      type: "trap",
      messages: ["\"She asked if I was ready.\""],
      question: {
        kind: "mcq",
        id: "capitals-end-marks.indirect",
        question: "Should this end with a question mark?",
        options: [
          { text: "No: it reports a question, but it's a statement", correct: true, feedback: "Yes. It's an indirect question. Only a direct question takes ?: \"Are you ready?\" she asked." },
          { text: "Yes: it's about a question", feedback: "It tells us a question was asked, but the sentence itself is a statement." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Correct: \"last tuesday my friend and i watched a film called the island of lost dreams it was brilliant\"",
      steps: [
        "Sentence start and I: Last, I.",
        "Day: Tuesday. Film title, main words: The Island of Lost Dreams (of stays lower case).",
        "Two sentences run together: add a full stop after Dreams and a capital on It.",
      ],
      answer: "Last Tuesday my friend and I watched a film called The Island of Lost Dreams. It was brilliant.",
    },
    {
      type: "explain-it",
      id: "capitals-end-marks.teach",
      prompt: "Teach it: why does *English* need a capital but *science* doesn't?",
      modelAnswer:
        "English is the name of a language, and languages (and nationalities) are proper nouns, so they always take a capital letter. Science is a general subject name, a common noun, so it stays lower case unless it starts a sentence or is part of a title, like a course name.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "capitals-end-marks.exam-tap",
          question: "Tap the three words that should have a capital letter.",
          text: "We visited [cairo] in the autumn and learnt some [arabic] from our guide, [mr] Hassan.",
          explanation: "Cairo (place), Arabic (language), Mr (title before a name). Autumn is a season, so lower case.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "capitals-end-marks.exam-fix",
          question: "Correct the capitals and end punctuation: \"does the museum open on sundays\"",
          fields: [{ answers: ["Does the museum open on Sundays?"], format: "sentence" }],
          explanation: "Capital at the start, Sundays (a day), and a question mark.",
          marks: 2,
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "capitals-end-marks.exam-indirect",
          question: "Which is punctuated correctly?",
          options: [
            { text: "I wonder whether it will rain.", correct: true, feedback: "Yes. An indirect question is a statement: full stop." },
            { text: "I wonder whether it will rain?", feedback: "It reports wondering; it doesn't ask directly. Full stop." },
            { text: "I wonder, whether it will rain.", feedback: "No comma is needed." },
            { text: "i wonder whether it will rain.", feedback: "I is always a capital." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Indirect question", meaning: "A reported question inside a statement; it ends with a full stop (She asked if I was ready.)." }],
      points: [
        "Capitals: sentence starts, I, names, places, days, months, languages, nationalities, festivals, organisations, titles (Mr, Dr).",
        "No capitals: seasons, most school subjects, general job titles, directions (unless part of a name).",
        "Titles: capitalise the first word and main words (The Lion and the Jewel).",
        "End marks: . for statements and commands, ? for direct questions, ! for strong feeling (sparingly).",
      ],
      mistakes: ["Don't capitalise seasons or subjects like maths.", "Don't put ? after an indirect question.", "Don't stack exclamation marks."],
      examTips: ["Capital letters and full stops are basic accuracy marks: proofread for them first."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "capitals-end-marks.p-capital",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which word needs a capital letter?",
      "options": [
        {
          "text": "river",
          "feedback": "A general river is a common noun."
        },
        {
          "text": "geography",
          "feedback": "School subjects (other than languages) stay lower case."
        },
        {
          "text": "tuesday",
          "correct": true,
          "feedback": "Yes. Days of the week are proper nouns: Tuesday."
        },
        {
          "text": "spring",
          "feedback": "Seasons stay lower case."
        }
      ]
    },
    {
      "id": "capitals-end-marks.p-indirect",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is punctuated correctly?",
      "options": [
        {
          "text": "he asked where the station was.",
          "feedback": "Capital at the start."
        },
        {
          "text": "He asked where the station was.",
          "correct": true,
          "feedback": "Yes. An indirect question is a statement: full stop."
        },
        {
          "text": "He asked where the station was?",
          "feedback": "It reports a question but isn't one: full stop."
        },
        {
          "text": "He asked, where the station was.",
          "feedback": "No comma is needed."
        }
      ]
    },
    {
      "id": "capitals-end-marks.p-tap-capitals",
      "kind": "tap",
      "marks": 2,
      "level": "easy",
      "question": "Tap the two words that need capital letters.",
      "text": "My cousin speaks [portuguese] and lives in [lisbon].",
      "explanation": "Portuguese (a language) and Lisbon (a place).",
      "form": "tap"
    },
    {
      "id": "capitals-end-marks.p-tap-no-capital",
      "kind": "tap",
      "marks": 2,
      "level": "easy",
      "question": "Tap the two words that should NOT have capitals.",
      "text": "In the [Summer] we studied [Science] and French.",
      "explanation": "Seasons and science stay lower case; French (a language) keeps its capital.",
      "form": "tap"
    },
    {
      "id": "capitals-end-marks.p-sort-capitals",
      "kind": "grid",
      "marks": 4,
      "level": "easy",
      "question": "Capital or no capital?",
      "columns": [
        "Capital",
        "No capital"
      ],
      "rows": [
        {
          "label": "ramadan",
          "answer": [
            0
          ]
        },
        {
          "label": "winter",
          "answer": [
            1
          ]
        },
        {
          "label": "japanese",
          "answer": [
            0
          ]
        },
        {
          "label": "history",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Festivals and nationalities/languages take capitals; seasons and most subjects don't.",
      "form": "table"
    },
    {
      "id": "capitals-end-marks.p-fix-start",
      "kind": "typed",
      "marks": 2,
      "level": "easy",
      "question": "Correct the capitals and end punctuation: \"my brother and i went to paris\"",
      "fields": [
        {
          "answers": [
            "My brother and I went to Paris."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Sentence start, I and Paris need capitals; end with a full stop.",
      "form": "fix"
    },
    {
      "id": "capitals-end-marks.p-fix-title",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "Correct the capitals: \"we watched the lord of the rings on friday.\"",
      "fields": [
        {
          "answers": [
            "We watched The Lord of the Rings on Friday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Sentence start, title main words (The Lord of the Rings) and Friday.",
      "form": "fix"
    },
    {
      "id": "capitals-end-marks.p-fix-indirect",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the punctuation: \"She wanted to know whether we were coming?\"",
      "fields": [
        {
          "answers": [
            "She wanted to know whether we were coming."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "It's an indirect question, so a full stop, not a question mark.",
      "form": "fix"
    },
    {
      "id": "capitals-end-marks.p-short-capitals",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain why *French* has a capital letter but *maths* doesn't. [2]",
      "modelAnswer": "French is the name of a language (or nationality), which is a proper noun, so it takes a capital.\nMaths is a general school subject, a common noun, so it stays lower case.",
      "form": "short"
    },
    {
      "id": "capitals-end-marks.p-write-invite",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write a three-sentence invitation to a party. Include a day, a month and a place, with correct capitals and end punctuation. [3]",
      "modelAnswer": "Writes three complete sentences of invitation.\nUses capital letters correctly for the day, month and place (and sentence starts).\nEnds each sentence with the correct punctuation mark.",
      "form": "writing"
    },
    {
      "id": "capitals-end-marks.p-st-postcard",
      "kind": "case",
      "marks": 7,
      "level": "easy",
      "passage": "Read the postcard.\n\"dear ana, we are in rome. on monday we saw the colosseum. are you enjoying the summer\"",
      "parts": [
        {
          "kind": "tap",
          "id": "capitals-end-marks.p-st-postcard-1",
          "question": "Tap the five words that need a capital letter.",
          "text": "[dear] [ana], we are in [rome]. [on] [monday] we saw the Colosseum.",
          "explanation": "Dear (start), Ana (name), Rome (place), On (sentence start), Monday (day).",
          "marks": 5
        },
        {
          "kind": "mcq",
          "id": "capitals-end-marks.p-st-postcard-2",
          "question": "How should the last sentence end?",
          "options": [
            {
              "text": "With an exclamation mark",
              "feedback": "It's a question."
            },
            {
              "text": "With a full stop",
              "feedback": "It asks directly, so ?."
            },
            {
              "text": "With a comma",
              "feedback": "Sentences don't end with commas."
            },
            {
              "text": "With a question mark",
              "correct": true,
              "feedback": "Yes. It's a direct question."
            }
          ]
        },
        {
          "kind": "written",
          "id": "capitals-end-marks.p-st-postcard-3",
          "question": "Explain why *summer* does not need a capital letter.",
          "modelAnswer": "Summer is a season, and seasons are common nouns, so they stay lower case.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
