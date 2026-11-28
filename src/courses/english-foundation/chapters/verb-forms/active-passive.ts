import type { Topic } from "../../schema";

export const activePassive: Topic = {
  id: "active-passive",
  title: "Active and passive",
  summary: "\"Sam broke the window\" or \"The window was broken\": how the passive is built, why science reports and news use it, and how it can hide who is to blame.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["A company statement: \"Mistakes were made.\""],
      question: {
        kind: "mcq",
        id: "active-passive.hook",
        question: "What does it leave out?",
        options: [
          { text: "Who made the mistakes", correct: true, feedback: "Yes. The sentence admits mistakes but never says who made them. That's the passive voice at work." },
          { text: "What the mistakes were", feedback: "True, but something more important is missing: who did it." },
          { text: "When the mistakes happened", feedback: "Also missing, but the most noticeable gap is who was responsible." },
          { text: "Nothing: it's a full apology", feedback: "Compare \"We made mistakes.\" Which one takes responsibility?" },
        ],
      },
    },
    {
      type: "name-it",
      term: "Active and passive voice",
      statement: "In the active voice the subject does the action (Sam broke the window). In the passive the subject receives it: be + past participle (The window was broken), with the doer optional (by Sam).",
    },
    {
      type: "chat",
      messages: [
        "To make a passive: move the object to the front, use a form of **be** in the right tense, then the **past participle**: \"The chef **cooks** the meal\" → \"The meal **is cooked** (by the chef).\" \"They **built** the bridge in 1890\" → \"The bridge **was built** in 1890.\"",
        "Use the passive when the doer is **unknown** (My bike was stolen), **unimportant or obvious** (The bins are emptied on Mondays), or when you want to **focus on the thing** affected (The vaccine was tested on 3,000 people).",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "active-passive.which",
        question: "Which sentence is passive?",
        options: [
          { text: "The winners were announced at noon.", correct: true, feedback: "Yes. Were (be) + announced (participle); the winners received the action." },
          { text: "The judges announced the winners at noon.", feedback: "Active: the judges (subject) did the announcing." },
          { text: "The winners were celebrating at noon.", feedback: "Were + -ing is the past continuous: the winners did the celebrating, so it's active." },
          { text: "The winners celebrated at noon.", feedback: "Active." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Science reports and formal writing often use the passive because the method matters more than the person: \"The solution **was heated** to 60 °C.\"",
        "But the active is usually clearer and livelier, so prefer it in stories and most writing: \"The dog chased the cat\" beats \"The cat was chased by the dog.\" And watch for the passive being used to dodge blame, like \"Mistakes were made.\"",
      ],
    },
    {
      type: "trap",
      messages: ["\"The team was playing well.\""],
      question: {
        kind: "mcq",
        id: "active-passive.continuous",
        question: "Is it passive?",
        options: [
          { text: "No: was + -ing is the past continuous, and the team is doing the playing", correct: true, feedback: "Yes. The passive needs be + past participle (was beaten), not be + -ing." },
          { text: "Yes: it contains was", feedback: "Was appears in both. Passive is be + past participle; here it's be + -ing." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Rewrite in the passive, leaving out the doer: \"Someone stole the paintings from the gallery last night.\"",
      steps: [
        "The object (the paintings) becomes the subject.",
        "The tense is simple past and the paintings are plural: were. Participle of steal: stolen.",
        "Someone is unknown, so leave out \"by someone\".",
      ],
      answer: "The paintings were stolen from the gallery last night.",
    },
    {
      type: "explain-it",
      id: "active-passive.teach",
      prompt: "Teach it: give two reasons a writer might choose the passive voice, with an example of each.",
      modelAnswer:
        "First, when the doer is unknown or unimportant: \"The museum was built in 1950\" (who built it doesn't matter). Second, to focus on what was affected, as in science reports: \"The water was heated for ten minutes.\" A writer might also use it to avoid saying who is responsible, as in \"Mistakes were made.\"",
    },
    {
      type: "exam",
      questions: [
        {
          format: "fix",
          kind: "typed",
          id: "active-passive.exam-fix",
          question: "Rewrite in the active voice: \"The ball was kicked over the fence by Tomas.\"",
          fields: [{ answers: ["Tomas kicked the ball over the fence."], format: "sentence" }],
          explanation: "The doer (Tomas) becomes the subject: Tomas kicked the ball over the fence.",
        },
        {
          format: "sort",
          kind: "grid",
          id: "active-passive.exam-sort",
          question: "Active or passive?",
          columns: ["Active", "Passive"],
          rows: [
            { label: "The letter was posted yesterday.", answer: [1] },
            { label: "My aunt posted the letter.", answer: [0] },
            { label: "The roads are being repaired.", answer: [1] },
            { label: "Workers are repairing the roads.", answer: [0] },
          ],
          explanation: "Be + past participle (was posted, are being repaired) is passive.",
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "active-passive.exam-why",
          question: "A science report says: \"The mixture was stirred for two minutes.\" Why the passive?",
          options: [
            { text: "The action matters more than who did it", correct: true, feedback: "Yes. Any scientist could repeat it; the method is the point." },
            { text: "To hide a mistake", feedback: "Here it's a normal scientific style, not hiding anything." },
            { text: "Because it's in the past", feedback: "Active sentences can be past too (I stirred the mixture)." },
            { text: "It's a mistake", feedback: "It's the expected style for a method." },
          ],
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Active voice", meaning: "The subject does the action (Sam broke the window)." },
        { term: "Passive voice", meaning: "The subject receives the action: be + past participle (The window was broken (by Sam))." },
      ],
      points: [
        "Passive = be (any tense) + past participle: is cooked, was built, has been sold, will be announced.",
        "Use it when the doer is unknown, unimportant or obvious, or to focus on what was affected (science, reports).",
        "Prefer the active in stories and most writing: it's clearer.",
      ],
      mistakes: ["Don't confuse be + -ing (active continuous) with be + participle (passive)."],
      examTips: ["In reading tasks, notice passives that hide who is responsible: say what effect that has."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "active-passive.p-passive",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which sentence is passive?",
      "options": [
        {
          "text": "We were eating the cake.",
          "feedback": "Be + -ing: active continuous."
        },
        {
          "text": "The cake was eaten.",
          "correct": true,
          "feedback": "Yes. Was (be) + eaten (participle): the cake received the action."
        },
        {
          "text": "The cake was delicious.",
          "feedback": "Was + an adjective: no action at all."
        },
        {
          "text": "We ate the cake.",
          "feedback": "Active: we did the eating."
        }
      ]
    },
    {
      "id": "active-passive.p-hide",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A report says: \"The decision was taken to close the library.\" What effect does the passive have?",
      "options": [
        {
          "text": "It makes the sentence shorter than the active",
          "feedback": "That's not its main effect here: it removes the doer."
        },
        {
          "text": "It shows the decision is in the future",
          "feedback": "Was taken is past."
        },
        {
          "text": "It shows the library made the decision",
          "feedback": "The library is what's being closed, not who decided."
        },
        {
          "text": "It hides who made the decision",
          "correct": true,
          "feedback": "Yes. The passive lets the writer leave out the doer, so nobody is named as responsible."
        }
      ]
    },
    {
      "id": "active-passive.p-tap-passive",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap both words of the passive verb.",
      "text": "The new bridge [was] [opened] by the mayor.",
      "explanation": "Was (be) + opened (participle) is the passive verb.",
      "form": "tap"
    },
    {
      "id": "active-passive.p-sort-voice",
      "kind": "grid",
      "marks": 5,
      "level": "difficult",
      "question": "Active or passive?",
      "columns": [
        "Active",
        "Passive"
      ],
      "rows": [
        {
          "label": "The results will be published tomorrow.",
          "answer": [
            1
          ]
        },
        {
          "label": "The school will publish the results.",
          "answer": [
            0
          ]
        },
        {
          "label": "The cat has been fed.",
          "answer": [
            1
          ]
        },
        {
          "label": "Someone has fed the cat.",
          "answer": [
            0
          ]
        },
        {
          "label": "The thief was being chased.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Be (any tense) + past participle is passive: will be published, has been fed, was being chased.",
      "form": "table"
    },
    {
      "id": "active-passive.p-fix-active",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Rewrite in the active voice: \"The song was written by Ama.\"",
      "fields": [
        {
          "answers": [
            "Ama wrote the song."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "The doer becomes the subject: Ama wrote the song.",
      "form": "fix"
    },
    {
      "id": "active-passive.p-fix-passive",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite in the passive, leaving out the doer: \"Someone cleaned the classroom.\"",
      "fields": [
        {
          "answers": [
            "The classroom was cleaned."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Object first, was + participle, and the unknown someone can go: The classroom was cleaned.",
      "form": "fix"
    },
    {
      "id": "active-passive.p-short-why-passive",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give one reason a writer might use the passive voice, with an example. [2]",
      "modelAnswer": "A correct reason, e.g. the doer is unknown, unimportant or obvious, or the writer wants to focus on what was affected.\nA matching passive example, e.g. \"My bike was stolen.\"",
      "form": "short"
    },
    {
      "id": "active-passive.p-write-report",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a short report (5–6 sentences) of a science experiment, such as growing seeds in different light. Use the passive voice for the method. [5]",
      "modelAnswer": "Describes a clear experiment and what was tested.\nUses the passive voice for the method steps (e.g. The seeds were planted…).\nUses correct passive forms (be + past participle) in the right tense.\nIncludes a result or conclusion.\nUses a formal, objective tone.",
      "form": "writing"
    },
    {
      "id": "active-passive.p-st-news",
      "kind": "case",
      "marks": 4,
      "level": "easy",
      "passage": "Read the news item.\n\"A rare painting was stolen from the city museum last night. The alarm was not triggered. Police are questioning the night guard.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "active-passive.p-st-news-1",
          "question": "Tap both words of the first passive verb.",
          "text": "A rare painting [was] [stolen] from the city museum last night.",
          "explanation": "Was (be) + stolen (participle): the painting received the action.",
          "marks": 1
        },
        {
          "kind": "mcq",
          "id": "active-passive.p-st-news-2",
          "question": "Why does the writer use the passive in the first sentence?",
          "options": [
            {
              "text": "Because it's in the future",
              "feedback": "Was stolen is past."
            },
            {
              "text": "To show the painting stole something",
              "feedback": "The painting received the action."
            },
            {
              "text": "To hide the museum's name",
              "feedback": "The museum is named."
            },
            {
              "text": "The thief is unknown",
              "correct": true,
              "feedback": "Yes. Nobody knows who stole it, so the passive focuses on the painting."
            }
          ]
        },
        {
          "kind": "written",
          "id": "active-passive.p-st-news-3",
          "question": "Is \"Police are questioning the night guard\" active or passive? Explain.",
          "modelAnswer": "It is active, because the subject (the police) is doing the questioning.\nThe verb are questioning is be + -ing (the present continuous), not be + past participle, so it is not passive.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
