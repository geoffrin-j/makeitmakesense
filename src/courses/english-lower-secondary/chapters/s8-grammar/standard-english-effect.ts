import type { Topic } from "../../schema";

export const standardEnglishEffect: Topic = {
  id: "standard-english-effect",
  title: "Standard English for effect",
  summary: "Using Standard English confidently in formal writing (agreement with tricky subjects, who and whom, fewer and less, consistent tense) and choosing non-standard forms deliberately for voice, and explaining that choice.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["\"Neither of the twins were ready, and there was less people than expected.\""],
      question: {
        kind: "mcq",
        id: "standard-english-effect.hook",
        question: "How many non-standard forms are there?",
        options: [
          { text: "Two: neither… was, and fewer people", correct: true, feedback: "Yes. Neither is singular; fewer is for things you can count." },
          { text: "None", feedback: "Formal writing would change two words." },
          { text: "One", feedback: "Look again at less." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Tricky agreement:** *each*, *every*, *either*, *neither*, *everyone* take a singular verb (*Each of the students has a locker*). The verb agrees with the subject, not the nearest noun: *The box of pens is on the desk.*",
        "**Fewer and less:** *fewer* for things you can count (*fewer cars*), *less* for amounts (*less traffic*). **Who and whom:** *whom* is the object: *To whom should I write?* (formal).",
        "**Tense consistency:** don't drift between past and present without a reason.",
      ],
    },
    {
      type: "name-it",
      term: "Control of Standard English",
      statement: "In formal writing, Standard English means accurate agreement (each/neither + singular verb), correct word pairs (fewer/less, who/whom, me/I), and consistent tense. Non-standard forms are a deliberate choice for character voice or informal tone, not an accident.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "standard-english-effect.agree",
        question: "Which is correct?",
        options: [
          { text: "The list of winners was posted on the door.", correct: true, feedback: "Yes. The subject is list (singular)." },
          { text: "The list of winners were posted on the door.", feedback: "Winners is closer, but list is the subject." },
          { text: "The list of winners are posted on the door.", feedback: "List takes a singular verb." },
          { text: "The list of winners been posted on the door.", feedback: "Non-standard." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Non-standard for effect:** in a story, a character who says *I ain't scared of nothing* sounds defiant and real; in a monologue, dialect can show identity and pride.",
        "**Explaining the choice:** *The writer uses non-standard grammar (\"we was\") in Kofi's speech to make his voice authentic and show the closeness of his community.*",
      ],
    },
    {
      type: "trap",
      messages: ["Writing a formal report, a student writes: \"Less students attend the club than last year.\""],
      question: {
        kind: "mcq",
        id: "standard-english-effect.fewer",
        question: "What should it be?",
        options: [
          { text: "Fewer students attend the club than last year.", correct: true, feedback: "Yes. Students can be counted." },
          { text: "Less student attends the club.", feedback: "Still less, and now ungrammatical." },
          { text: "It's correct", feedback: "In formal writing, use fewer with countable nouns." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Correct for a formal letter: \"Every one of the residents have complained, and there is less buses now. Who should we speak to?\"",
      steps: [
        "Every one … has complained (singular).",
        "fewer buses (countable).",
        "Formal: To whom should we speak?",
      ],
      answer: "Every one of the residents has complained, and there are fewer buses now. To whom should we speak?",
    },
    {
      type: "explain-it",
      id: "standard-english-effect.teach",
      prompt: "Teach it: give three rules of Standard English that often trip writers up, and explain when non-standard English might be a good choice.",
      modelAnswer:
        "Words like each, every and neither take a singular verb, and the verb agrees with the subject rather than the nearest noun. Use fewer for things you can count and less for amounts. Keep your tense consistent. Non-standard English can be a good choice in dialogue or first-person narrative to create an authentic voice or show a character's identity.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "standard-english-effect.exam-sort",
          question: "Fewer or less?",
          columns: ["fewer", "less"],
          rows: [
            { label: "___ homework", answer: [1] },
            { label: "___ mistakes", answer: [0] },
            { label: "___ time", answer: [1] },
            { label: "___ cars", answer: [0] },
          ],
          explanation: "Count it? Fewer. Measure it? Less.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "standard-english-effect.exam-fix",
          question: "Correct the agreement: \"Each of the players have a new shirt.\"",
          fields: [{ answers: ["Each of the players has a new shirt."], format: "sentence" }],
          explanation: "Each takes a singular verb.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "standard-english-effect.exam-tap",
          question: "Tap the verb that doesn't agree with its subject.",
          text: "The bag of apples [were] left on the bus.",
          explanation: "The subject is bag: the bag was left.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [{ term: "Subject–verb agreement", meaning: "A verb matching its subject in number (the list was, the lists were)." }],
      points: [
        "Each, every, either, neither, everyone + singular verb.",
        "Agree with the subject, not the nearest noun.",
        "Fewer (count) / less (amount).",
        "Who (subject) / whom (object, formal).",
        "Non-standard English: a deliberate choice for voice.",
      ],
      mistakes: ["Don't write \"less people\" or \"neither of them were\" in formal writing."],
      examTips: ["Accurate grammar in formal tasks is part of the writing mark."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "standard-english-effect.p-fewer",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct in formal writing?",
      "options": [
        {
          "text": "lesser students",
          "feedback": "No."
        },
        {
          "text": "fewer students",
          "correct": true,
          "feedback": "Yes. Students can be counted."
        },
        {
          "text": "less students",
          "feedback": "Use fewer for countable nouns."
        },
        {
          "text": "few-er students",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "standard-english-effect.p-agree",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence is correct?",
      "options": [
        {
          "text": "Neither of the answer are correct.",
          "feedback": "No."
        },
        {
          "text": "Neither of the answers are correct.",
          "feedback": "Neither is singular in formal English."
        },
        {
          "text": "Neither of the answers is correct.",
          "correct": true,
          "feedback": "Yes. Neither takes a singular verb."
        },
        {
          "text": "Neither answers is correct.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "standard-english-effect.p-sort-fewer",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Fewer or less?",
      "columns": [
        "fewer",
        "less"
      ],
      "rows": [
        {
          "label": "___ sugar",
          "answer": [
            1
          ]
        },
        {
          "label": "___ mistakes",
          "answer": [
            0
          ]
        },
        {
          "label": "___ noise",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Count → fewer; amount → less.",
      "form": "table"
    },
    {
      "id": "standard-english-effect.p-fix-each",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the agreement: \"Each of the teams were given a trophy.\"",
      "fields": [
        {
          "answers": [
            "Each of the teams was given a trophy."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Each takes a singular verb.",
      "form": "fix"
    },
    {
      "id": "standard-english-effect.p-short-rules",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Correct and explain: \"There's less people here and the list of names are long.\" [2]",
      "modelAnswer": "Fewer people: people can be counted.\nThe list of names is long: the subject is list (singular).",
      "form": "short"
    },
    {
      "id": "standard-english-effect.p-st-report",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Read the report extract.\n\"Every one of the clubs have grown. There is less empty seats at matches, and the list of new members are long.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "standard-english-effect.p-st-report-1",
          "question": "Tap the three verbs that don't agree with their subjects.",
          "text": "Every one of the clubs [have] grown. There [is] less empty seats at matches, and the list of new members [are] long.",
          "explanation": "has; are; is.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "standard-english-effect.p-st-report-2",
          "question": "Which word should replace *less*?",
          "options": [
            {
              "text": "fewer",
              "correct": true,
              "feedback": "Yes. Seats can be counted."
            },
            {
              "text": "least",
              "feedback": "No."
            },
            {
              "text": "lesser",
              "feedback": "No."
            },
            {
              "text": "lower",
              "feedback": "No."
            }
          ]
        },
        {
          "kind": "written",
          "id": "standard-english-effect.p-st-report-3",
          "question": "Rewrite the second sentence in correct Standard English. [2]",
          "modelAnswer": "Uses fewer and are: \"There are fewer empty seats at matches\".\nCorrects the agreement: \"and the list of new members is long.\"",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
