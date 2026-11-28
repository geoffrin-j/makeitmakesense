import type { Topic } from "../../schema";

export const idioms: Topic = {
  id: "idioms",
  title: "Idioms and common phrases",
  summary: "Raining cats and dogs, a piece of cake, under the weather: phrases that don't mean what their words say, words that go together, and when to leave idioms out of formal writing.",
  minutes: 12,
  screens: [
    {
      type: "hook",
      messages: ["A friend texts: \"The test was a piece of cake.\""],
      question: {
        kind: "mcq",
        id: "idioms.hook",
        question: "What do they mean?",
        options: [
          { text: "The test was very easy", correct: true, feedback: "Yes. Nothing to do with cake: it's an idiom meaning very easy." },
          { text: "There was cake after the test", feedback: "Read literally it might, but this phrase has its own meaning: easy." },
          { text: "The test was about baking", feedback: "The phrase isn't literal. It means very easy." },
          { text: "The test was very short", feedback: "Short tests can still be hard. The idiom means easy." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Idiom",
      statement: "An idiom is a phrase whose meaning can't be worked out from the meanings of its separate words: \"under the weather\" means slightly ill.",
    },
    {
      type: "chat",
      messages: [
        "Common idioms: **break the ice** (start a conversation in an awkward situation) · **hit the books** (study hard) · **once in a blue moon** (very rarely) · **bite off more than you can chew** (take on too much) · **cost an arm and a leg** (be very expensive) · **on the same page** (agreeing).",
        "**Proverbs** are short sayings that give advice: \"Don't count your chickens before they hatch\" (don't rely on something before it happens). \"Actions speak louder than words.\"",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "idioms.weather",
        question: "\"I'm feeling a bit under the weather today.\" What does it mean?",
        options: [
          { text: "Slightly ill", correct: true, feedback: "Yes. It has nothing to do with the actual weather." },
          { text: "Cold from the rain", feedback: "The literal reading is a trap: the idiom means slightly unwell." },
          { text: "Very happy", feedback: "It's the opposite of feeling great." },
          { text: "Outdoors", feedback: "Idioms don't mean what their words say." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "Related to idioms are **collocations**: words that are usually paired. We **make** a decision, a mistake and a plan, but **do** homework, a favour and the dishes. We **take** a photo and **pay** attention.",
        "Collocations aren't figurative like idioms, but getting them wrong sounds odd: \"do a decision\" is understood but marks you out as unsure.",
      ],
    },
    {
      type: "trap",
      messages: ["You're writing a formal report for your school about the canteen: \"At the end of the day, the new menu costs an arm and a leg.\""],
      question: {
        kind: "mcq",
        id: "idioms.formal",
        question: "What's the problem?",
        options: [
          { text: "Idioms are too casual for formal writing", correct: true, feedback: "Yes. In a report, say it plainly: \"Overall, the new menu is very expensive.\"" },
          { text: "The idioms are used wrongly", feedback: "They're used correctly; they just don't suit a formal report." },
          { text: "Nothing: idioms always improve writing", feedback: "In stories and chatty articles they can. In formal writing they sound casual and cliched." },
          { text: "Reports can't mention cost", feedback: "They can; the problem is the casual phrasing." },
        ],
      },
      after: ["Overused idioms are called **clichés**. Even in stories, a fresh image usually beats a familiar phrase."],
    },
    {
      type: "worked",
      problem: "Rewrite formally: \"We were all on the same page, so we hit the ground running and the project was a piece of cake.\"",
      steps: [
        "\"On the same page\" means agreed: We all agreed on the plan.",
        "\"Hit the ground running\" means started quickly and effectively: so we made rapid progress from the start.",
        "\"A piece of cake\" means easy: and the project was straightforward.",
      ],
      answer: "We all agreed on the plan, so we made rapid progress from the start and the project was straightforward.",
    },
    {
      type: "explain-it",
      id: "idioms.teach",
      prompt: "Teach it: what is an idiom, and when should you avoid using one? Give an example.",
      modelAnswer:
        "An idiom is a phrase whose meaning isn't the meaning of its separate words, such as \"cost an arm and a leg\", which means very expensive. Idioms suit informal speech, chatty writing and dialogue, but you should avoid them in formal writing like reports and formal letters, where they sound casual. There you'd write \"very expensive\" instead.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "idioms.exam-sort",
          question: "Match each idiom to its meaning.",
          columns: ["very rarely", "very expensive", "study hard", "very easy"],
          rows: [
            { label: "once in a blue moon", answer: [0] },
            { label: "cost an arm and a leg", answer: [1] },
            { label: "hit the books", answer: [2] },
            { label: "a piece of cake", answer: [3] },
          ],
          explanation: "None of these can be worked out word by word: that's what makes them idioms.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "idioms.exam-fix",
          question: "Correct the two collocation mistakes: \"I need to do a decision before I make my homework.\"",
          fields: [{ answers: ["I need to make a decision before I do my homework."], format: "sentence" }],
          explanation: "We make a decision and do homework.",
          marks: 2,
        },
        {
          format: "tap",
          kind: "tap",
          id: "idioms.exam-tap",
          question: "Tap the two words that begin an idiom in this message.",
          text: "Sorry I'm late: I'm feeling [under] the weather, and the bus fare now [costs] an arm and a leg.",
          explanation: "\"Under the weather\" (slightly ill) and \"costs an arm and a leg\" (very expensive) are idioms.",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Idiom", meaning: "A phrase whose meaning isn't the sum of its words (under the weather = slightly ill)." },
        { term: "Proverb", meaning: "A short, well-known saying that gives advice (actions speak louder than words)." },
        { term: "Collocation", meaning: "Words usually used together (make a decision, do homework, take a photo)." },
        { term: "Cliché", meaning: "A phrase used so often it has lost its force." },
      ],
      points: [
        "break the ice · hit the books · once in a blue moon · bite off more than you can chew · cost an arm and a leg · on the same page.",
        "make a decision / mistake / plan; do homework / a favour / the dishes; take a photo; pay attention.",
      ],
      mistakes: ["Don't use idioms in formal writing (reports, formal letters).", "Don't read an idiom literally when answering a reading question."],
      examTips: ["In stories, try a fresh image instead of a cliché: it shows your own voice."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "idioms.p-piece-of-cake",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"The quiz was a piece of cake.\" What does it mean?",
      "options": [
        {
          "text": "The quiz was short",
          "feedback": "The idiom means easy, not short."
        },
        {
          "text": "The quiz was about food",
          "feedback": "Read as an idiom, not literally."
        },
        {
          "text": "The quiz was very easy",
          "correct": true,
          "feedback": "Yes. It's an idiom meaning very easy."
        },
        {
          "text": "There was cake at the quiz",
          "feedback": "Idioms don't mean what their words say."
        }
      ]
    },
    {
      "id": "idioms.p-collocation",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which phrase is a natural collocation?",
      "options": [
        {
          "text": "make a mistake",
          "correct": true,
          "feedback": "Yes. We make mistakes (and decisions and plans)."
        },
        {
          "text": "do a mistake",
          "feedback": "We do homework, but make a mistake."
        },
        {
          "text": "take a mistake",
          "feedback": "We take photos, but make mistakes."
        },
        {
          "text": "have a mistake",
          "feedback": "We make a mistake."
        }
      ]
    },
    {
      "id": "idioms.p-tap-idiom",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the first word of the idiom.",
      "text": "I only see my cousins [once] in a blue moon.",
      "explanation": "\"Once in a blue moon\" means very rarely.",
      "form": "tap"
    },
    {
      "id": "idioms.p-tap-cliches",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "This formal report contains two idioms. Tap the first word of each.",
      "text": "The new library is excellent, but the coffee machine [costs] an arm and a leg and is used [once] in a blue moon.",
      "explanation": "\"Costs an arm and a leg\" (very expensive) and \"once in a blue moon\" (very rarely) are too casual for a report.",
      "form": "tap"
    },
    {
      "id": "idioms.p-sort-make-do",
      "kind": "grid",
      "marks": 5,
      "level": "difficult",
      "question": "Make or do?",
      "columns": [
        "make",
        "do"
      ],
      "rows": [
        {
          "label": "___ a plan",
          "answer": [
            0
          ]
        },
        {
          "label": "___ your homework",
          "answer": [
            1
          ]
        },
        {
          "label": "___ a favour",
          "answer": [
            1
          ]
        },
        {
          "label": "___ a noise",
          "answer": [
            0
          ]
        },
        {
          "label": "___ the dishes",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Make a plan, make a noise; do homework, do a favour, do the dishes.",
      "form": "table"
    },
    {
      "id": "idioms.p-fix-formal",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "\"The repairs cost an arm and a leg.\" Write the one plain word that completes the formal version: \"The repairs were very ___.\"",
      "fields": [
        {
          "answers": [
            "expensive",
            "costly",
            "dear"
          ],
          "format": "text"
        }
      ],
      "explanation": "\"Cost an arm and a leg\" means very expensive; formal writing says so plainly.",
      "form": "fix"
    },
    {
      "id": "idioms.p-write-formal",
      "kind": "written",
      "marks": 5,
      "level": "difficult",
      "question": "Write a formal email (5–6 sentences) to your head teacher asking for a new after-school club. Avoid idioms and casual phrases. [5]",
      "modelAnswer": "Uses a formal greeting and closing (e.g. Dear Ms … / Yours sincerely).\nClearly states the request and the club wanted.\nGives at least two reasons for the request.\nUses formal vocabulary with no idioms, slang or contractions.\nWritten in clear, accurate, polite sentences.",
      "form": "writing"
    },
    {
      "id": "idioms.p-st-letter",
      "kind": "case",
      "marks": 7,
      "level": "difficult",
      "passage": "Read the email.\n\"Dear Mr Tan, At the end of the day, the school trip was a piece of cake to organise, but the coach cost an arm and a leg. I think we should hit the ground running next year. Cheers, Maya\"",
      "parts": [
        {
          "kind": "tap",
          "id": "idioms.p-st-letter-1",
          "question": "Tap the first word of each of the three idioms that are wrong for a formal email.",
          "text": "At the end of the day, the school trip was a [piece] of cake to organise, but the coach [cost] an arm and a leg. I think we should [hit] the ground running next year.",
          "explanation": "\"A piece of cake\", \"cost an arm and a leg\" and \"hit the ground running\" are idioms. (\"At the end of the day\" is a cliché too.)",
          "marks": 3
        },
        {
          "kind": "written",
          "id": "idioms.p-st-letter-2",
          "question": "Rewrite the last sentence formally, without the idiom.",
          "modelAnswer": "A formal rewrite with the same meaning and no idiom, e.g. \"I suggest that we begin our planning early next year.\"",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "idioms.p-st-letter-3",
          "question": "Give two other changes Maya should make to make the email formal.",
          "modelAnswer": "Replace the closing \"Cheers\" with a formal one, such as \"Yours sincerely\".\nReplace the other idioms and clichés with plain words, e.g. \"Overall, the trip was easy to organise, but the coach was very expensive.\"",
          "marks": 2
        },
        {
          "kind": "mcq",
          "id": "idioms.p-st-letter-4",
          "question": "Which meaning of *hit the ground running* is correct?",
          "options": [
            {
              "text": "Start quickly and effectively",
              "correct": true,
              "feedback": "Yes."
            },
            {
              "text": "Be very tired",
              "feedback": "It's about starting well."
            },
            {
              "text": "Run a race",
              "feedback": "Nothing to do with racing."
            },
            {
              "text": "Fall over while running",
              "feedback": "Read it as an idiom, not literally."
            }
          ]
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
