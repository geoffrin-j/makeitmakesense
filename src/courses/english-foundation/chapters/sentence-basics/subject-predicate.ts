import type { Topic } from "../../schema";

export const subjectPredicate: Topic = {
  id: "subject-predicate",
  title: "Subject and predicate",
  summary: "Every sentence has two halves: who or what it's about, and what's said about them. How to find the subject even when it's long, hidden or at the end.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["\"The tired old fisherman on the jetty mended his nets.\""],
      question: {
        kind: "mcq",
        id: "subject-predicate.hook",
        question: "Who or what is this sentence about?",
        options: [
          { text: "The tired old fisherman on the jetty", correct: true, feedback: "Yes. All of those words point to one person: that whole group is the subject." },
          { text: "his nets", feedback: "The nets are what he mended. The sentence is about the fisherman." },
          { text: "the jetty", feedback: "The jetty just says where he is. The sentence is about the fisherman." },
          { text: "mended", feedback: "That's the verb: what the subject did." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Subject and predicate",
      statement: "The subject is who or what the sentence is about; it usually comes before the verb. The predicate is the rest: the verb and everything it says about the subject.",
    },
    {
      type: "chat",
      messages: [
        "To find the subject, find the verb, then ask **who or what** did it. \"Mended\": who mended? The tired old fisherman on the jetty. Subject found.",
        "The subject can be one word (**Rain** fell), a long noun phrase (**The last bus from the city centre** was late) or a pronoun (**They** left).",
        "The **predicate** starts with the verb: \"The tired old fisherman on the jetty | **mended his nets**.\"",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "subject-predicate.inverted",
        question: "\"In the corner of the room stood an old piano.\" What is the subject?",
        options: [
          { text: "an old piano", correct: true, feedback: "Yes. Who or what stood? An old piano. Here the subject comes after the verb, for effect." },
          { text: "the room", feedback: "The room didn't stand. Ask what stood." },
          { text: "the corner", feedback: "In the corner of the room is a phrase saying where." },
          { text: "There isn't one", feedback: "Every sentence has a subject; here it's just at the end." },
        ],
      },
      after: ["Writers sometimes flip the order to build suspense or put the important thing last. The who-or-what test still works."],
    },
    {
      type: "chat",
      messages: [
        "Two more hidden subjects. In **questions**, the subject sits between the helping verb and the main verb: \"Did **the parcel** arrive?\"",
        "In **commands**, the subject *you* is understood but not written: \"(You) Close the door.\"",
      ],
    },
    {
      type: "trap",
      messages: ["\"There are three letters on the table.\""],
      question: {
        kind: "mcq",
        id: "subject-predicate.there",
        question: "What is the real subject?",
        options: [
          { text: "three letters", correct: true, feedback: "Yes. There just fills the first slot; the thing that exists is three letters. That's why the verb is are (plural)." },
          { text: "There", feedback: "There is a place-holder. Ask what is on the table: three letters." },
          { text: "the table", feedback: "The table is where they are." },
        ],
      },
      after: ["This matters for agreement: \"There **is** a letter\" but \"There **are** three letters.\" The verb follows the real subject."],
    },
    {
      type: "worked",
      problem: "Split each into subject | predicate: (a) My cousin from Nairobi plays the drums. (b) Has the film started? (c) Out of the dark burst a huge dog.",
      steps: [
        "(a) Verb: plays. Who plays? My cousin from Nairobi | plays the drums.",
        "(b) Verb: has started (split by the question). What has started? The film. Subject: the film.",
        "(c) Verb: burst. What burst? A huge dog, at the end. Subject: a huge dog; the predicate is the rest (burst out of the dark).",
      ],
      answer: "(a) My cousin from Nairobi (b) the film (c) a huge dog",
    },
    {
      type: "explain-it",
      id: "subject-predicate.teach",
      prompt: "Teach it: explain how to find the subject of a sentence, including one where it comes after the verb.",
      modelAnswer:
        "First find the verb, then ask who or what is doing it or being described: that whole group of words is the subject. It usually comes before the verb, as in \"The bus was late\". But in a sentence like \"Into the room ran a small boy\", ask who ran: a small boy, so the subject comes after the verb.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "subject-predicate.exam-tap",
          question: "Tap the main noun in the subject of the sentence.",
          text: "The [students] in the back row laughed at the joke.",
          explanation: "Who laughed? The students in the back row. Its main noun is students; row and joke aren't doing the laughing.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "subject-predicate.exam-question",
          question: "\"Will your sister drive us home?\" What is the subject?",
          options: [
            { text: "your sister", correct: true, feedback: "Yes. Who will drive? Your sister, between the helping verb (will) and the main verb (drive)." },
            { text: "us", feedback: "Us is who is being driven." },
            { text: "home", feedback: "Home is where." },
            { text: "you, understood", feedback: "That's for commands. This is a question with its own subject." },
          ],
        },
        {
          format: "fix",
          kind: "typed",
          id: "subject-predicate.exam-fix",
          question: "Correct the verb so it agrees with the real subject: \"There is two buses every hour.\"",
          fields: [{ answers: ["There are two buses every hour."], format: "sentence" }],
          explanation: "The real subject is two buses (plural), so: There are two buses every hour.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Subject", meaning: "Who or what the sentence is about, usually before the verb (The old bus broke down)." },
        { term: "Predicate", meaning: "The verb and the rest of the sentence: what is said about the subject." },
      ],
      points: [
        "Find the verb, then ask who or what did it: that's the subject.",
        "The subject can be one word, a long noun phrase or a pronoun.",
        "Questions: subject between helping and main verb (Did the parcel arrive?). Commands: subject you is understood.",
        "In there is / there are sentences, the real subject comes after the verb.",
      ],
      mistakes: ["Don't take there as the subject: there is one / there are two."],
      examTips: ["Finding the subject is the first step to fixing agreement mistakes in your writing."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "subject-predicate.p-subject",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"The new teacher smiled.\" What is the subject?",
      "options": [
        {
          "text": "new",
          "feedback": "New only describes the teacher; the subject is the whole group."
        },
        {
          "text": "smiled",
          "feedback": "That's the verb."
        },
        {
          "text": "teacher smiled",
          "feedback": "Smiled is the verb, part of the predicate."
        },
        {
          "text": "The new teacher",
          "correct": true,
          "feedback": "Yes. Who smiled? The new teacher."
        }
      ]
    },
    {
      "id": "subject-predicate.p-inverted",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Across the field galloped three wild horses.\" What is the subject?",
      "options": [
        {
          "text": "the field",
          "feedback": "The field didn't gallop."
        },
        {
          "text": "Across the field",
          "feedback": "That's a phrase saying where."
        },
        {
          "text": "galloped",
          "feedback": "That's the verb."
        },
        {
          "text": "three wild horses",
          "correct": true,
          "feedback": "Yes. What galloped? Three wild horses, placed after the verb."
        }
      ]
    },
    {
      "id": "subject-predicate.p-tap-subject",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the main noun in the subject.",
      "text": "The [kittens] in the basket were asleep.",
      "explanation": "What were asleep? The kittens in the basket; its main noun is kittens.",
      "form": "tap"
    },
    {
      "id": "subject-predicate.p-tap-real-subject",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the main noun of the real subject.",
      "text": "There were several [mistakes] in the first paragraph.",
      "explanation": "There is a place-holder; what existed? Several mistakes.",
      "form": "tap"
    },
    {
      "id": "subject-predicate.p-sort-subjects",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Where is the subject in each sentence?",
      "columns": [
        "Before the verb",
        "After the verb",
        "Understood (you)"
      ],
      "rows": [
        {
          "label": "Close the window.",
          "answer": [
            2
          ]
        },
        {
          "label": "Down the hill rolled the ball.",
          "answer": [
            1
          ]
        },
        {
          "label": "My little brother laughed.",
          "answer": [
            0
          ]
        },
        {
          "label": "Here comes the bus.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Commands hide you; in the inverted sentences, the ball and the bus come after the verb.",
      "form": "table"
    },
    {
      "id": "subject-predicate.p-fix-there",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the verb: \"There was dozens of people at the gate.\"",
      "fields": [
        {
          "answers": [
            "There were dozens of people at the gate."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "The real subject is dozens of people (plural): there were.",
      "form": "fix"
    },
    {
      "id": "subject-predicate.p-fix-there-is",
      "kind": "typed",
      "marks": 2,
      "level": "difficult",
      "question": "Correct the two verbs: \"There is lots of reasons why there are a problem.\"",
      "fields": [
        {
          "answers": [
            "There are lots of reasons why there is a problem."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Lots of reasons is plural (there are); a problem is singular (there is).",
      "form": "fix"
    },
    {
      "id": "subject-predicate.p-short-find",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain how to find the subject of \"The tall man in the grey coat waved.\" [2]",
      "modelAnswer": "Find the verb first: waved.\nAsk who waved: the tall man in the grey coat, which is the subject.",
      "form": "short"
    },
    {
      "id": "subject-predicate.p-st-park",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the passage.\n\"The old park was empty. In the middle of the grass stood a broken swing. Nobody had played there for years.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "subject-predicate.p-st-park-1",
          "question": "Tap the main noun in the subject of the second sentence.",
          "text": "In the middle of the grass stood a broken [swing].",
          "explanation": "What stood? A broken swing: the subject comes after the verb.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "subject-predicate.p-st-park-2",
          "question": "What type of sentence is \"The old park was empty.\"?",
          "options": [
            {
              "text": "A statement",
              "correct": true,
              "feedback": "Yes. It gives information and ends with a full stop."
            },
            {
              "text": "A command",
              "feedback": "It doesn't tell anyone to act."
            },
            {
              "text": "An exclamation",
              "feedback": "No What or How, and no strong feeling marked."
            },
            {
              "text": "A question",
              "feedback": "Nothing is asked."
            }
          ]
        },
        {
          "kind": "written",
          "id": "subject-predicate.p-st-park-3",
          "question": "Rewrite the first sentence as a question, and explain what you changed.",
          "modelAnswer": "A correct question, e.g. \"Was the old park empty?\"\nExplains the change: the verb (was) moves before the subject and the full stop becomes a question mark.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
