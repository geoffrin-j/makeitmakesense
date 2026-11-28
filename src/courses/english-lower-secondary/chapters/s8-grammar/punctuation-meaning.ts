import type { Topic } from "../../schema";

export const punctuationMeaning: Topic = {
  id: "punctuation-meaning",
  title: "Punctuation and shades of meaning",
  summary: "How punctuation changes meaning and tone: commas that change who or what is meant, dashes versus brackets versus commas, the colon that sets up a punchline, and exclamation marks used with restraint.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"The students who had finished left early.\"\n(b) \"The students, who had finished, left early.\""],
      question: {
        kind: "mcq",
        id: "punctuation-meaning.hook",
        question: "What's the difference?",
        options: [
          { text: "(a): only some students left (those who finished). (b): all the students had finished, and all left.", correct: true, feedback: "Yes. Two commas change which students we mean." },
          { text: "No difference", feedback: "The commas change the meaning." },
          { text: "(b) is wrong", feedback: "Both are correct; they mean different things." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Defining vs extra information:** without commas, a relative clause *defines* which ones (only those who finished). With commas, it adds extra information about all of them.",
        "**Three ways to add an aside:** commas (quiet: *My aunt, a pilot, lives in Accra*); brackets (quieter, like a whisper: *My aunt (a pilot) lives in Accra*); dashes (louder, more dramatic: *My aunt – a pilot! – lives in Accra*).",
      ],
    },
    {
      type: "name-it",
      term: "Punctuation for meaning",
      statement: "Punctuation shapes meaning and tone. Commas can decide whether information defines or merely adds; commas, brackets and dashes give an aside different weight; a colon creates a pause before a reveal; and exclamation marks add emphasis but lose power if overused.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "punctuation-meaning.dash",
        question: "Which version makes the aside most dramatic?",
        options: [
          { text: "The winner – to everyone's amazement – was the youngest player.", correct: true, feedback: "Yes. Dashes draw attention to the aside." },
          { text: "The winner (to everyone's amazement) was the youngest player.", feedback: "Brackets make it quieter." },
          { text: "The winner, to everyone's amazement, was the youngest player.", feedback: "Commas are more neutral." },
          { text: "The winner to everyone's amazement was the youngest player.", feedback: "No punctuation makes it harder to read." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Colon for a punchline:** *He had prepared for everything except one thing: the rain.* The pause builds anticipation.",
        "**Exclamation marks:** one can show shock; three (!!!) look childish in formal writing. Let the words do the work.",
        "**Question marks in narrative:** a run of questions can show a character's panic or confusion.",
      ],
    },
    {
      type: "trap",
      messages: ["\"I'd like to thank my parents, the coach and the team captain.\""],
      question: {
        kind: "mcq",
        id: "punctuation-meaning.list",
        question: "What could a reader misunderstand?",
        options: [
          { text: "That the writer's parents are the coach and the team captain: a comma after coach would separate them", correct: true, feedback: "Yes. \"my parents, the coach, and the team captain\" makes three separate groups clear." },
          { text: "Nothing", feedback: "Read it carefully." },
          { text: "It needs a semicolon after thank", feedback: "That wouldn't help." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Punctuate for effect: \"There was only one person who could help him his worst enemy\"",
      steps: [
        "There's a build-up and a reveal: a colon or a dash.",
        "A dash makes the twist feel more dramatic; a colon more controlled.",
        "Choose one and add a full stop.",
      ],
      answer: "There was only one person who could help him – his worst enemy.\n(or) There was only one person who could help him: his worst enemy.",
    },
    {
      type: "explain-it",
      id: "punctuation-meaning.teach",
      prompt: "Teach it: explain how commas, brackets and dashes give an aside different effects.",
      modelAnswer:
        "All three can mark off extra information, but with different weight. Commas are the most neutral and blend the aside into the sentence. Brackets make it quieter, like a whispered side comment. Dashes make it louder and more dramatic, drawing the reader's attention to it. Choosing between them changes the tone.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "punctuation-meaning.exam-sort",
          question: "\"The players who were injured stayed behind.\" / \"The players, who were injured, stayed behind.\" What does each mean?",
          columns: ["Only some players stayed", "All the players stayed"],
          rows: [
            { label: "The players who were injured stayed behind.", answer: [0] },
            { label: "The players, who were injured, stayed behind.", answer: [1] },
          ],
          explanation: "No commas = defining (only the injured ones); commas = extra information about all of them.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "punctuation-meaning.exam-fix",
          question: "Add a colon to create a reveal: \"She opened the envelope and saw the result she had passed.\"",
          fields: [{ answers: ["She opened the envelope and saw the result: she had passed."], format: "sentence" }],
          explanation: "The colon creates a pause before the reveal.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "punctuation-meaning.exam-tap",
          question: "Tap the two punctuation marks that make the aside dramatic.",
          text: "The old house [–] empty for twenty years [–] was finally sold.",
          explanation: "A pair of dashes makes the aside stand out.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Defining clause", meaning: "A relative clause without commas that identifies which one(s)." },
        { term: "Non-defining clause", meaning: "A relative clause in commas that adds extra information." },
      ],
      points: [
        "Commas (neutral), brackets (quiet), dashes (dramatic) for asides.",
        "Colon = pause before a reveal or punchline.",
        "Use exclamation marks sparingly.",
        "Check lists for ambiguity.",
      ],
      mistakes: ["Don't add commas round a defining clause.", "Don't use !!! in formal writing."],
      examTips: ["Varied, accurate punctuation used for effect is credited in writing marks."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "punctuation-meaning.p-brackets",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which punctuation makes an aside feel quietest?",
      "options": [
        {
          "text": "Full stops",
          "feedback": "They end sentences."
        },
        {
          "text": "Exclamation marks",
          "feedback": "Those add emphasis."
        },
        {
          "text": "Dashes",
          "feedback": "Dashes make it louder."
        },
        {
          "text": "Brackets",
          "correct": true,
          "feedback": "Yes. Like a whispered side comment."
        }
      ]
    },
    {
      "id": "punctuation-meaning.p-defining",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"The trains, which were late, were cancelled.\" What does this mean?",
      "options": [
        {
          "text": "No trains were late",
          "feedback": "No."
        },
        {
          "text": "Only the late trains were cancelled",
          "feedback": "That would need no commas."
        },
        {
          "text": "All the trains were late and all were cancelled",
          "correct": true,
          "feedback": "Yes. Commas make it extra information about all of them."
        },
        {
          "text": "Some trains were early",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "punctuation-meaning.p-tap-dashes",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two marks that make the aside dramatic.",
      "text": "The winner [–] nobody could believe it [–] was the youngest player.",
      "explanation": "A pair of dashes makes the aside stand out.",
      "form": "tap"
    },
    {
      "id": "punctuation-meaning.p-fix-colon",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Add a colon to create a reveal: \"There was one thing missing the key.\"",
      "fields": [
        {
          "answers": [
            "There was one thing missing: the key."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "The colon creates a pause before the reveal.",
      "form": "fix"
    },
    {
      "id": "punctuation-meaning.p-short-asides",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain the difference in effect between brackets and dashes for an aside. [2]",
      "modelAnswer": "Brackets make the aside quieter, like a side comment.\nDashes make it more dramatic and draw attention to it.",
      "form": "short"
    },
    {
      "id": "punctuation-meaning.p-write-reveal",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Write two sentences that each end with a reveal: one using a colon and one using a dash. [3]",
      "modelAnswer": "Uses a colon correctly after a complete clause to introduce a reveal.\nUses a dash to introduce a dramatic reveal.\nBoth sentences are accurate and effective.",
      "form": "writing"
    },
    {
      "id": "punctuation-meaning.p-st-notice",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the sentences.\nA: \"Students who live nearby can walk home.\"\nB: \"Students, who live nearby, can walk home.\"",
      "parts": [
        {
          "kind": "mcq",
          "id": "punctuation-meaning.p-st-notice-1",
          "question": "Which means only some students can walk home?",
          "options": [
            {
              "text": "Neither",
              "feedback": "A does."
            },
            {
              "text": "Both",
              "feedback": "They differ."
            },
            {
              "text": "A",
              "correct": true,
              "feedback": "Yes. No commas = only those who live nearby."
            },
            {
              "text": "B",
              "feedback": "B says all students live nearby."
            }
          ]
        },
        {
          "kind": "tap",
          "id": "punctuation-meaning.p-st-notice-2",
          "question": "Tap the two commas that change the meaning in B.",
          "text": "Students[,] who live nearby[,] can walk home.",
          "explanation": "The commas make the clause extra information.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "punctuation-meaning.p-st-notice-3",
          "question": "Which version would a school notice need, and why? [1]",
          "modelAnswer": "A: only students who live nearby should walk home, so no commas.",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
