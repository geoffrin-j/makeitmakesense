import type { Topic } from "../../schema";

export const buildingDetail: Topic = {
  id: "building-detail",
  title: "Building detail in sentences",
  summary: "Adding precise detail without clutter: expanded noun phrases, prepositional phrases, relative and embedded clauses, adverbials (including fronted ones) and participle phrases.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["(a) \"A dog ran.\"\n(b) \"At dawn, a scruffy dog with one torn ear ran along the empty beach, scattering gulls.\""],
      question: {
        kind: "mcq",
        id: "building-detail.hook",
        question: "What has (b) added?",
        options: [
          { text: "When, what the dog looked like, where, and what happened as a result", correct: true, feedback: "Yes. Each added phrase answers a reader's question, without making a new sentence." },
          { text: "Just more adjectives", feedback: "Look closer: there are phrases of time, place and result too." },
          { text: "Nothing useful", feedback: "It builds a clear picture." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Expanded noun phrase:** adjectives before the noun and a phrase after it: *a scruffy dog with one torn ear*. **Prepositional phrase:** where or when: *along the empty beach*, *after midnight*.",
        "**Adverbial:** tells when, where, how or why. A **fronted adverbial** comes first, followed by a comma: *At dawn, …*; *Without a word, …*.",
      ],
    },
    {
      type: "name-it",
      term: "Building detail",
      statement: "You can build detail into a sentence with expanded noun phrases, prepositional phrases, adverbials (fronted or not), relative clauses (who, which, that, whose) and participle phrases (scattering gulls). Choose detail that adds something; cut detail that doesn't.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "building-detail.fronted",
        question: "Which sentence starts with a fronted adverbial?",
        options: [
          { text: "Without a sound, the cat crept closer.", correct: true, feedback: "Yes. Without a sound tells how, and the comma follows it." },
          { text: "The cat crept closer without a sound.", feedback: "Same adverbial, but at the end, not fronted." },
          { text: "The cat, which was hungry, crept closer.", feedback: "That's an embedded relative clause." },
          { text: "The cat crept.", feedback: "A simple sentence with no adverbial." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Relative clause:** adds information about a noun with who, which, that or whose. When it's embedded in the middle, put commas round it if it's extra: *My aunt, who lives in Lagos, is a pilot.*",
        "**Participle phrase:** starts with an -ing or -ed verb form: *Exhausted by the climb, she sat down.* Make sure it describes the right person: *Exhausted by the climb, the view amazed her* wrongly says the view was exhausted.",
      ],
    },
    {
      type: "trap",
      messages: ["\"Running for the bus, my bag split open.\""],
      question: {
        kind: "mcq",
        id: "building-detail.dangling",
        question: "What's wrong?",
        options: [
          { text: "It says the bag was running: the participle phrase must describe the person", correct: true, feedback: "Yes. Running for the bus, I felt my bag split open." },
          { text: "Nothing", feedback: "Read it literally: who is running?" },
          { text: "It needs a semicolon", feedback: "Punctuation won't fix it: the subject must change." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Build detail into: \"The market was busy.\" Use a fronted adverbial, an expanded noun phrase and a relative clause.",
      steps: [
        "Fronted adverbial (when): By eight o'clock,",
        "Expanded noun phrase: the narrow market beside the river",
        "Relative clause and a stronger verb: which smelt of fresh mangoes, was heaving with shoppers.",
      ],
      answer: "By eight o'clock, the narrow market beside the river, which smelt of fresh mangoes, was heaving with shoppers.",
    },
    {
      type: "explain-it",
      id: "building-detail.teach",
      prompt: "Teach it: give three ways to add detail to a sentence, with an example of each.",
      modelAnswer:
        "Use an expanded noun phrase, adding words before and after the noun, as in 'a scruffy dog with one torn ear'. Use a fronted adverbial followed by a comma to say when, where or how, as in 'At dawn, the dog ran'. Use a relative clause with who, which or whose to add information about a noun, as in 'My aunt, who lives in Lagos, is a pilot'.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "building-detail.exam-sort",
          question: "What kind of detail is the part in bold?",
          columns: ["Fronted adverbial", "Relative clause", "Expanded noun phrase"],
          rows: [
            { label: "**After the storm,** the streets were silent.", answer: [0] },
            { label: "The boy **who found the wallet** returned it.", answer: [1] },
            { label: "She wore **a faded red coat with silver buttons**.", answer: [2] },
          ],
          explanation: "Fronted adverbial = time first + comma; who… = relative clause; adjectives + noun + phrase = expanded noun phrase.",
        },
        {
          format: "fix",
          kind: "typed",
          id: "building-detail.exam-fix",
          question: "Add the missing commas: \"My brother who is a chef cooked dinner.\" (I have only one brother.)",
          fields: [{ answers: ["My brother, who is a chef, cooked dinner."], format: "sentence" }],
          explanation: "With only one brother, the clause adds extra information, so it takes commas.",
        },
        {
          format: "writing",
          kind: "written",
          id: "building-detail.exam-write",
          question: "Expand \"The train arrived.\" into one detailed sentence using a fronted adverbial, an expanded noun phrase and a relative clause. [3]",
          modelAnswer: "Uses a fronted adverbial followed by a comma.\nUses an expanded noun phrase describing the train or setting.\nUses a correctly punctuated relative clause (who, which, that or whose).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Expanded noun phrase", meaning: "A noun with words before and/or after it that add detail." },
        { term: "Fronted adverbial", meaning: "A when/where/how phrase at the start of a sentence, followed by a comma." },
        { term: "Relative clause", meaning: "A clause starting with who, which, that or whose that adds information about a noun." },
      ],
      points: [
        "Also: prepositional phrases (along the beach), participle phrases (scattering gulls).",
        "Extra information in the middle of a sentence goes between commas.",
        "A participle phrase must describe the subject that follows it.",
      ],
      mistakes: ["Don't write \"Running for the bus, my bag split\"."],
      examTips: ["Vary where detail goes: not every sentence should start with a fronted adverbial."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "building-detail.p-relative",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which sentence contains a relative clause?",
      "options": [
        {
          "text": "The girl who won the race is my cousin.",
          "correct": true,
          "feedback": "Yes. Who won the race tells us about the girl."
        },
        {
          "text": "After the race, the girl smiled.",
          "feedback": "That's a fronted adverbial."
        },
        {
          "text": "The girl won the race.",
          "feedback": "Simple sentence."
        },
        {
          "text": "The girl won and smiled.",
          "feedback": "Compound."
        }
      ]
    },
    {
      "id": "building-detail.p-dangling",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence is correct?",
      "options": [
        {
          "text": "Climbing the hill, we saw the sea.",
          "correct": true,
          "feedback": "Yes. We are climbing."
        },
        {
          "text": "Climbing the hill, the sun was hot.",
          "feedback": "That says the sun was climbing."
        },
        {
          "text": "Climbing the hill, the sea came into view.",
          "feedback": "That says the sea was climbing."
        },
        {
          "text": "Climbing the hill, the view was amazing.",
          "feedback": "That says the view was climbing."
        }
      ]
    },
    {
      "id": "building-detail.p-fix-commas",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Add the commas: \"Our teacher who is from Kenya runs the chess club.\"",
      "fields": [
        {
          "answers": [
            "Our teacher, who is from Kenya, runs the chess club."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "The clause adds extra information, so it goes between commas.",
      "form": "fix"
    },
    {
      "id": "building-detail.p-short-detail",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two ways to add detail to the sentence \"The boat sailed.\" and show each one. [2]",
      "modelAnswer": "An expanded noun phrase, e.g. The battered fishing boat with a red sail sailed.\nAn adverbial, e.g. At dawn, the boat sailed out of the harbour.",
      "form": "short"
    },
    {
      "id": "building-detail.p-write-expand",
      "kind": "written",
      "marks": 3,
      "level": "easy",
      "question": "Expand \"The cat slept.\" into one sentence using a fronted adverbial and an expanded noun phrase. [3]",
      "modelAnswer": "Uses a fronted adverbial followed by a comma.\nUses an expanded noun phrase describing the cat.\nThe sentence is grammatically correct.",
      "form": "writing"
    },
  ],
  // practice-bank:end
};
