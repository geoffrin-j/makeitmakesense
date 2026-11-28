import type { Topic } from "../../schema";

export const reportedSpeech: Topic = {
  id: "reported-speech",
  title: "Reported speech",
  summary: "\"I'm tired,\" she said becomes She said that she was tired: no speech marks, tenses step back, pronouns and time words change, and reported questions lose their question marks.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["Direct: \"I'm tired,\" said Lin.\nReported: Lin said that she was tired."],
      question: {
        kind: "mcq",
        id: "reported-speech.hook",
        question: "What changed in the reported version?",
        options: [
          { text: "No speech marks; I became she; am became was", correct: true, feedback: "Yes. Reported speech tells us what was said, in the reporter's words, so the person and tense shift." },
          { text: "Only the speech marks were removed", feedback: "Look again: I'm became she was." },
          { text: "Nothing important", feedback: "Three things changed: speech marks, pronoun and tense." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Reported (indirect) speech",
      statement: "Reported speech gives what someone said without their exact words or speech marks, usually after a reporting verb (said, told, asked) and often with that. Tenses usually step back and pronouns and time words change.",
    },
    {
      type: "chat",
      messages: [
        "**Tenses step back** when the reporting verb is past: am/is → was · are → were · will → would · can → could · have done → had done · did → had done.\n\"I **will** call you\" → He said he **would** call me.",
        "**Pronouns** follow the reporter's point of view: \"**I** like **your** idea\" → She said **she** liked **my** idea.",
        "**Time and place words** shift too: today → that day · tomorrow → the next day · yesterday → the day before · here → there · now → then.",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "reported-speech.will",
        question: "\"I will finish it tomorrow,\" said Omar. Report it.",
        options: [
          { text: "Omar said that he would finish it the next day.", correct: true, feedback: "Yes. I → he, will → would, tomorrow → the next day." },
          { text: "Omar said that I will finish it tomorrow.", feedback: "The pronoun and tense need to change: he would." },
          { text: "Omar said, \"he would finish it the next day.\"", feedback: "Reported speech has no speech marks." },
          { text: "Omar said that he will finish it tomorrow.", feedback: "With a past reporting verb, will usually steps back to would, and tomorrow becomes the next day." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Reporting verbs** add meaning: told, explained, insisted, admitted, warned, promised, complained. \"She **admitted** that she had forgotten\" tells us more than said.",
        "*Tell* needs a person: \"She **told me** that…\" *Say* doesn't: \"She **said** that…\" (not \"she said me\").",
      ],
    },
    {
      type: "trap",
      messages: ["\"Where do you live?\" asked the officer."],
      question: {
        kind: "mcq",
        id: "reported-speech.question",
        question: "Which is the correct reported version?",
        options: [
          { text: "The officer asked where I lived.", correct: true, feedback: "Yes. Reported questions use statement word order (I lived, not did I live) and end with a full stop." },
          { text: "The officer asked where did I live?", feedback: "Reported questions aren't questions any more: no question mark, and statement order (where I lived)." },
          { text: "The officer asked where do you live.", feedback: "The pronoun and tense need to shift: where I lived." },
          { text: "The officer asked, where I lived?", feedback: "No comma and no question mark." },
        ],
      },
      after: ["Yes/no questions use if or whether: \"Are you ready?\" → She asked **if** I was ready."],
    },
    {
      type: "worked",
      problem: "Report this: \"I can't come today because I have a cold,\" Mia told me.",
      steps: [
        "Reporting verb with a person: Mia told me that…",
        "Pronouns: I → she. Tenses: can't → couldn't, have → had.",
        "Time: today → that day.",
      ],
      answer: "Mia told me that she couldn't come that day because she had a cold.",
    },
    {
      type: "explain-it",
      id: "reported-speech.teach",
      prompt: "Teach it: what changes when you turn direct speech into reported speech? Use an example.",
      modelAnswer:
        "The speech marks go and a reporting verb such as said or told introduces the words, often with that. Tenses usually step back (is → was, will → would), pronouns change to fit the reporter (I → she), and time words shift (today → that day). For example, \"I am ready now,\" said Ben becomes Ben said that he was ready then.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "reported-speech.exam-fix",
          question: "Correct the reported question: \"She asked me what time was it?\"",
          fields: [{ answers: ["She asked me what time it was."], format: "sentence" }],
          explanation: "Statement order (it was) and a full stop: She asked me what time it was.",
          marks: 2,
        },
        {
          format: "sort",
          kind: "grid",
          id: "reported-speech.exam-sort",
          question: "What does each word become in reported speech (after a past reporting verb)?",
          columns: ["was", "would", "the next day", "there"],
          rows: [
            { label: "is", answer: [0] },
            { label: "will", answer: [1] },
            { label: "tomorrow", answer: [2] },
            { label: "here", answer: [3] },
          ],
          explanation: "is → was; will → would; tomorrow → the next day; here → there.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "reported-speech.exam-tell",
          question: "Which is correct?",
          options: [
            { text: "He told us that the road was closed.", correct: true, feedback: "Yes. Tell takes a person (told us)." },
            { text: "He said us that the road was closed.", feedback: "Say doesn't take a person directly: he said that, or he told us that." },
            { text: "He told that the road was closed.", feedback: "Tell needs a person: told us." },
            { text: "He told us, \"that the road was closed.\"", feedback: "Reported speech has no speech marks." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Reported speech", meaning: "What someone said, without speech marks or their exact words (She said that she was tired)." },
        { term: "Reporting verb", meaning: "Introduces reported speech: said, told, asked, explained, admitted, warned, promised." },
      ],
      points: [
        "Tenses step back: is → was, will → would, can → could, did/have done → had done.",
        "Pronouns change to the reporter's view: I → she, your → my.",
        "Time/place: today → that day, tomorrow → the next day, yesterday → the day before, here → there, now → then.",
        "Questions: statement order, no question mark (She asked where I lived). Yes/no: if / whether.",
        "Tell + person (told me); say without (said that).",
      ],
      mistakes: ["Don't keep the question mark or question order in a reported question.", "Don't write said me."],
      examTips: ["In report and article tasks, mixing reported speech with a short direct quote makes writing more varied."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "reported-speech.p-reported",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is reported speech?",
      "options": [
        {
          "text": "\"Hungry!\" she said.",
          "feedback": "Direct speech."
        },
        {
          "text": "She said that she was hungry.",
          "correct": true,
          "feedback": "Yes. No speech marks; the words are reported."
        },
        {
          "text": "\"I'm hungry,\" she said.",
          "feedback": "That's direct speech."
        },
        {
          "text": "She said, \"I'm hungry.\"",
          "feedback": "Direct speech."
        }
      ]
    },
    {
      "id": "reported-speech.p-backshift",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"I can swim,\" said Tia. Report it.",
      "options": [
        {
          "text": "Tia said that she could swim.",
          "correct": true,
          "feedback": "Yes. I → she, can → could."
        },
        {
          "text": "Tia said that she can swam.",
          "feedback": "After could, use the base form; and can → could."
        },
        {
          "text": "Tia said, \"she could swim.\"",
          "feedback": "No speech marks in reported speech."
        },
        {
          "text": "Tia said that I can swim.",
          "feedback": "Pronoun and tense shift: she could."
        }
      ]
    },
    {
      "id": "reported-speech.p-yes-no",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"Are you ready?\" the coach asked us. Report it.",
      "options": [
        {
          "text": "The coach asked us if we were ready.",
          "correct": true,
          "feedback": "Yes. If/whether for yes/no questions; statement order; full stop."
        },
        {
          "text": "The coach asked us were we ready?",
          "feedback": "Reported questions use statement order and no question mark."
        },
        {
          "text": "The coach asked us, are you ready.",
          "feedback": "Pronouns change and it needs if: if we were ready."
        },
        {
          "text": "The coach asked us if we are ready?",
          "feedback": "Tense steps back (were), and no question mark."
        }
      ]
    },
    {
      "id": "reported-speech.p-tap-said",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that is wrong.",
      "text": "The guide [said] us that the museum was closed.",
      "explanation": "Say doesn't take a person directly: the guide told us (or said that).",
      "form": "tap"
    },
    {
      "id": "reported-speech.p-sort-shift",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "What does each become in reported speech?",
      "columns": [
        "was",
        "could",
        "had done",
        "that day"
      ],
      "rows": [
        {
          "label": "am",
          "answer": [
            0
          ]
        },
        {
          "label": "can",
          "answer": [
            1
          ]
        },
        {
          "label": "did",
          "answer": [
            2
          ]
        },
        {
          "label": "today",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "am → was; can → could; did → had done; today → that day.",
      "form": "table"
    },
    {
      "id": "reported-speech.p-fix-report",
      "kind": "typed",
      "marks": 2,
      "level": "average",
      "question": "Rewrite in reported speech: \"I am busy today,\" said Kwame.",
      "fields": [
        {
          "answers": [
            "Kwame said that he was busy that day."
          ],
          "format": "sentence"
        },
        {
          "answers": [
            "Kwame said he was busy that day."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "I → he, am → was, today → that day.",
      "form": "fix"
    },
    {
      "id": "reported-speech.p-fix-question",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite in reported speech: \"Where did you put the map?\" Sara asked me.",
      "fields": [
        {
          "answers": [
            "Sara asked me where I had put the map."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Statement order, did put → had put, you → I, no question mark.",
      "form": "fix"
    },
    {
      "id": "reported-speech.p-short-changes",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "\"I will help you tomorrow,\" said Dan. Report this and name two changes you made. [2]",
      "modelAnswer": "A correct reported version, e.g. Dan said that he would help me the next day.\nNames two changes, e.g. will → would, I → he, you → me or tomorrow → the next day (and no speech marks).",
      "form": "short"
    },
    {
      "id": "reported-speech.p-write-report",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Rewrite this conversation as a short report in reported speech: \"I've lost my phone,\" said Ana. \"Did you leave it on the bus?\" asked Joe. \"I think so,\" Ana replied. [4]",
      "modelAnswer": "Uses no speech marks and reporting verbs (said, asked, replied).\nShifts tenses correctly (I've lost → she had lost; did you leave → whether she had left).\nChanges pronouns correctly (I → she; you → she).\nReports the question with statement order and no question mark.",
      "form": "writing"
    },
    {
      "id": "reported-speech.p-st-interview",
      "kind": "case",
      "marks": 6,
      "level": "average",
      "passage": "Read the reported account.\n\"The coach said that the team was ready. She told reporters that they would win the cup. A journalist asked whether the star player was fit.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "reported-speech.p-st-interview-1",
          "question": "Which reporting verb introduces each part?",
          "columns": [
            "said",
            "told",
            "asked"
          ],
          "rows": [
            {
              "label": "…that the team was ready.",
              "answer": [
                0
              ]
            },
            {
              "label": "…reporters that they would win the cup.",
              "answer": [
                1
              ]
            },
            {
              "label": "…whether the star player was fit.",
              "answer": [
                2
              ]
            }
          ],
          "explanation": "Said with that; told + a person; asked + whether for a yes/no question.",
          "marks": 3
        },
        {
          "kind": "typed",
          "id": "reported-speech.p-st-interview-2",
          "question": "Write the coach's exact words for \"the team was ready\" as direct speech, starting with \"The team\".",
          "fields": [
            {
              "answers": [
                "\"The team is ready.\"",
                "'The team is ready.'",
                "\"The team is ready,\" said the coach.",
                "'The team is ready,' said the coach.",
                "\"The team is ready,\" the coach said.",
                "'The team is ready,' the coach said."
              ],
              "format": "sentence"
            }
          ],
          "explanation": "Back to the present: \"The team is ready.\"",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "reported-speech.p-st-interview-3",
          "question": "Explain why the journalist's question has no question mark here.",
          "modelAnswer": "It is a reported question, so it is part of a statement, not a direct question.\nReported questions use statement order (whether the star player was fit) and end with a full stop.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
