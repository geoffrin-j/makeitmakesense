import type { Topic } from "../../schema";

export const relativeClauses: Topic = {
  id: "relative-clauses",
  title: "Relative clauses",
  summary: "Who, which, that, whose, where: adding information about a noun inside a sentence, and the commas that show whether the information is essential or extra.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["\"My brother lives in Dubai. My brother is a chef.\""],
      question: {
        kind: "mcq",
        id: "relative-clauses.hook",
        question: "Which joins them most smoothly?",
        options: [
          { text: "My brother, who lives in Dubai, is a chef.", correct: true, feedback: "Yes. The who clause tucks the extra information inside the sentence, about the brother." },
          { text: "My brother lives in Dubai and my brother is a chef.", feedback: "Correct, but repetitive: my brother twice." },
          { text: "My brother lives in Dubai, he is a chef.", feedback: "That's a comma splice." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Relative clause",
      statement: "A relative clause adds information about a noun. It starts with a relative pronoun: who (people), which (things), that (people or things), whose (belonging), or where (places).",
    },
    {
      type: "chat",
      messages: [
        "**Who** for people: \"the girl **who** won\". **Which** for things: \"the bike, **which** was stolen\". **That** for either, in essential clauses: \"the book **that** I lent you\". **Whose** for belonging: \"the boy **whose** phone rang\". **Where** for places: \"the café **where** we met\".",
        "The relative clause sits right after the noun it describes, so readers know which noun it's about.",
      ],
    },
    {
      type: "chat",
      messages: [
        "Commas matter here. A **defining** (essential) clause tells you *which one* and has no commas: \"Students **who finish early** can leave.\" (Only those students.)",
        "A **non-defining** (extra) clause just adds information, inside a pair of commas: \"My sister, **who finished early**, went home.\" Take it out and the sentence still identifies her.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "relative-clauses.commas",
        question: "\"The players who were injured missed the final.\" What does it mean, without commas?",
        options: [
          { text: "Only the injured players missed the final", correct: true, feedback: "Yes. No commas: the clause defines which players." },
          { text: "All the players were injured and missed the final", feedback: "That would need commas: \"The players, who were injured, missed the final.\"" },
          { text: "Nobody missed the final", feedback: "Some players did: the injured ones." },
        ],
      },
      after: ["With commas, the meaning changes: \"The players, who were injured, missed the final\" means all the players were injured."],
    },
    {
      type: "trap",
      messages: ["\"The man which fixed our roof was very quick.\""],
      question: {
        kind: "mcq",
        id: "relative-clauses.which-who",
        question: "What's wrong?",
        options: [
          { text: "It should be who, because it's about a person", correct: true, feedback: "Yes. Who (or that) for people; which for things." },
          { text: "It needs commas around the clause", feedback: "The clause defines which man, so no commas. The problem is which for a person." },
          { text: "Nothing", feedback: "Which is for things, not people." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Combine with a relative clause: \"The museum is closing. I visited the museum last year.\"",
      steps: [
        "The shared noun is the museum. The second sentence gives extra information about it.",
        "It's a thing, so which (or that). Put the clause straight after the museum.",
        "Is it essential? If you only visited one museum, it's extra: use commas. \"The museum, which I visited last year, is closing.\"",
      ],
      answer: "The museum, which I visited last year, is closing.",
    },
    {
      type: "explain-it",
      id: "relative-clauses.teach",
      prompt: "Teach it: explain the difference between \"My cousin who lives in Peru is visiting\" and \"My cousin, who lives in Peru, is visiting\".",
      modelAnswer:
        "Without commas, the relative clause is defining: it tells you which cousin, so it suggests you have more than one cousin and it's the one in Peru. With commas, the clause just adds extra information about a cousin the reader already knows, so it suggests you have only one cousin, who happens to live in Peru.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "relative-clauses.exam-tap",
          question: "Tap the two relative pronouns.",
          text: "The scientist [who] discovered the cave is studying the bats [that] live inside it.",
          explanation: "Who describes the scientist; that describes the bats.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "relative-clauses.exam-fix",
          question: "Correct the sentence: \"The girl which bag was lost is in my class.\"",
          fields: [{ answers: ["The girl whose bag was lost is in my class."], format: "sentence" }],
          explanation: "The bag belongs to the girl, so whose.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "relative-clauses.exam-punctuate",
          question: "Which is punctuated correctly? (The writer has only one mother.)",
          options: [
            { text: "My mother, who is a nurse, works nights.", correct: true, feedback: "Yes. One mother, so the clause is extra information, inside commas." },
            { text: "My mother who is a nurse works nights.", feedback: "Without commas it suggests you have several mothers and mean the nurse." },
            { text: "My mother, who is a nurse works nights.", feedback: "Extra-information clauses need a pair of commas." },
            { text: "My mother who is a nurse, works nights.", feedback: "The commas come in a pair, around the whole clause." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Relative clause", meaning: "A clause that adds information about a noun, starting with who, which, that, whose or where." },
        { term: "Defining clause", meaning: "Essential: says which one; no commas (Students who finish early can leave)." },
        { term: "Non-defining clause", meaning: "Extra information, inside a pair of commas (My sister, who finished early, went home)." },
      ],
      points: [
        "who: people · which: things · that: either (defining clauses) · whose: belonging · where: places.",
        "Put the relative clause straight after the noun it describes.",
      ],
      mistakes: ["Don't use which for people.", "Don't forget the second comma of a non-defining clause."],
      examTips: ["Relative clauses add detail without extra sentences: useful in description and report writing."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "relative-clauses.p-who",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"The woman ___ owns the bakery gave us free bread.\"",
      "options": [
        {
          "text": "where",
          "feedback": "Where is for places."
        },
        {
          "text": "whose",
          "feedback": "Whose shows belonging: the woman whose bakery…"
        },
        {
          "text": "who",
          "correct": true,
          "feedback": "Yes. Who is for people."
        },
        {
          "text": "which",
          "feedback": "Which is for things, not people."
        }
      ]
    },
    {
      "id": "relative-clauses.p-defining",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"The students who handed in their work early got extra marks.\" What does it mean?",
      "options": [
        {
          "text": "Everyone handed in early",
          "feedback": "Not stated: the clause picks out some students."
        },
        {
          "text": "All the students got extra marks",
          "feedback": "That would need commas around the clause."
        },
        {
          "text": "Only the students who handed in early got extra marks",
          "correct": true,
          "feedback": "Yes. No commas: the clause defines which students."
        },
        {
          "text": "No student got extra marks",
          "feedback": "The clause tells you who did."
        }
      ]
    },
    {
      "id": "relative-clauses.p-commas-meaning",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"My uncle, who lives in Lagos, is a pilot.\" What do the commas suggest?",
      "options": [
        {
          "text": "The writer has one uncle, and \"who lives in Lagos\" is extra information",
          "correct": true,
          "feedback": "Yes. Non-defining clause: it adds information but doesn't pick out which uncle."
        },
        {
          "text": "The uncle doesn't live in Lagos",
          "feedback": "The clause says he does."
        },
        {
          "text": "The writer has several uncles and means the one in Lagos",
          "feedback": "That would be a defining clause, with no commas."
        },
        {
          "text": "The commas are a mistake",
          "feedback": "They're correct for extra information."
        }
      ]
    },
    {
      "id": "relative-clauses.p-tap-whose",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the relative pronoun.",
      "text": "That's the boy [whose] dog won the show.",
      "explanation": "Whose starts a relative clause showing belonging.",
      "form": "tap"
    },
    {
      "id": "relative-clauses.p-tap-which-person",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the relative pronoun that is wrong.",
      "text": "The nurse [which] helped me was kind, and the hospital where I stayed was clean.",
      "explanation": "A nurse is a person: who. Where is correct for the hospital (a place).",
      "form": "tap"
    },
    {
      "id": "relative-clauses.p-sort-pronouns",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Which relative pronoun fits?",
      "columns": [
        "who",
        "which",
        "whose",
        "where"
      ],
      "rows": [
        {
          "label": "the chef ___ cooked it",
          "answer": [
            0
          ]
        },
        {
          "label": "the town ___ I grew up",
          "answer": [
            3
          ]
        },
        {
          "label": "the phone ___ I dropped",
          "answer": [
            1
          ]
        },
        {
          "label": "the artist ___ paintings sold",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Who for a person; where for a place; which for a thing; whose for belonging.",
      "form": "table"
    },
    {
      "id": "relative-clauses.p-fix-commas",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Add the commas: \"Paris which I visited in May was beautiful.\"",
      "fields": [
        {
          "answers": [
            "Paris, which I visited in May, was beautiful."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "There's only one Paris, so the which clause is extra information: a pair of commas.",
      "form": "fix"
    },
    {
      "id": "relative-clauses.p-fix-whose",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Combine into one sentence with *whose*: \"I met a girl. Her brother plays for Ghana.\"",
      "fields": [
        {
          "answers": [
            "I met a girl whose brother plays for Ghana."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Whose replaces her: I met a girl whose brother plays for Ghana.",
      "form": "fix"
    },
    {
      "id": "relative-clauses.p-short-commas",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the difference in meaning between \"The players who were tired rested\" and \"The players, who were tired, rested.\" [3]",
      "modelAnswer": "Without commas the clause is defining: only the players who were tired rested.\nWith commas the clause is non-defining: it adds extra information about all the players.\nSo the second sentence means all the players were tired and all of them rested.",
      "form": "short"
    },
    {
      "id": "relative-clauses.p-st-museum",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "Read the passage.\n\"The museum, which opened in 1950, holds a famous dinosaur skeleton. The scientist who found it was only nineteen. Visitors whose tickets are booked online can skip the queue.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "relative-clauses.p-st-museum-1",
          "question": "Tap the three relative pronouns.",
          "text": "The museum, [which] opened in 1950, holds a famous dinosaur skeleton. The scientist [who] found it was only nineteen. Visitors [whose] tickets are booked online can skip the queue.",
          "explanation": "Which (thing), who (person), whose (belonging).",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "relative-clauses.p-st-museum-2",
          "question": "Why does \"which opened in 1950\" have commas?",
          "options": [
            {
              "text": "It's a list",
              "feedback": "It's a relative clause, not a list."
            },
            {
              "text": "It's extra information about a museum already identified",
              "correct": true,
              "feedback": "Yes. Non-defining: take it out and you still know which museum."
            },
            {
              "text": "It's essential to know which museum",
              "feedback": "That would mean no commas."
            },
            {
              "text": "Which always needs commas",
              "feedback": "Which can be defining in some styles; the commas here show extra information."
            }
          ]
        },
        {
          "kind": "written",
          "id": "relative-clauses.p-st-museum-3",
          "question": "Explain why \"whose tickets are booked online\" has no commas.",
          "modelAnswer": "It is a defining clause: it tells you which visitors can skip the queue.\nOnly those visitors can skip it, so the clause is essential and takes no commas.",
          "marks": 2
        },
        {
          "kind": "written",
          "id": "relative-clauses.p-st-museum-4",
          "question": "Rewrite as one sentence using *who*: \"The guide was friendly. She showed us round.\"",
          "modelAnswer": "A correct combined sentence, e.g. \"The guide, who showed us round, was friendly.\" (or \"The guide who showed us round was friendly.\")",
          "marks": 1
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
