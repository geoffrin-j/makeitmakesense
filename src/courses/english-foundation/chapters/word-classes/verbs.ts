import type { Topic } from "../../schema";

export const verbs: Topic = {
  id: "verbs",
  title: "Verbs: doing, being and helping",
  summary: "The one word class every sentence needs. Action and linking verbs, helping verbs, verb phrases, and why a word ending in -ing isn't always the verb.",
  minutes: 14,
  screens: [
    {
      type: "hook",
      messages: ["A sentence can lose its adjectives, its adverbs, even most of its nouns, and still be a sentence. Take one word class away, though, and it falls apart."],
      question: {
        kind: "mcq",
        id: "verbs.hook",
        question: "Which of these is a complete sentence?",
        options: [
          { text: "Birds sing.", correct: true, feedback: "Yes. Two words, but it has a subject (birds) and a verb (sing), so it's complete." },
          { text: "The tall old tree by the gate.", feedback: "Lots of detail, but nothing happens and nothing is said about the tree: there's no verb." },
          { text: "Running across the field in the rain.", feedback: "Running looks like a verb, but nothing says who is running or when. It's a fragment." },
          { text: "After the long match on Saturday.", feedback: "This tells you when, but not what happened: no verb, so no sentence." },
        ],
      },
      after: ["Every sentence needs a verb. It's the engine: it tells you what someone does, or what someone or something is."],
    },
    {
      type: "chat",
      messages: [
        "**Action verbs** show something being done: run, shout, build, think, decide. Not all actions are physical: *think* and *wonder* are actions of the mind.",
        "**Linking verbs** don't show an action. They join the subject to a word that describes or renames it: \"The soup **is** cold.\" \"She **became** captain.\" \"You **seem** tired.\" The most common is *be*: am, is, are, was, were.",
        "Quick test: can you swap the verb for *is* (or *was*) and keep a sensible sentence? \"You seem tired\" → \"You are tired\". If so, it's working as a linking verb.",
      ],
    },
    {
      type: "name-it",
      term: "Verb",
      statement: "A verb tells you what someone or something does (an action) or is (a state). Every complete sentence has at least one. Helping verbs join a main verb to make a verb phrase: has been waiting.",
    },
    {
      type: "predict",
      question: {
        kind: "mcq",
        id: "verbs.phrase",
        question: "\"They have been practising all week.\" Which words make up the verb?",
        options: [
          { text: "have been practising", correct: true, feedback: "Yes. Two helping verbs (have, been) plus the main verb (practising): a three-word verb phrase." },
          { text: "practising", feedback: "That's the main verb, but have and been are part of the verb too: they show the tense." },
          { text: "have", feedback: "Have is a helping verb here; the main action is practising." },
          { text: "practising all week", feedback: "All week says when; it isn't part of the verb." },
        ],
      },
    },
    {
      type: "chat",
      messages: [
        "**Helping (auxiliary) verbs** come before a main verb: forms of *be* (is going), *have* (has eaten), *do* (did you see?), and the **modal verbs**: can, could, will, would, shall, should, may, might, must.",
        "Modals change the meaning: \"You **can** go\" (allowed), \"You **must** go\" (no choice), \"You **might** go\" (possible). Notice the main verb after a modal never changes: she can swim, not she can swims.",
        "Verbs also change with time and with the subject: I walk, she walk**s**, they walk**ed**. You'll study tenses and agreement properly in Unit 2.",
      ],
    },
    {
      type: "trap",
      messages: ["Words ending in -ing often look like verbs. Look at this one: \"Swimming keeps you fit.\""],
      question: {
        kind: "mcq",
        id: "verbs.ing",
        question: "Which word is the verb in that sentence?",
        options: [
          { text: "keeps", correct: true, feedback: "Yes. Swimming is the thing being talked about (a noun here), and keeps is what it does." },
          { text: "Swimming", feedback: "Here swimming names an activity: you could swap in \"Football keeps you fit.\" So it's working as a noun." },
          { text: "fit", feedback: "Fit describes you, so it's an adjective here." },
          { text: "There isn't one", feedback: "There must be: it's a complete sentence. Look for what swimming does." },
        ],
      },
      after: ["A word's class depends on the job it does in the sentence, not on its spelling. That idea runs through this whole chapter."],
    },
    {
      type: "visual",
      visual: "word-xray",
      caption: "Pick a sentence, then tap a word class to light up every word doing that job. Try the \"same word, different jobs\" set.",
    },
    {
      type: "worked",
      problem: "Find the complete verb in each: (a) The bus was leaving. (b) Did you finish the book? (c) The plan seems risky.",
      steps: [
        "(a) Was is a helping verb and leaving the main verb: the verb is \"was leaving\".",
        "(b) In a question the helping verb jumps to the front, so the verb is split: \"did … finish\". You is the subject between them.",
        "(c) Seems has no action: it links the plan to risky. Swap test: \"The plan is risky\" works, so seems is a linking verb.",
      ],
      answer: "(a) was leaving (b) did … finish (c) seems (a linking verb)",
    },
    {
      type: "explain-it",
      id: "verbs.teach",
      prompt: "Teach it: what is the difference between a main verb and a helping verb? Use an example sentence.",
      modelAnswer:
        "The main verb carries the meaning of the action or state, such as eaten in \"She has eaten.\" A helping (auxiliary) verb comes before the main verb to show tense, a question or how likely something is, such as has, is, did, or a modal like can or must. Together they make a verb phrase: has eaten.",
    },
    {
      type: "exam",
      questions: [
        {
          format: "tap",
          kind: "tap",
          id: "verbs.exam-tap",
          question: "Tap every word that is part of a verb.",
          text: "The storm [had] [flattened] the fence, and the goats [were] [wandering] along the road.",
          explanation: "There are two verb phrases: had flattened and were wandering (a helping verb plus a main verb each). Storm, fence, goats and road are nouns; along is a preposition.",
          marks: 2,
        },
        {
          format: "mcq",
          kind: "mcq",
          id: "verbs.exam-link",
          question: "In which sentence is the verb in capitals a linking verb?",
          options: [
            { text: "The milk SMELLS sour.", correct: true, feedback: "Yes. It joins the milk to sour: \"The milk is sour\" still works." },
            { text: "The dog SMELLS the milk.", feedback: "Here the dog does something to the milk: that's an action." },
            { text: "She GREW tomatoes.", feedback: "Growing tomatoes is an action done to them." },
            { text: "He TURNED the key.", feedback: "Turning a key is an action." },
          ],
        },
        {
          format: "fix",
          kind: "typed",
          id: "verbs.exam-fix",
          question: "Correct the verb mistake: \"She can speaks three languages.\"",
          fields: [{ answers: ["She can speak three languages."], format: "sentence" }],
          explanation: "After a modal verb (can, must, will…) the main verb stays in its base form: She can speak three languages.",
        },
        {
          format: "short-answer",
          kind: "written",
          id: "verbs.exam-fragment",
          question: "\"Waiting outside the station for an hour.\" Explain why this is not a complete sentence, and rewrite it so that it is. [2]",
          modelAnswer:
            "It has no complete verb: waiting needs a helping verb and a subject, so it doesn't say who was waiting or when.\nA correct rewrite adds a subject and helping verb, e.g. \"We were waiting outside the station for an hour.\"",
        },
      ],
    },
    {
      type: "cheatsheet",
      definitions: [
        { term: "Verb", meaning: "A word that shows an action (run, decide) or a state (be, seem). Every complete sentence needs one." },
        { term: "Linking verb", meaning: "Joins the subject to a word that describes or renames it (is, seem, become, look, feel): The soup is cold." },
        { term: "Helping (auxiliary) verb", meaning: "Comes before the main verb to show tense, a question or a mood (is, has, did, can, must)." },
        { term: "Modal verb", meaning: "A helping verb that shows how possible, allowed or necessary something is: can, could, will, would, shall, should, may, might, must." },
        { term: "Verb phrase", meaning: "The helping verb(s) plus the main verb: have been practising." },
      ],
      points: [
        "Swap test for a linking verb: replace it with is or was; if the sentence still makes sense, it's linking.",
        "In questions the verb splits around the subject: Did you finish?",
        "A word's class depends on its job: \"Swimming keeps you fit\" (swimming is a noun here).",
        "After a modal, use the base form: she can swim, he must leave.",
      ],
      mistakes: [
        "Don't write a group of words with no complete verb as a sentence (\"Running down the road.\").",
        "Don't add -s after a modal (she can sings).",
      ],
      examTips: ["To check a sentence is complete, find its subject and its full verb phrase."],
    },
  ],
  // practice-bank:start
  practice: [
    {
      "id": "verbs.p-find-verb",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which word is the verb in \"The children laughed at the clown\"?",
      "options": [
        {
          "text": "children",
          "feedback": "Children names the people: a noun."
        },
        {
          "text": "at",
          "feedback": "At links laughed to the clown: a preposition."
        },
        {
          "text": "clown",
          "feedback": "Clown names a person: a noun."
        },
        {
          "text": "laughed",
          "correct": true,
          "feedback": "Yes. Laughed is what the children did."
        }
      ]
    },
    {
      "id": "verbs.p-linking",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In \"Her plan sounds sensible\", what is *sounds*?",
      "options": [
        {
          "text": "An action verb",
          "feedback": "Nothing is making a sound here; the plan just seems sensible."
        },
        {
          "text": "A linking verb",
          "correct": true,
          "feedback": "Yes. It joins her plan to sensible: \"Her plan is sensible\" still works."
        },
        {
          "text": "A helping verb",
          "feedback": "A helping verb comes before another verb. Sensible is an adjective."
        },
        {
          "text": "A noun",
          "feedback": "In \"the sounds of the city\" it would be a noun, but here it follows the subject and links it."
        }
      ]
    },
    {
      "id": "verbs.p-tap-verb",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the verb.",
      "text": "Snow [fell] on the mountains all night.",
      "explanation": "Fell is what the snow did. Snow, mountains and night are nouns.",
      "form": "tap"
    },
    {
      "id": "verbs.p-tap-phrase",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap every word of the verb phrase.",
      "text": "The trains [will] [be] [running] late tomorrow.",
      "explanation": "Will (a modal) and be are helping verbs; running is the main verb. Late and tomorrow are adverbs.",
      "form": "tap"
    },
    {
      "id": "verbs.p-sort-verbs",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "What kind of verb is the word in capitals?",
      "columns": [
        "Action",
        "Linking",
        "Helping"
      ],
      "rows": [
        {
          "label": "The cake LOOKS delicious.",
          "answer": [
            1
          ]
        },
        {
          "label": "She LOOKED at the map.",
          "answer": [
            0
          ]
        },
        {
          "label": "They ARE leaving now.",
          "answer": [
            2
          ]
        },
        {
          "label": "We WERE late.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Looks links cake to delicious; looked at the map is an action; are helps leaving; were links we to late.",
      "form": "table"
    },
    {
      "id": "verbs.p-fix-modal",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the mistake: \"My brother must leaves now.\"",
      "fields": [
        {
          "answers": [
            "My brother must leave now."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "After a modal verb the main verb is in its base form: My brother must leave now.",
      "form": "fix"
    },
    {
      "id": "verbs.p-short-no-verb",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "\"The dog on the sofa.\" Explain why this is not a complete sentence, and rewrite it so that it is. [2]",
      "modelAnswer": "It has no verb, so it doesn't say what the dog does or is.\nA correct rewrite that adds a verb, e.g. \"The dog is sleeping on the sofa.\"",
      "form": "short"
    },
    {
      "id": "verbs.p-short-modal",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Identify the modal verb in \"You should check your answers\", and explain how changing it to *must* changes the meaning. [3]",
      "modelAnswer": "The modal verb is should.\nShould gives advice: checking is a good idea, but it's your choice.\nMust makes it a requirement: there is no choice.",
      "form": "short"
    },
    {
      "id": "verbs.p-st-bus",
      "kind": "case",
      "marks": 6,
      "level": "easy",
      "passage": "Read the passage.\n\"The bus was late again. Nadia waited under the old shelter and watched the rain. She checked her phone, but there was still no message from her brother.\"",
      "parts": [
        {
          "kind": "tap",
          "id": "verbs.p-st-bus-1",
          "question": "Tap the three verbs.",
          "text": "Nadia [waited] under the old shelter and [watched] the rain. She [checked] her phone.",
          "explanation": "Waited, watched and checked are the actions. Shelter, rain and phone are nouns; old is an adjective.",
          "marks": 3
        },
        {
          "kind": "mcq",
          "id": "verbs.p-st-bus-2",
          "question": "In the passage, what kind of word is *old*?",
          "options": [
            {
              "text": "A noun",
              "feedback": "Old isn't naming anything here; it describes the shelter."
            },
            {
              "text": "An adverb",
              "feedback": "It describes a noun, the shelter, so it's an adjective."
            },
            {
              "text": "An adjective",
              "correct": true,
              "feedback": "Yes. It describes the shelter (a noun)."
            },
            {
              "text": "A verb",
              "feedback": "Nothing is done; it describes the shelter."
            }
          ]
        },
        {
          "kind": "written",
          "id": "verbs.p-st-bus-3",
          "question": "Explain what the word *but* does in the last sentence.",
          "modelAnswer": "But is a coordinating conjunction joining two clauses.\nIt shows a contrast: she checked her phone, yet there was no message.",
          "marks": 2
        }
      ],
      "form": "structured"
    },
  ],
  // practice-bank:end
};
