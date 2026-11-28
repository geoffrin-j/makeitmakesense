import type { Topic } from "../../schema";

export const phrasesClauses: Topic = {
  id: "phrases-clauses",
  title: "Phrases and clauses",
  summary: "The building blocks inside sentences: phrases (no subject–verb pair) and clauses (with one), main clauses that stand alone, subordinate ones that can't, and noun phrases that pack in detail.",
  minutes: 13,
  screens: [
    {
      type: "hook",
      messages: ["\"After the match.\" \"After we won the match.\""],
      question: {
        kind: "mcq",
        id: "phrases-clauses.hook",
        question: "What does the second have that the first doesn't?",
        options: [
          { text: "A subject and a verb: we won", correct: true, feedback: "Yes. That makes it a clause. \"After the match\" has no subject–verb pair: it's a phrase." },
          { text: "More words, nothing else", feedback: "The extra words include a subject (we) and a verb (won), which changes what kind of group it is." },
          { text: "A full stop", feedback: "Both end with one here, but neither is a complete sentence. Look for a subject and verb." },
        ],
      },
    },
    {
      type: "name-it",
      term: "Phrase and clause",
      statement: "A phrase is a group of words without a subject–verb pair (in the morning, the old red bus). A clause has a subject and a verb (the bus arrived). A main clause makes sense alone; a subordinate clause doesn't.",
    },
    {
      type: "chat",
      messages: [
        "**Main clause:** has a subject and verb and makes sense on its own: \"We won the match.\" Every complete sentence has at least one.",
        "**Subordinate clause:** also has a subject and verb, but starts with a word like because, when, if, although or after, so it leaves you waiting: \"after we won the match…\" (what happened?).",
        "**Phrases** add detail but can't stand alone: prepositional phrases (*in the rain*), noun phrases (*the battered blue bicycle*), verb phrases (*had been waiting*).",
      ],
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "phrases-clauses.which",
        question: "Which one is a main clause?",
        options: [
          { text: "the lights went out", correct: true, feedback: "Yes. Subject (the lights) + verb (went out), and it makes sense alone." },
          { text: "when the lights went out", feedback: "It has a subject and verb, but when makes it a subordinate clause: when the lights went out… what?" },
          { text: "during the storm", feedback: "No subject–verb pair: that's a prepositional phrase." },
          { text: "the flickering yellow lights", feedback: "No verb: that's a noun phrase." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "An **expanded noun phrase** packs detail around a noun: \"a bike\" → \"the **battered blue** bike **with a squeaky bell**\". Adjectives go before; a prepositional phrase can follow.",
        "It's one of the quickest ways to make writing vivid without adding extra sentences.",
      ],
    },
    {
      type: "trap",
      messages: ["\"Shouting and waving their arms on the platform.\""],
      question: {
        kind: "mcq",
        id: "phrases-clauses.ing",
        question: "Is it a clause?",
        options: [
          { text: "No: shouting and waving aren't complete verbs, and there's no subject", correct: true, feedback: "Yes. -ing words need a helping verb and a subject to make a clause: \"The fans were shouting and waving…\"" },
          { text: "Yes: shouting and waving are verbs", feedback: "On their own, -ing forms aren't full verbs. Who was shouting? Nothing says." },
          { text: "Yes: it's long enough", feedback: "Length doesn't matter. A clause needs a subject and a full verb." },
        ],
      },
    },
    {
      type: "worked",
      problem: "Label the parts: \"Although it was late, the children in the garden kept playing.\"",
      steps: [
        "\"Although it was late\": subject (it) + verb (was), starting with although, so it can't stand alone: a subordinate clause.",
        "\"the children in the garden kept playing\": subject (the children in the garden) + verb (kept playing), and it makes sense alone: the main clause.",
        "Inside the main clause, \"in the garden\" is a prepositional phrase, and \"the children in the garden\" is an expanded noun phrase.",
      ],
      answer: "Subordinate clause, then main clause (with a prepositional phrase inside).",
    },
    {
      type: "explain-it",
      id: "phrases-clauses.teach",
      prompt: "Teach it: what is the difference between a main clause and a subordinate clause? Give an example of each.",
      modelAnswer:
        "Both contain a subject and a verb. A main clause makes sense on its own, like \"we stayed inside\". A subordinate clause starts with a word such as because, when or although, so it doesn't make sense alone and needs a main clause, like \"because it was raining\". Together: \"We stayed inside because it was raining.\"",
    },
    {
      type: "exam",
      questions: [
        {
          format: "sort",
          kind: "grid",
          id: "phrases-clauses.exam-sort",
          question: "Is each group of words a phrase, a main clause or a subordinate clause?",
          columns: ["Phrase", "Main clause", "Subordinate clause"],
          rows: [
            { label: "under the old bridge", answer: [0] },
            { label: "the river flooded", answer: [1] },
            { label: "because the river flooded", answer: [2] },
            { label: "the muddy brown water", answer: [0] },
          ],
          explanation: "Phrases have no subject–verb pair. The river flooded stands alone; because makes the same words subordinate.",
        },
        {
          format: "tap",
          kind: "tap",
          id: "phrases-clauses.exam-tap",
          question: "Tap the word that makes this clause subordinate.",
          text: "[If] the train is late, we will miss the start.",
          explanation: "If makes \"the train is late\" depend on the main clause (we will miss the start).",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "phrases-clauses.exam-expand",
          question: "Expand the noun phrase \"a house\" so it creates a clear picture, and explain what you added. [2]",
          modelAnswer:
            "An expanded noun phrase with added detail, e.g. \"a crumbling grey house with boarded-up windows\".\nExplains the additions: adjectives before the noun (crumbling, grey) and a prepositional phrase after it (with boarded-up windows).",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Phrase", meaning: "A group of words without a subject–verb pair (in the rain, the old bus)." },
        { term: "Clause", meaning: "A group of words with a subject and a verb." },
        { term: "Main clause", meaning: "A clause that makes sense on its own." },
        { term: "Subordinate clause", meaning: "A clause that can't stand alone; starts with because, when, if, although, after…" },
        { term: "Expanded noun phrase", meaning: "A noun with detail added before and/or after it (the battered blue bike with a squeaky bell)." },
      ],
      points: [
        "Every sentence needs at least one main clause.",
        "-ing and -ed forms alone aren't full verbs: \"shouting on the platform\" is a phrase.",
      ],
      mistakes: ["Don't write a subordinate clause or a phrase as a sentence on its own."],
      examTips: ["Expanded noun phrases are a quick way to add precise detail in descriptive writing."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "phrases-clauses.p-clause",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is a main clause?",
      "options": [
        {
          "text": "the noisy dog next door",
          "feedback": "No verb: a noun phrase."
        },
        {
          "text": "barking at the gate",
          "feedback": "No subject and no full verb: a phrase."
        },
        {
          "text": "the dog barked",
          "correct": true,
          "feedback": "Yes. Subject + verb, and it makes sense alone."
        },
        {
          "text": "when the dog barked",
          "feedback": "When makes it a subordinate clause."
        }
      ]
    },
    {
      "id": "phrases-clauses.p-ing-phrase",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"Running towards the finish line with his arms raised.\" Why isn't this a sentence?",
      "options": [
        {
          "text": "It's too long",
          "feedback": "Length isn't the issue."
        },
        {
          "text": "It has no capital letter",
          "feedback": "It does. The problem is grammar: no subject or full verb."
        },
        {
          "text": "It has no subject and no full verb, so it's a phrase",
          "correct": true,
          "feedback": "Yes. Who was running? Add a subject and helping verb: \"He was running…\""
        },
        {
          "text": "It has no adjectives",
          "feedback": "Adjectives aren't needed for a sentence."
        }
      ]
    },
    {
      "id": "phrases-clauses.p-tap-subordinator",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that starts the subordinate clause.",
      "text": "We kept walking [although] our feet were sore.",
      "explanation": "Although starts \"although our feet were sore\", which can't stand alone.",
      "form": "tap"
    },
    {
      "id": "phrases-clauses.p-sort-groups",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Phrase, main clause or subordinate clause?",
      "columns": [
        "Phrase",
        "Main clause",
        "Subordinate clause"
      ],
      "rows": [
        {
          "label": "before the sun rose",
          "answer": [
            2
          ]
        },
        {
          "label": "the sun rose",
          "answer": [
            1
          ]
        },
        {
          "label": "before sunrise",
          "answer": [
            0
          ]
        },
        {
          "label": "the pale winter sun",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Before the sun rose has a subject and verb but can't stand alone; before sunrise and the pale winter sun have no verb.",
      "form": "table"
    },
    {
      "id": "phrases-clauses.p-fix-fragment",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a complete sentence by adding a subject and helping verb: \"Waiting for the bus in the rain.\"",
      "fields": [
        {
          "answers": [
            "We were waiting for the bus in the rain.",
            "I was waiting for the bus in the rain.",
            "They were waiting for the bus in the rain.",
            "She was waiting for the bus in the rain.",
            "He was waiting for the bus in the rain."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Add a subject and a helping verb, e.g. \"We were waiting for the bus in the rain.\"",
      "form": "fix"
    },
    {
      "id": "phrases-clauses.p-short-main-sub",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "\"Because the road was icy, the bus was cancelled.\" Identify the main clause and the subordinate clause, and explain how you can tell. [3]",
      "modelAnswer": "Main clause: the bus was cancelled.\nSubordinate clause: because the road was icy.\nThe subordinate clause starts with because and can't stand alone, while the main clause makes sense on its own.",
      "form": "short"
    },
    {
      "id": "phrases-clauses.p-write-noun-phrases",
      "kind": "written",
      "marks": 4,
      "level": "average",
      "question": "Write a short description (3–4 sentences) of an old building. Use at least three expanded noun phrases. [4]",
      "modelAnswer": "Writes 3–4 sentences describing an old building.\nUses at least three expanded noun phrases (adjectives before and/or a phrase after a noun).\nThe detail creates a clear picture for the reader.\nEach sentence has a main clause and is correctly punctuated.",
      "form": "writing"
    },
    {
      "id": "phrases-clauses.p-st-storm",
      "kind": "case",
      "marks": 7,
      "level": "average",
      "passage": "Read the passage.\n\"When the storm arrived, the fishermen pulled their boats onto the beach. The angry grey waves crashed against the rocks.\"",
      "parts": [
        {
          "kind": "grid",
          "id": "phrases-clauses.p-st-storm-1",
          "question": "Label each part.",
          "columns": [
            "Phrase",
            "Main clause",
            "Subordinate clause"
          ],
          "rows": [
            {
              "label": "When the storm arrived",
              "answer": [
                2
              ]
            },
            {
              "label": "the fishermen pulled their boats onto the beach",
              "answer": [
                1
              ]
            },
            {
              "label": "onto the beach",
              "answer": [
                0
              ]
            },
            {
              "label": "the angry grey waves",
              "answer": [
                0
              ]
            }
          ],
          "explanation": "When the storm arrived can't stand alone; the fishermen… is the main clause; the other two have no verb.",
          "marks": 4
        },
        {
          "kind": "tap",
          "id": "phrases-clauses.p-st-storm-2",
          "question": "Tap the main noun in the subject of the second sentence.",
          "text": "The angry grey [waves] crashed against the rocks.",
          "explanation": "What crashed? The angry grey waves.",
          "marks": 1
        },
        {
          "kind": "written",
          "id": "phrases-clauses.p-st-storm-3",
          "question": "Explain the effect of the expanded noun phrase \"the angry grey waves\".",
          "modelAnswer": "The adjective grey helps the reader picture a dark, stormy sea.\nAngry makes the waves seem alive and violent (personification), so the scene feels threatening.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
